#!/usr/bin/env python3
"""Aggregate the paired effort sweep from result and launch metadata only."""

from collections import Counter
from functools import lru_cache
from math import ceil, comb, fsum
from pathlib import Path
from statistics import mean, median
import json
import sys

from run import ARMS, EFFORTS, PARENT, SOURCES, REQUESTS, TOOLS, WALL, attempts, path_for, read

LIMITS = {"wall_timeout", "turn_limit", "tool_budget", "output_limit",
          "tool_output_cap", "outer_timeout"}
FAULTS = {"auth_error", "identity_error", "quota_error", "transport_error", "ledger_error",
          "grader_error", "tool_internal_error", "tool_unavailable", "no_result",
          "unexpected_recovery"}


@lru_cache(maxsize=4096)
def binomial(n, p):
    if p in (0, 1):
        return tuple(float(k == n * p) for k in range(n + 1))
    mode = int((n + 1) * p)
    weights = [0.0] * (n + 1)
    weights[mode] = 1.0
    for k in range(mode, 0, -1):
        weights[k-1] = weights[k] * k * (1-p) / ((n-k+1) * p)
    for k in range(mode, n):
        weights[k+1] = weights[k] * (n-k) * p / ((k+1) * (1-p))
    normalizer = fsum(weights)
    return tuple(weight / normalizer for weight in weights)


def mcnemar(up, down):
    n = up + down
    lower_tail = sum(comb(n, k) for k in range(min(up, down) + 1))
    return min(1.0, 2 * lower_tail / (2 ** n))


@lru_cache(maxsize=4096)
def rejection_cut(discordant):
    cumulative = 0
    for cut, weight in enumerate(binomial(discordant, 0.5)):
        cumulative += weight
        if cumulative > 0.025:
            return cut - 1


@lru_cache(maxsize=4096)
def conditional_power(discordant, proportion):
    cut = rejection_cut(discordant)
    if cut < 0:
        return 0.0
    weights = binomial(discordant, proportion)
    return fsum(weights[:cut+1]) + fsum(weights[discordant-cut:])


def power(n, difference, discordance):
    return fsum(weight * conditional_power(k, (1 + difference / discordance) / 2)
                for k, weight in enumerate(binomial(n, discordance)) if weight > 1e-13)


def scenarios():
    output = []
    for discordance in (0.10, 0.15, 0.20, 0.25):
        for difference in (0.05, 0.075, 0.10):
            ninety = eighty = None
            for n in range(20, 1601, 20):
                value = power(n, difference, discordance)
                if eighty is None and value >= .8:
                    eighty = n
                if value >= .9:
                    ninety = n
                    break
            output.append(dict(discordance=discordance, difference=difference,
                               power_162=power(162, difference, discordance),
                               power_240=power(240, difference, discordance),
                               n80=eighty, n90=ninety))
    return output


def load(root, pilot, effort, task, arm):
    if effort == "max":
        source = PARENT / SOURCES[pilot]
        key = f"{arm}-max-{task.replace('/', '__')}"
        cell = source / "data/s2400" / ARMS[arm] / "rep0/cells" / key
        launch = {}
        history = []
    else:
        cell = path_for(root, pilot, effort, task, arm)
        history = [read(file) for file in attempts(root, pilot, effort, task, arm)]
        if not history:
            return {"status": "pending", "attempts": 0}
        launch = history[-1]
    result = cell / "result.json"
    if not result.is_file():
        failure = launch.get("failure", "no_result")
        return {"status": failure, "attempts": len(history), "elapsed": launch.get("elapsed"),
                "first_failure": history[0]["failure"] if history else None}
    row = read(result)
    pin = read(cell / "recording.json")
    claim = read(cell / "claim.json")["cell"]
    assert (row["taskId"], row["effort"], row["arm"], row["rep"]) == (task, effort, arm, 0)
    assert (claim["model"], claim["effectiveEffort"]) == ("gpt-6.2-sol", effort)
    if effort != "max":
        key = f"{arm}-max-{task.replace('/', '__')}"
        old_cell = PARENT / SOURCES[pilot] / "data/s2400" / ARMS[arm] / "rep0/cells" / key
        old_claim = read(old_cell / "claim.json")["cell"]
        assert claim["userSha256"] == old_claim["userSha256"], (pilot, task, arm)
        assert row["variantSha256"] == read(old_cell / "result.json")["variantSha256"], (pilot, task, arm)
    assert (pin["policy"], pin["wallMs"], pin["modelRequests"], pin["toolAttempts"]) == (
        "grading-events-v1", WALL * 1000, REQUESTS, TOOLS,
    )
    stages = row.get("stages") or {}
    first = stages.get("first") or {}
    second = stages.get("second") or {}
    issue = next((x for x in (row.get("initialFailure"), row.get("failure"), row.get("kind"),
                              first.get("failure"), second.get("failure")) if x in (LIMITS | FAULTS)), None)
    stage = next((name for name, entry in (("first", first), ("second", second))
                  if issue and entry.get("failure") == issue), "cell")
    check = (row.get("checkProcedure") or {}).get("status") == "compliant"
    compared = stages.get("selected") == 2 and check
    same_candidate = any(
        probe["kind"] == "tool_success"
        and probe["status"] in ("match", "mismatch")
        and probe.get("observed")
        and probe.get("candidateMatches") is True
        for probe in row.get("checks", [])
    )
    before = first.get("answerKind")
    after = row.get("answerKind")
    wrong = ("incorrect", "invalid_submission")
    return {"status": issue or "natural", "failure_stage": stage if issue else None,
            "attempts": len(history) or 1,
            "first_failure": history[0]["failure"] if history else None,
            "correct": after == "correct", "verified_correct": row["kind"] == "correct",
            "elapsed": row["elapsedMs"] / 1000, "requests": row["modelRequests"],
            "tools": row["toolAttempts"], "check": check, "same_candidate": same_candidate,
            "verification": (row.get("verification") or {}).get("status"),
            "first_elapsed": first.get("elapsedMs"), "second_elapsed": second.get("elapsedMs"),
            "improved": compared and before in wrong and after == "correct",
            "regressed": compared and before == "correct" and after in wrong,
            "user_sha": claim["userSha256"], "system_sha": claim["effectivePiSystemSha256"]}


