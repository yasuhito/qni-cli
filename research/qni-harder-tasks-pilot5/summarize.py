#!/usr/bin/env python3
"""Summarize the harder pilot and distinguish cells stopped by resource ceilings."""
import argparse
from collections import Counter
import json
from math import ceil
from pathlib import Path
from statistics import mean, median

ARMS = ("no-tools", "qni-assisted")
VARIANTS = {"no-tools": "baseline", "qni-assisted": "two-stage-check-required-v2"}
INFRASTRUCTURE = {
    "auth_error", "identity_error", "quota_error", "transport_error",
    "unexpected_recovery", "ledger_error", "grader_error",
    "tool_internal_error", "tool_unavailable",
}
CAPS = {"wall_timeout", "turn_limit", "tool_budget", "output_limit", "tool_output_cap"}
WEIGHTS = {
    f"{family}/{tier}": 24
    for family in ("unitary-pattern", "borrowed-functions", "bounded-decomposition", "stabilizer-state", "fourier-arithmetic")
    for tier in ("structured", "coupled")
}


def read(file):
    return json.loads(file.read_text())


def stages_of(row):
    stages = row.get("stages") or {}
    fields = ("failure", "elapsedMs", "modelRequests", "toolAttempts", "answerKind", "submissionValid")
    return {
        label: {field: stage[field] for field in fields}
        for label in ("first", "second")
        if (stage := stages.get(label)) is not None
    }


def load_cell(root, metadata, block, arm):
    task, effort = block["taskId"], block["effort"]
    key = f"{arm}-{effort}-{task.replace('/', '__')}"
    launches = sorted((root / "launches").glob(key + "-*.json"))
    if not launches:
        return {"fault": "not_run"}
    launch = read(launches[-1])
    wall, outer = metadata["wallSeconds"], metadata["outerSeconds"]
    assert (launch["wallSeconds"], launch["outerSeconds"]) == (wall, outer)
    outer_stop = launch["signal"] == "SIGKILL" and launch["elapsedMs"] >= (outer - 1) * 1000
    cell = root / "data" / f"s{wall}" / VARIANTS[arm] / "rep0" / "cells" / key
    elapsed = launch["elapsedMs"] / 1000
    if not (cell / "result.json").is_file():
        return {"fault": "no_result", "elapsed": elapsed, "outer_stop": outer_stop,
                "limit": "outer_timeout" if outer_stop else None}
    row = read(cell / "result.json")
    claim = read(cell / "claim.json")["cell"]
    pin = read(cell / "recording.json")
    assert claim["model"] == metadata["model"]
    assert claim["effectiveEffort"] == effort
    assert (pin["policy"], pin["wallMs"], pin["sharedPromptWorkspace"]) == (
        "grading-events-v1", wall * 1000, True,
    )
    assert pin["modelRequests"] == metadata["modelRequests"]
    assert pin["toolAttempts"] == metadata["toolAttempts"]
    assert pin["observeTransport"] is True
    assert (row["taskId"], row["effort"], row["arm"], row["rep"]) == (task, effort, arm, 0)
    endings = {row["kind"], row["failure"], row["initialFailure"], row["answerKind"]}
    fault = next(iter(sorted(endings & INFRASTRUCTURE)), None)
    stages = stages_of(row)
    first = stages.get("first") or {}
    selected = (row.get("stages") or {}).get("selected")
    fallback = selected == 1 and first.get("submissionValid") and row["answerKind"] in {
        "correct", "incorrect", "invalid_submission",
    }
    if fallback and fault not in {"grader_error", "ledger_error"}:
        fault = None
    limit = next(iter(sorted(endings & CAPS)), None)
    second = stages.get("second") or {}
    limit_stage = None
    if limit:
        limit_stage = (
            "answer" if arm == "no-tools" else
            "first" if first.get("failure") == limit else
            "second" if second.get("failure") == limit else "unassigned"
        )
    check = row.get("checkProcedure") or {}
    resource = {}
    for label, directory in (("final", cell), ("first", cell / "stage-one")):
        if (directory / "resource-grade.json").exists():
            resource[label] = read(directory / "resource-grade.json")
    tool_results = Counter()
    transport = []
    last_update = None
    with (cell / "events.jsonl").open("rb") as f:
        for line in f:
            if line.startswith(b'{"type":"tool_result",'):
                event = json.loads(line)
                tool_results[event["kind"]] += 1
                result = event.get("result") or {}
                if result.get("truncated"):
                    tool_results["display_truncated"] += 1
                if event["kind"] == "tool_resource_limit":
                    stderr = result.get("stderr") or ""
                    if stderr.startswith("QNI_NATIVE_RESOURCE_CPU:"):
                        tool_results["symbolic_cpu_limit"] += 1
                    elif stderr.startswith("QNI_NATIVE_RESOURCE_MEMORY:"):
                        tool_results["symbolic_memory_limit"] += 1
            elif line.startswith(b'{"type":"message_update",'):
                event = json.loads(line)
                last_update = (event["turn"], event["at"])
            elif line.startswith(b'{"type":"message_end",'):
                event = json.loads(line)
                if event["message"].get("stopReason") == "error":
                    gap = None
                    if last_update and last_update[0] == event["turn"]:
                        gap = (event["at"] - last_update[1]) / 1000
                    transport.append({
                        "turn": event["turn"], "last_update_gap_seconds": gap,
                        "details": event.get("transport"),
                    })
    return {
        "fault": fault, "terminal": row["kind"], "limit": limit, "limit_stage": limit_stage,
        "natural": row["initialFailure"] is None and not fault and not outer_stop,
        "elapsed": row["elapsedMs"] / 1000, "observed_elapsed": elapsed,
        "outer_stop": outer_stop, "stages": stages, "selected": selected,
        "correct": row["answerKind"] == "correct", "fallback": bool(fallback),
        "checked": check.get("successfulChecks", 0) > 0,
        "check_complete": check.get("status") == "compliant",
        "improved": selected == 2 and check.get("successfulChecks", 0) > 0
        and first.get("answerKind") in {"incorrect", "invalid_submission"}
        and row["answerKind"] == "correct",
        "regressed": selected == 2 and check.get("successfulChecks", 0) > 0
        and first.get("answerKind") == "correct" and row["answerKind"] in {"incorrect", "invalid_submission"},
        "requests": row["modelRequests"], "tools": row["toolAttempts"], "resource": resource,
        "tool_results": dict(tool_results), "transport": transport, "prompt_sha": claim["userSha256"],
        "system_sha": claim["effectivePiSystemSha256"],
    }


