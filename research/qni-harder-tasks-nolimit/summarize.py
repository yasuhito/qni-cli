#!/usr/bin/env python3
"""Collect grades, times, and resource counts without extracting transcript text."""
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
    "qft/order-phase": 50, "qft/branch-composition": 30,
    "reversible/boundary-carry": 55, "reversible/restore-work": 25,
    "states/sign-phase": 20, "states/interference": 60,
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
        return {"fault": "no_result", "elapsed": elapsed, "outer_stop": outer_stop}
    row = read(cell / "result.json")
    claim = read(cell / "claim.json")["cell"]
    pin = read(cell / "recording.json")
    assert (pin["policy"], pin["wallMs"], pin["sharedPromptWorkspace"]) == (
        "grading-events-v1", wall * 1000, True,
    )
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
    check = row.get("checkProcedure") or {}
    tool_results = Counter()
    if arm == "qni-assisted":
        with (cell / "events.jsonl").open("rb") as f:
            for line in f:
                if not line.startswith(b'{"type":"tool_result",'):
                    continue
                event = json.loads(line)
                tool_results[event["kind"]] += 1
                if (event.get("result") or {}).get("truncated"):
                    tool_results["display_truncated"] += 1
    return {
        "fault": fault, "terminal": row["kind"], "limit": limit,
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
        and first.get("answerKind") == "correct" and row["answerKind"] == "incorrect",
        "requests": row["modelRequests"], "tools": row["toolAttempts"],
        "tool_results": dict(tool_results), "prompt_sha": claim["userSha256"],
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


def project(rows):
    strata = {key: [r for r in rows if r["stratum"] == key
                    and all("elapsed" in r[a] for a in ARMS)]
              for key in WEIGHTS}
    if not all(strata.values()):
        return None
    slots = sum(n * mean(sum(r[a]["elapsed"] for a in ARMS) for r in strata[key])
                for key, n in WEIGHTS.items()) / 3600
    pairs = sum(n * mean(max(r[a]["elapsed"] for a in ARMS) for r in strata[key])
                for key, n in WEIGHTS.items()) / 3600
    return {"slots_hours": slots, "hours_at_16_pairs": pairs / 16}


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("evidence", type=Path)
    root = parser.parse_args().evidence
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
    for effort in ("max", "high"):
        subset = [r for r in rows if r["effort"] == effort]
        scored = [r for r in subset if all(not r[a]["fault"] for a in ARMS)]
        groups[effort] = {arm: summarize(subset, arm, scored) for arm in ARMS}
        forecasts[effort] = project(subset)
    print(json.dumps({"groups": groups, "forecasts": forecasts, "pairs": rows}, indent=2))


if __name__ == "__main__":
    main()
