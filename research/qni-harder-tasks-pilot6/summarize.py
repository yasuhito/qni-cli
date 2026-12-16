#!/usr/bin/env python3
"""Compare Sol max pairs without reading model transcripts."""
from collections import Counter
from itertools import product
import json
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "qni-harder-tasks-pilot5"))
from summarize import ARMS, CAPS, INFRASTRUCTURE, VARIANTS, project, read, stages_of, summarize


def load_cell(root, metadata, block, arm):
    task = block["taskId"]
    key = f"{arm}-max-{task.replace('/', '__')}"
    launches = [read(file) for file in (root / "launches").glob(key + "-*.json")]
    if not launches:
        return {"fault": "not_run"}
    wall, outer = metadata["wallSeconds"], metadata["outerSeconds"]
    launch = max((row for row in launches if row["wallSeconds"] == wall),
                 key=lambda row: row["started"])
    outer_stop = launch["signal"] == "SIGKILL" and launch["elapsedMs"] >= (outer - 1) * 1000
    directory = root / "data" / f"s{wall}" / VARIANTS[arm] / "rep0/cells" / key
    result = directory / "result.json"
    if not result.is_file():
        return {"fault": "no_result", "elapsed": launch["elapsedMs"] / 1000,
                "outer_stop": outer_stop, "limit": "outer_timeout" if outer_stop else None}
    row = read(result)
    claim = read(directory / "claim.json")["cell"]
    pin = read(directory / "recording.json")
    assert (row["taskId"], row["effort"], row["arm"], row["rep"]) == (task, "max", arm, 0)
    assert (claim["model"], claim["effectiveEffort"]) == (metadata["model"], "max")
    assert (pin["policy"], pin["wallMs"], pin["sharedPromptWorkspace"]) == (
        "grading-events-v1", wall * 1000, True,
    )
    assert all(pin[field] == metadata[field] for field in ("modelRequests", "toolAttempts"))
    stages = stages_of(row)
    first = stages.get("first", {})
    second = stages.get("second", {})
    endings = {row["kind"], row["failure"], row["initialFailure"], row["answerKind"],
               first.get("failure"), second.get("failure")}
    limit = next(iter(sorted(endings & CAPS)), None)
    fault = next(iter(sorted(endings & INFRASTRUCTURE)), None)
    selected = (row.get("stages") or {}).get("selected")
    fallback = bool(selected == 1 and first.get("submissionValid") and row["answerKind"] in (
        "correct", "incorrect", "invalid_submission",
    ))
    if fallback and fault not in ("grader_error", "ledger_error"):
        fault = None
    stage = None
    if limit:
        stage = ("answer" if arm == "no-tools" else "first" if first.get("failure") == limit
                 else "second" if second.get("failure") == limit else "unassigned")
    check = row.get("checkProcedure") or {}
    checked = check.get("successfulChecks", 0) > 0
    adopted = selected == 2 and checked
    wrong = ("incorrect", "invalid_submission")
    return {
        "fault": fault, "terminal": row["kind"], "limit": limit, "limit_stage": stage,
        "natural": row["initialFailure"] is None and not fault and not limit,
        "elapsed": row["elapsedMs"] / 1000, "outer_stop": outer_stop,
        "stages": stages, "selected": selected, "correct": row["answerKind"] == "correct",
        "strict_correct": row["kind"] == "correct", "fallback": fallback, "checked": checked,
        "check_complete": check.get("status") == "compliant",
        "improved": adopted and first.get("answerKind") in wrong and row["answerKind"] == "correct",
        "regressed": adopted and first.get("answerKind") == "correct" and row["answerKind"] in wrong,
        "requests": row["modelRequests"], "tools": row["toolAttempts"],
        "prompt_sha": claim["userSha256"], "system_sha": claim["effectivePiSystemSha256"],
    }


def group(rows):
    pairs = [row for row in rows if all(not row[arm]["fault"] for arm in ARMS)]
    outcomes = Counter(tuple(row[arm]["correct"] for arm in ARMS) for row in pairs)
    return {
        "arms": {arm: summarize(rows, arm, pairs) for arm in ARMS},
        "only_no_tools": outcomes[True, False], "only_v2": outcomes[False, True],
        "strict_correct": {arm: sum(row[arm]["strict_correct"] for row in pairs) for arm in ARMS},
    }


def mixes(groups, families):
    if any(not groups[key]["arms"][ARMS[0]]["valid"] for key in families):
        return None
    rates = [[groups[key]["arms"][arm]["correct"] / groups[key]["arms"][arm]["valid"]
              for arm in ARMS] for key in families]
    candidates = []
    for weight in product(range(10, 41, 5), repeat=len(families)):
        if sum(weight) != 100:
            continue
        no_tool, v2 = (sum(w * row[i] for w, row in zip(weight, rates)) / 100 for i in (0, 1))
        gain = v2 - no_tool
        distance = max(0, .80 - no_tool, no_tool - .90) + max(0, .05 - gain, gain - .10)
        candidates.append((distance, sum(abs(w - 20) for w in weight), weight, no_tool, v2))
    candidates.sort()
    return {"families": families, "count": len(candidates),
            "within_target": sum(row[0] < 1e-10 for row in candidates),
            "nearest": [{"weights": row[2], "no_tools": row[3], "v2": row[4]}
                        for row in candidates[:5]]}


def main(root):
    metadata = read(root / "plan/schedule.json")
    rows = []
    for block in metadata["schedule"]:
        task = block["taskId"]
        pair = {arm: load_cell(root, metadata, block, arm) for arm in ARMS}
        for field in ("prompt_sha", "system_sha"):
            assert len({row[field] for row in pair.values() if field in row}) <= 1, task
        rows.append({"task": task, "stratum": "/".join(task.split("/")[1:3]), **pair})
    strata = sorted({row["stratum"] for row in rows})
    families = sorted({label.split("/")[0] for label in strata})
    groups = {"all": group(rows)}
    for label in families + strata:
        groups[label] = group([row for row in rows if row["stratum"].split("/")[0] == label
                               or row["stratum"] == label])
    launches = [row for file in (root / "launches").glob("*.json")
                if (row := read(file))["wallSeconds"] == metadata["wallSeconds"]]
    print(json.dumps({
        "groups": groups, "pairs": rows, "families": families, "strata": strata,
        "project_240": project(rows, {label: 240 // len(strata) for label in strata}),
        "mixes": mixes(groups, families),
        "wall_minutes": ((max(x["started"] + x["elapsedMs"] for x in launches)
                          - min(x["started"] for x in launches)) / 60000) if launches else None,
    }, indent=2))


if __name__ == "__main__":
    main(Path(sys.argv[1]))