def distribution(values):
    values = sorted(values)
    if not values:
        return {"n": 0}
    return {
        "n": len(values), "mean": mean(values), "median": median(values),
        "p90": values[ceil(0.90 * len(values)) - 1],
        "p99": values[ceil(0.99 * len(values)) - 1], "max": values[-1],
    }


def summarize(rows, arm, scored):
    records = [r[arm] for r in rows]
    assessed = [r for r in records if not r["fault"]]
    no_cap = [r for r in assessed if not r.get("limit")]
    capped = [r for r in assessed if r.get("limit")]
    paired_clean = [r for r in scored if all(not r[a].get("limit") for a in ARMS)]
    paired_natural = [r for r in scored if all(r[a].get("natural") for a in ARMS)]
    tally = Counter()
    for r in records:
        tally.update(r.get("tool_results", {}))
    stages = {}
    for label in ("first", "second"):
        entries = [r["stages"][label] for r in records if label in r.get("stages", {})]
        stages[label] = {
            "observed": distribution(e["elapsedMs"] / 1000 for e in entries),
            "natural": distribution(e["elapsedMs"] / 1000 for e in entries if e["failure"] is None),
            "stops": dict(Counter(e["failure"] for e in entries if e["failure"] is not None)),
        }
    return {
        "planned": len(records), "valid": len(scored),
        "correct": sum(bool(r[arm].get("correct")) for r in scored),
        "no_cap_valid": len(no_cap), "no_cap_correct": sum(r["correct"] for r in no_cap),
        "capped_valid": len(capped), "capped_correct": sum(r["correct"] for r in capped),
        "paired_clean": len(paired_clean), "paired_clean_correct": sum(r[arm]["correct"] for r in paired_clean),
        "paired_natural": len(paired_natural),
        "paired_natural_correct": sum(r[arm]["correct"] for r in paired_natural),
        "limit_stages": dict(Counter(f'{r["limit"]}/{r.get("limit_stage", "unknown")}'
                                    for r in records if r.get("limit"))),
        "faults": dict(Counter(r["fault"] for r in records if r["fault"])),
        "natural": distribution(r["elapsed"] for r in records if r.get("natural")),
        "observed": distribution(r["elapsed"] for r in records if "elapsed" in r),
        "slot_hours": sum(r["elapsed"] for r in records if "elapsed" in r) / 3600,
        "limits": dict(Counter(r["limit"] for r in records if r.get("limit"))),
        "outer_stops": sum(bool(r.get("outer_stop")) for r in records),
        "check_complete": sum(bool(r.get("check_complete")) for r in records),
        "checked": sum(bool(r.get("checked")) for r in records),
        "improved": sum(bool(r.get("improved")) for r in records),
        "regressed": sum(bool(r.get("regressed")) for r in records),
        "requests": distribution(r["requests"] for r in records if "requests" in r),
        "tools": distribution(r["tools"] for r in records if "tools" in r),
        "tool_results": dict(tally),
        "stages": stages,
    }


