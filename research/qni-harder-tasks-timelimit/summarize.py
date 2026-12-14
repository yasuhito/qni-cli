#!/usr/bin/env python3
"""Summarize matching time-limit blocks without opening the event ledger."""
import argparse
from collections import Counter
from math import ceil
from pathlib import Path
from statistics import mean, median
import json

ARMS = ("no-tools", "qni-assisted")
BUDGETS = (300, 450)
VARIANTS = {"no-tools": "baseline", "qni-assisted": "two-stage-check-required-v2"}
FAULTS = {
    "auth_error", "identity_error", "quota_error", "transport_error",
    "unexpected_recovery", "ledger_error", "grader_error",
    "tool_internal_error", "tool_unavailable",
}


def read(path):
    return json.loads(path.read_text())


def load_cell(root, block, cell):
    ident, effort = block["taskId"], block["effort"]
    arm, budget, outer = (cell[k] for k in ("arm", "seconds", "outerSeconds"))
    name = f"{arm}-{effort}-{ident.replace('/', '__')}"
    directory = root / "data" / f"s{budget}" / VARIANTS[arm] / "rep0" / "cells" / name
    launches = sorted((root / "launches").glob(f"{budget}-{name}-*.json"))
    if not launches:
        return {"fault": "not_run"}
    launch = read(launches[-1])
    outer_timeout = launch["elapsedMs"] / 1000 >= outer - 1 and launch["signal"] == "SIGKILL"
    if not (directory / "result.json").exists():
        elapsed = launch["elapsedMs"] / 1000
        return {"fault": "no_result", "elapsed": elapsed, "start": launch["started"],
                "outer_timeout": outer_timeout}
    row = read(directory / "result.json")
    claim = read(directory / "claim.json")["cell"]
    recording = read(directory / "recording.json")
    assert (row["taskId"], row["effort"], row["arm"], row["rep"]) == (ident, effort, arm, 0)
    assert (recording["policy"], recording["wallMs"], recording["sharedPromptWorkspace"]) == (
        "grading-events-v1", budget * 1000, True,
    )
    failures = {row["kind"], row["failure"], row["initialFailure"], row["answerKind"]}
    stages = row.get("stages") or {}
    first = stages.get("first") or {}
    second = stages.get("second") or {}
    check = row.get("checkProcedure") or {}
    fallback = (stages.get("selected") == 1 and first.get("submissionValid")
                and row["answerKind"] in {"correct", "incorrect", "invalid_submission"})
    fault = next(iter(sorted(failures & FAULTS)), None)
    if fallback and fault not in {"grader_error", "ledger_error"}:
        fault = None
    timeout_stage = None
    if "wall_timeout" in failures:
        if arm == "no-tools":
            timeout_stage = "answer"
        elif first.get("failure") == "wall_timeout":
            timeout_stage = "stage_one"
        elif second.get("failure") == "wall_timeout":
            timeout_stage = "stage_two"
        else:
            timeout_stage = "unclassified"
    return {
        "fault": fault, "terminal": row["kind"], "correct": row["answerKind"] == "correct",
        "elapsed": row["elapsedMs"] / 1000, "start": launch["started"],
        "outer_timeout": outer_timeout,
        "timeout_stage": timeout_stage, "first_fallback": bool(fallback),
        "check": check.get("successfulChecks", 0) > 0,
        "completed_check": check.get("status") == "compliant",
        "second_selected": stages.get("selected") == 2,
        "first_answer": first.get("answerKind"),
        "system_sha": claim["effectivePiSystemSha256"],
        "prompt_sha": claim["userSha256"],
    }


def collect(root, schedule):
    rows = []
    for block in schedule:
        if not block["cells"]:
            continue
        cells = {f'{cell["seconds"]}/{cell["arm"]}': load_cell(root, block, cell)
                 for cell in block["cells"]}
        assert len(cells) == 4
        # The four initial requests share the same task and system prompts.
        for field in ("system_sha", "prompt_sha"):
            assert len({cell[field] for cell in cells.values() if field in cell}) <= 1, block["taskId"]
        rows.append({
            "id": block["taskId"], "effort": block["effort"],
            "stratum": "/".join(block["taskId"].split("/")[1:3]), "cells": cells,
        })
    return rows


def stats(cells, valid):
    elapsed = sorted(cell["elapsed"] for cell in cells if "elapsed" in cell)
    return {
        "planned": len(cells),
        "valid": len(valid),
        "correct": sum(cell["correct"] for cell in valid),
        "fault": dict(Counter(cell["fault"] for cell in cells if cell["fault"])),
        "terminal": dict(Counter(cell.get("terminal", cell["fault"]) for cell in cells)),
        "timeouts": dict(Counter(cell["timeout_stage"] for cell in cells if cell.get("timeout_stage"))),
        "outer_timeout": sum(bool(cell.get("outer_timeout")) for cell in cells),
        "correct_after_timeout": sum(bool(cell.get("timeout_stage") and cell.get("correct")) for cell in cells),
        "check": sum(bool(cell.get("check")) for cell in cells),
        "completed_check": sum(bool(cell.get("completed_check")) for cell in cells),
        "second_selected": sum(bool(cell.get("second_selected")) for cell in cells),
        "improved_after_check": sum(
            bool(cell.get("check") and cell.get("second_selected") and cell.get("correct")
                 and cell.get("first_answer") in {"incorrect", "invalid_submission"})
            for cell in cells
        ),
        "regressed_after_check": sum(
            bool(cell.get("check") and cell.get("second_selected") and not cell.get("correct")
                 and not cell["fault"] and cell.get("first_answer") == "correct")
            for cell in cells
        ),
        "mean": mean(elapsed) if elapsed else None,
        "median": median(elapsed) if elapsed else None,
        "p90": elapsed[ceil(0.9 * len(elapsed)) - 1] if elapsed else None,
        "slot_hours": sum(elapsed) / 3600,
    }


def summarize(rows):
    names = [f"{limit}/{arm}" for limit in BUDGETS for arm in ARMS]
    valid = [row["cells"] for row in rows if all(not c["fault"] for c in row["cells"].values())]
    output = {name: stats([row["cells"][name] for row in rows], [row[name] for row in valid])
              for name in names}
    changes = {}
    for arm in ARMS:
        short, long = f"300/{arm}", f"450/{arm}"
        changes[arm] = {
            "gained": sum(not c[short]["correct"] and c[long]["correct"] for c in valid),
            "lost": sum(c[short]["correct"] and not c[long]["correct"] for c in valid),
            "paired_mean_seconds": mean(c[long]["elapsed"] - c[short]["elapsed"] for c in valid)
            if valid else None,
        }
    return {"valid_blocks": len(valid), "cells": output, "changes": changes}


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("evidence", nargs="+", type=Path)
    args = parser.parse_args()
    rows = [dict(row, wave=wave) for wave, root in enumerate(args.evidence, 1)
            for row in collect(root, read(root / "plan" / "schedule.json"))]
    assert len({(r["id"], r["effort"]) for r in rows}) == len(rows)
    strata = sorted({row["stratum"] for row in rows})
    groups = {f"{effort}/{stratum}": summarize([
        row for row in rows if row["effort"] == effort
        and (stratum == "all" or row["stratum"] == stratum)
    ]) for effort in ("max", "high") for stratum in ("all", *strata)}
    print(json.dumps({"groups": groups, "rows": rows}, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
