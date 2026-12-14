#!/usr/bin/env python3
"""Summarize the pilot using the schedule, claim and result records."""
import argparse
from collections import Counter
import json
from math import ceil, comb
from pathlib import Path
from statistics import mean, median

ARMS = ("no-tools", "qni-assisted")
INFRASTRUCTURE = {
    "no_result", "auth_error", "identity_error", "transport_error", "quota_error",
    "unexpected_recovery", "grader_error", "ledger_error", "tool_internal_error",
    "tool_unavailable",
}
VARIANTS = {"no-tools": "baseline", "qni-assisted": "two-stage-check-required-v2"}


def read(path):
    return json.loads(path.read_text())


def cell(root, task_id, effort, arm):
    slug = task_id.replace("/", "__")
    name = f"{arm}-{effort}-{slug}"
    directory = root / VARIANTS[arm] / "rep0" / "cells" / name
    result = directory / "result.json"
    if not result.exists():
        launches = sorted((root / "launches").glob(name + "-*.json"))
        if launches:
            launch = read(launches[-1])
            seconds = launch["elapsedMs"] / 1000
            return {
                "fault": "no_result", "seconds": seconds,
                "outer_timeout": seconds >= 329 and launch["signal"] == "SIGKILL",
            }
        return {"fault": "not_run"}
    row = read(result)
    assert (row["taskId"], row["effort"], row["arm"], row["rep"]) == (task_id, effort, arm, 0)
    assert read(directory / "recording.json")["policy"] == "grading-events-v1"
    answer = row["answerKind"]
    kinds = {row["failure"], row["initialFailure"], row["kind"], answer}
    fault = next(iter(sorted(kinds & INFRASTRUCTURE)), None)
    stages = row.get("stages") or {}
    fallback = bool(
        stages.get("selected") == 1
        and (stages.get("first") or {}).get("submissionValid")
        and answer in {"correct", "incorrect", "invalid_submission"}
    )
    if fallback and fault not in {"grader_error", "ledger_error"}:
        fault = None
    return {
        "fault": fault,
        "original_failure": row["failure"],
        "outcome": row["kind"],
        "correct": answer == "correct",
        "timeout": "wall_timeout" in kinds,
        "fallback": fallback and bool(row["failure"]),
        "stage_one_timeout": (stages.get("first") or {}).get("failure") == "wall_timeout",
        "first_kind": (stages.get("first") or {}).get("answerKind"),
        "second_selected": stages.get("selected") == 2,
        "check_compliant": (row.get("checkProcedure") or {}).get("status") == "compliant",
        "seconds": row["elapsedMs"] / 1000,
    }


def summarize(rows):
    arms = {arm: [row[arm] for row in rows] for arm in ARMS}
    pairs = [row for row in rows if all(not row[arm]["fault"] for arm in ARMS)]
    changes = Counter(
        (row[ARMS[0]]["correct"], row[ARMS[1]]["correct"]) for row in pairs
    )
    arm_stats = {}
    for arm, entries in arms.items():
        seconds = sorted(entry["seconds"] for entry in entries if "seconds" in entry)
        arm_stats[arm] = {
            "correct": sum(row[arm]["correct"] for row in pairs),
            "timeouts": sum(bool(entry.get("timeout")) for entry in entries),
            "outer_timeouts": sum(bool(entry.get("outer_timeout")) for entry in entries),
            "stage_one_timeouts": sum(bool(entry.get("stage_one_timeout")) for entry in entries),
            "correct_timeouts": sum(bool(entry.get("timeout") and entry.get("correct")) for entry in entries),
            "fallbacks": sum(bool(entry.get("fallback")) for entry in entries),
            "check_compliant": sum(bool(entry.get("check_compliant")) for entry in entries),
            "second_selected": sum(bool(entry.get("second_selected")) for entry in entries),
            "first_to_final_gain": sum(
                bool(entry.get("first_kind") in {"incorrect", "invalid_submission"} and entry.get("correct"))
                for entry in entries
            ),
            "first_to_final_loss": sum(
                bool(entry.get("first_kind") == "correct" and not entry.get("correct") and not entry["fault"])
                for entry in entries
            ),
            "mean_seconds": mean(seconds) if seconds else None,
            "median_seconds": median(seconds) if seconds else None,
            "p90_seconds": seconds[ceil(0.9 * len(seconds)) - 1] if seconds else None,
            "slot_hours": sum(seconds) / 3600,
            "faults": dict(Counter(entry["fault"] for entry in entries if entry["fault"])),
            "outcomes": dict(Counter(entry.get("outcome", entry["fault"]) for entry in entries)),
        }
    return {
        "planned_pairs": len(rows),
        "valid_pairs": len(pairs),
        "v2_only_correct": changes[False, True],
        "baseline_only_correct": changes[True, False],
        **arm_stats,
    }


def power(n, discordance, effect, alpha=0.05):
    """Exact one-sided McNemar power for independent paired outcomes."""
    favor_v2 = (discordance + effect) / (2 * discordance)
    result = 0.0
    for m in range(1, n + 1):
        null_tail = 0.0
        rejection = m + 1
        for wins in range(m, m // 2, -1):
            null_tail += comb(m, wins) * 0.5 ** m
            if null_tail > alpha:
                break
            rejection = wins
        reject_given_m = sum(
            comb(m, k) * favor_v2 ** k * (1 - favor_v2) ** (m - k)
            for k in range(rejection, m + 1)
        )
        result += (
            comb(n, m) * discordance ** m * (1 - discordance) ** (n - m)
            * reject_given_m
        )
    return result


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("evidence", type=Path)
    args = parser.parse_args()
    root = args.evidence
    schedule = read(root / "plan" / "schedule.json")
    decisions = {
        row["id"]: row for row in read(Path(__file__).with_name("decisions.json"))
    }
    rows = []
    for pair in schedule:
        task_id, effort = pair["taskId"], pair["effort"]
        decision = decisions[task_id]
        rows.append({
            "task_id": task_id,
            "effort": effort,
            "stratum": "/".join(task_id.split("/")[1:3]),
            "qubits": decision["qubits"],
            "reference_operations": decision["referenceOperations"],
            "nonzero_components": decision.get("nonzeroComponents"),
            **{arm: cell(root, task_id, effort, arm) for arm in ARMS},
        })
    groups = {
        f"{effort}/{group}": summarize([
            row for row in rows if row["effort"] == effort
            and (group == "all" or row["stratum"] == group)
        ])
        for effort in ("high", "max")
        for group in ("all", *sorted({row["stratum"] for row in rows}))
    }
    auxiliary = {}
    for field, bounds in (
        ("qubits", ((3, 4), (5, 5), (6, 8))),
        ("reference_operations", ((0, 16), (17, 32), (33, 256))),
    ):
        auxiliary[field] = {
            f"{low}-{high}": summarize([
                row for row in rows if row["effort"] == "max" and low <= row[field] <= high
            ])
            for low, high in bounds
        }
    estimates = [
        {"n": n, "discordance": d, "effect": effect, "power": round(power(n, d, effect), 4)}
        for n in (120, 240, 360)
        for d in (0.20, 0.35)
        for effect in (0.05, 0.10)
    ]
    print(json.dumps(
        {"groups": groups, "auxiliary": auxiliary, "power": estimates, "pairs": rows},
        ensure_ascii=False, indent=2,
    ))


if __name__ == "__main__":
    main()