def project(rows, weights):
    strata = {key: [r for r in rows if r["stratum"] == key
                    and all("elapsed" in r[a] for a in ARMS)]
              for key in weights}
    if any(weights[key] and not strata[key] for key in weights):
        return None
    slots = sum(n * mean(sum(r[a]["elapsed"] for a in ARMS) for r in strata[key])
                for key, n in weights.items() if n) / 3600
    pairs = sum(n * mean(max(r[a]["elapsed"] for a in ARMS) for r in strata[key])
                for key, n in weights.items() if n) / 3600
    return {"slots_hours": slots, "hours_at_16_pairs": pairs / 16}


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("evidence", type=Path)
    parser.add_argument("--weights", type=Path)
    args = parser.parse_args()
    root = args.evidence
    weights = read(args.weights) if args.weights else WEIGHTS
    assert set(weights) == set(WEIGHTS)
    assert sum(weights.values()) > 0 and min(weights.values()) >= 0
    metadata = read(root / "plan" / "schedule.json")
    rows = []
    for block in metadata["schedule"]:
        task, effort = block["taskId"], block["effort"]
        pair = {arm: load_cell(root, metadata, block, arm) for arm in ARMS}
        for item in ("prompt_sha", "system_sha"):
            assert len({r[item] for r in pair.values() if item in r}) <= 1, task
        rows.append({"task": task, "stratum": "/".join(task.split("/")[1:3]), "effort": effort, **pair})
    groups = {}
    forecasts = {}
    for effort in ("max",):
        subset = [r for r in rows if r["effort"] == effort]
        forecasts[effort] = project(subset, weights)
        groups[effort] = {}
        for group in ("all", *dict.fromkeys(group.split("/")[0] for group in WEIGHTS), *WEIGHTS):
            candidates = [
                r for r in subset
                if group == "all" or r["stratum"] == group or r["stratum"].startswith(group + "/")
            ]
            scored = [r for r in candidates if all(not r[a]["fault"] for a in ARMS)]
            outcomes = Counter((r[ARMS[0]]["correct"], r[ARMS[1]]["correct"]) for r in scored)
            groups[effort][group] = {
                "arms": {arm: summarize(candidates, arm, scored) for arm in ARMS},
                "only_no_tools": outcomes[True, False], "only_v2": outcomes[False, True],
            }
    print(json.dumps({"groups": groups, "forecast_weights": weights,
                      "forecasts": forecasts, "pairs": rows}, indent=2))


if __name__ == "__main__":
    main()