def distribution(values):
    values = sorted(values)
    n = len(values)
    return dict(n=n, mean=mean(values), median=median(values), p99=values[ceil(n * .99)-1],
                max=values[-1], slot_hours=sum(values)/3600) if n else None


def group(rows):
    pairs = [row for row in rows if all(row[arm]["status"] == "natural" for arm in ARMS)]
    counts = Counter((row["no-tools"]["correct"], row["qni-assisted"]["correct"]) for row in pairs)
    up, down = counts[False, True], counts[True, False]
    counts_by_arm = {}
    for arm in ARMS:
        entries = [row[arm] for row in rows]
        completed = [row for row in entries if row["status"] != "pending"]
        counts_by_arm[arm] = {
            "correct": sum(row[arm]["correct"] for row in pairs),
            "verified_correct": sum(row[arm]["verified_correct"] for row in pairs),
            "pending": len(entries) - len(completed),
            "status": dict(Counter(row["status"] for row in entries)),
            "stops": dict(Counter(row["status"] + "/" + (row.get("failure_stage") or "cell")
                                  for row in completed if row["status"] != "natural")),
            "retried": sum(row["attempts"] > 1 for row in entries),
            "initial_transport": sum(row.get("first_failure") == "transport_error" for row in entries),
            "verification": dict(Counter(row["verification"] for row in completed
                                         if row.get("verification"))),
            "checked": sum(row.get("check", False) for row in completed),
            "checked_final_candidate": sum(row.get("same_candidate", False) for row in completed),
            "improved": sum(row.get("improved", False) for row in completed),
            "regressed": sum(row.get("regressed", False) for row in completed),
            "time": distribution(row["elapsed"] for row in completed if row.get("elapsed") is not None),
            "first_time": distribution(row["first_elapsed"] / 1000 for row in completed
                                       if row.get("first_elapsed") is not None),
            "second_time": distribution(row["second_elapsed"] / 1000 for row in completed
                                        if row.get("second_elapsed") is not None),
            "requests": max((row.get("requests", 0) for row in completed), default=0),
            "tools": max((row.get("tools", 0) for row in completed), default=0),
        }
    return dict(planned=len(rows), pairs=len(pairs), arms=counts_by_arm,
                only_v2=up, only_no_tools=down, p=mcnemar(up, down) if pairs else None)


def main(root, with_power):
    by_effort = {}
    for effort in (*EFFORTS, "max"):
        rows = []
        for pilot in SOURCES:
            plan = read(root / "snapshots" / pilot / "plan/plan.json")
            for task in sorted(row["taskId"] for row in plan["tasks"]):
                cells = {arm: load(root, pilot, effort, task, arm) for arm in ARMS}
                for key in ("user_sha", "system_sha"):
                    assert len({row[key] for row in cells.values() if key in row}) <= 1, (task, effort, key)
                rows.append(dict(pilot=pilot, family=task.split("/")[1], task=task, **cells))
        if all(row[arm]["status"] == "pending" for row in rows for arm in ARMS):
            continue
        groups = {"all": group(rows)}
        for pilot in SOURCES:
            subset = [row for row in rows if row["pilot"] == pilot]
            groups[pilot] = group(subset)
            for family in sorted({row["family"] for row in subset}):
                groups[f"{pilot}/{family}"] = group([row for row in subset if row["family"] == family])
        by_effort[effort] = {"groups": groups, "pairs": rows}
    launches = [read(file) for file in (root / "launches").glob("*/*/*.json")]
    campaign = {
        "attempts": len(launches),
        "elapsed_hours": ((max(r["started"] + r["elapsed"] * 1e9 for r in launches)
                           - min(r["started"] for r in launches)) / 3.6e12 if launches else 0),
        "slot_hours": sum(r["elapsed"] for r in launches) / 3600,
    }
    print(json.dumps({"efforts": by_effort, "campaign": campaign,
                      "power": scenarios() if with_power else None}, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main(Path(sys.argv[1]), "--power" in sys.argv[2:])
