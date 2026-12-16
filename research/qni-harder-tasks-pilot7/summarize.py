#!/usr/bin/env python3
"""Summarize structured scores and launch metadata without opening transcripts."""

from collections import Counter
import json
from pathlib import Path
from statistics import median, quantiles
import sys


VARIANTS = {"no-tools": "baseline", "qni-assisted": "two-stage-check-required-v2"}
INFRASTRUCTURE = {
    "auth_error", "grader_error", "identity_error", "ledger_error",
    "quota_error", "tool_internal_error", "tool_unavailable", "transport_error",
}
LIMITS = {"wall_timeout", "turn_limit", "tool_budget", "output_limit", "tool_output_cap"}


def read(path):
    return json.loads(path.read_text())


def extract(root, task, effort, arm):
    task_id = task["taskId"]
    key = f"{arm}-{effort}-{task_id.replace('/', '__')}"
    cell = root / "cells-2400" / VARIANTS[arm] / "rep0/cells" / key
    output = cell / "result.json"
    if not output.is_file():
        return {"fault": "missing"}
    result = read(output)
    claim = read(cell / "claim.json")["cell"]
    profile = read(cell / "recording.json")
    assert (result["taskId"], result["effort"], result["arm"], result["rep"]) == (
        task_id, effort, arm, 0
    )
    assert (claim["model"], claim["effectiveEffort"]) == ("gpt-6.2-sol", effort)
    assert profile["profile"] == "numeric-check-16-v1"
    assert (profile["wallMs"], profile["modelRequests"], profile["toolAttempts"]) == (2400000, 192, 256)
    stages = result.get("stages") or {}
    first = stages.get("first") or {}
    second = stages.get("second") or {}
    checked = (result.get("checkProcedure") or {}).get("successfulChecks", 0) > 0
    observed = any(row.get("observed") for row in result.get("checks", []))
    adopted = checked and stages.get("selected") == 2
    terminal = {result.get("kind"), result.get("failure"), result.get("initialFailure"),
                first.get("failure"), second.get("failure")}
    fault = next(iter(sorted(terminal & INFRASTRUCTURE)), None)
    limit = next(iter(sorted(terminal & LIMITS)), None)
    correct = result.get("answerKind") == "correct"
    wrong = {"incorrect", "invalid_submission"}
    changed = first.get("answerKind") in wrong or first.get("answerKind") == "correct"
    return {
        "fault": fault, "limit": limit, "correct": correct,
        "elapsed": result["elapsedMs"] / 1000,
        "checked": checked, "observed": observed, "adopted": adopted,
        "revised_after_mismatch": any(row.get("revisedAfter") for row in result.get("checks", [])),
        "improved": adopted and changed and first.get("answerKind") in wrong and correct,
        "regressed": adopted and changed and first.get("answerKind") == "correct"
            and result.get("answerKind") in wrong,
        "initial_correct": first.get("answerKind") == "correct",
        "prompt_sha": claim["userSha256"], "system_sha": claim["effectivePiSystemSha256"],
        "model_requests": result["modelRequests"], "tool_attempts": result["toolAttempts"],
        "record_bytes": (cell / "events.jsonl").stat().st_size,
    }


def group(rows):
    pairs = [row for row in rows if not any(row[arm]["fault"] for arm in VARIANTS)]
    win = {arm: sum(row[arm]["correct"] for row in pairs) for arm in VARIANTS}
    assisted = [row["qni-assisted"] for row in pairs]
    rates = {arm: wins * 100 / len(pairs) if pairs else None for arm, wins in win.items()}
    arms = {}
    for arm in VARIANTS:
        seconds = [row[arm]["elapsed"] for row in pairs]
        arms[arm] = {
            "correct": win[arm], "percent": rates[arm],
            "faults": dict(Counter(row[arm]["fault"] for row in rows if row[arm]["fault"])),
            "limits": dict(Counter(row[arm]["limit"] for row in rows if row[arm].get("limit"))),
            "seconds": sum(seconds), "median_seconds": median(seconds) if seconds else None,
            "p95_seconds": quantiles(seconds, n=20, method="inclusive")[-1] if len(seconds) > 1 else None,
        }
    return {
        "tasks": len(rows), "paired": len(pairs), "arms": arms,
        "gain_points": rates["qni-assisted"] - rates["no-tools"] if pairs else None,
        "only_no_tools": sum(a["no-tools"]["correct"] and not a["qni-assisted"]["correct"] for a in pairs),
        "only_v2": sum(a["qni-assisted"]["correct"] and not a["no-tools"]["correct"] for a in pairs),
        **{key: sum(row[key] for row in assisted) for key in
           ("checked", "observed", "adopted", "improved", "regressed", "revised_after_mismatch", "initial_correct")},
    }


def main(root):
    tasks = read(root / "plan/plan.json")["tasks"]
    launches = [read(file) for file in (root / "launches").glob("*.json")]
    result = {}
    for effort in ("max", "low"):
        rows = []
        for task in tasks:
            pair = {arm: extract(root, task, effort, arm) for arm in VARIANTS}
            for key in ("prompt_sha", "system_sha"):
                assert len({cell[key] for cell in pair.values() if key in cell}) <= 1
            rows.append({"task": task["taskId"], "width": task["qubits"], **pair})
        family = lambda row: row["task"].split("/")[1]
        result[effort] = {
            "all": group(rows),
            "by_family": {name: group([row for row in rows if family(row) == name])
                          for name in sorted({family(row) for row in rows})},
            "by_width": {width: group([row for row in rows if row["width"] == width])
                         for width in sorted({row["width"] for row in rows})},
        }
    result["attempts"] = len(launches)
    result["retries"] = sum(row["attempt"] > 0 for row in launches)
    result["wall_minutes"] = (
        (max(row["started"] + row["elapsedMs"] for row in launches) -
         min(row["started"] for row in launches)) / 60000 if launches else None
    )
    print(json.dumps(result, indent=2))


if __name__ == "__main__":
    main(Path(sys.argv[1]))
