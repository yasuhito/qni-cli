"""Rebuild the Luna benchmark review from the two completed local runs."""
import argparse
import csv
import json
from collections import Counter
from datetime import datetime
from hashlib import sha256
from pathlib import Path
import re
import sys

import numpy as np
import pandas as pd
from scipy.stats import nct, t

DIRECTORY = Path(__file__).resolve().parent
sys.path.insert(0, str(DIRECTORY.parents[1] / "scripts"))
from qni_confirm_local_analyze import V2, averages, eligible, load, read

from plot import EFFORTS

ARMS = ("baseline", "v2")
DISPATCH_ARMS = ("no-tools", "qni-assisted")
DIFFICULTIES = ("初級", "中級", "上級")
TASK_LEDGER_SHA = "f9636bfe626e5f4b4c99517949b8d4bc4102b3d470ff8bb1559475560980418e"


def collect(root, efforts, repeats, expected_done):
    completed = read(root / "completed.json")
    assert (completed["done"], completed["remaining"]) == (expected_done, 0)
    release = root / "release"
    plan = release / "confirm-plan"
    digest = sha256((plan / "schedule.json").read_bytes()).hexdigest()
    assert digest == read(root / "seal.json")["schedule"]
    schedule = [pair for pair in read(plan / "schedule.json") if pair["group"] != "secondary"]
    assert Counter((p["effort"], p["rep"]) for p in schedule) == {
        (effort, rep): 360 for effort in efforts for rep in range(repeats)
    }
    assert all(sorted(p["arms"]) == sorted(DISPATCH_ARMS) for p in schedule)
    task_ids = {pair["id"] for pair in schedule}
    metadata = {key: val for key, val in read(plan / "analysis-metadata.json")["metadata"].items()
                if key in task_ids}
    assert len(task_ids) == len(metadata) == 360
    pairs, usage = load(root, schedule, metadata)
    unit_records = []
    for arm, dispatch_arm in zip(ARMS, DISPATCH_ARMS):
        by_cell = {(row["taskId"], row["effort"], row["rep"]): row for row in usage[arm]}
        for pair in schedule:
            ident, effort, rep = (pair[name] for name in ("id", "effort", "rep"))
            key = f"{dispatch_arm}-{effort}-{rep}-{ident.replace('/', '__')}"
            dispatch = root / "dispatch" / key
            launch = read(dispatch / "launched.json")
            finish = read(dispatch / "finished.json")
            dispatch_s = (datetime.fromisoformat(finish["at"]) -
                          datetime.fromisoformat(launch["at"])).total_seconds()
            assert dispatch_s >= 0, key
            row = by_cell.get((ident, effort, rep), {})
            kinds = {row.get(key) for key in ("failure", "initialFailure", "kind", "answerKind")}
            ungraded_ledger = "ledger_error" in kinds and row.get("answerKind") is None
            result_dir = root / "cells" / ("baseline" if arm == "baseline" else V2)
            ledger_stop = result_dir / f"rep{rep}" / "cells" / f"{dispatch_arm}-{effort}-{ident.replace('/', '__')}" / "ledger-stop.json"
            unit_records.append({
                "task": ident, "effort": effort, "rep": rep, "arm": arm,
                "dispatch_s": dispatch_s,
                "runner_s": row.get("elapsedMs", np.nan) / 1000,
                "timeout": "wall_timeout" in kinds,
                "grader_error": "grader_error" in kinds,
                "ungraded_ledger": ungraded_ledger,
                "ledger_size_stop": ungraded_ledger and ledger_stop.is_file(),
                "answer_kind": row.get("answerKind"),
                "finish_state": finish["state"],
            })
    return pairs, pd.DataFrame(unit_records)


def task_metadata(root, pairs, assignments, audit):
    group = pairs.drop_duplicates("task").set_index("task")[["group", "category", "source"]]
    frozen = audit / "primary.jsonl"
    assert sha256(frozen.read_bytes()).hexdigest() == TASK_LEDGER_SHA
    decisions = {row["id"]: row for row in read_json_lines(audit / "decisions.jsonl")}
    ledger = {row["id"] for row in read_json_lines(frozen)}
    assert ledger == set(group.index)
    authored = group[group.group == "authored"].index
    with assignments.open() as stream:
        difficulty = {row["課題ID"]: row["難易度"] for row in csv.DictReader(stream, delimiter="\t")}
    assert set(difficulty) == set(authored) and set(difficulty.values()) == set(DIFFICULTIES)
    group["authored_difficulty"] = pd.Series(difficulty)
    paths = root / "release/benchmarks/quantum-katas"
    qubits = {}
    for ident in ledger:
        path = paths / (ident + ".md")
        grade = path.read_bytes()
        assert sha256(grade).hexdigest() == decisions[ident]["hashes"]["grade"], ident
        qubits[ident] = int(re.search(rb"^qubits: (\d+)$", grade.split(b"---", 2)[1], re.M)[1])
    group["qubits"] = pd.Series(qubits)
    group["public_collection"] = group.source.where(group.group == "public")
    return group.drop(columns="source").sort_index()


def read_json_lines(path):
    return [json.loads(line) for line in path.read_text().splitlines()]


def per_task(metadata, pairs, units):
    result = metadata.copy()
    valid = pairs.dropna(subset=list(ARMS))
    rates = {}
    for effort in EFFORTS:
        cells = valid[valid.effort == effort].groupby("task")[list(ARMS)]
        rate = cells.mean().reindex(result.index)
        rates[effort] = rate
        result[f"{effort}_valid_pairs"] = cells.size().reindex(result.index, fill_value=0)
        for arm in ARMS:
            result[f"{effort}_{arm}_accuracy_pct"] = (100 * rate[arm]).round(4)
            timed = units[(units.effort == effort) & (units.arm == arm)].groupby("task")
            for column, quantity in [
                ("mean_s", timed.dispatch_s.mean().round(3)),
                ("timeouts", timed.timeout.sum()),
                ("grader_errors", timed.grader_error.sum()),
                ("ungraded_ledger", timed.ungraded_ledger.sum()),
            ]:
                result[f"{effort}_{arm}_{column}"] = quantity
    totals = units.groupby("task")
    result["mean_s"] = totals.dispatch_s.mean().round(3)
    result["total_s"] = totals.dispatch_s.sum().round(3)
    result["timeouts"] = totals.timeout.sum()
    result["grader_errors"] = totals.grader_error.sum()
    result["ungraded_ledger"] = totals.ungraded_ledger.sum()
    accuracy = pd.concat(rates, axis=1)
    low_max = accuracy.loc[:, EFFORTS[1]:] if False else accuracy.drop(columns="off", level=0)
    complete = (result[[f"{e}_valid_pairs" for e in EFFORTS[1:]]] >= 2).all(axis=1)
    result["easy"] = complete & low_max.ge(.9).all(axis=1)
    result["unsolved_at_max"] = (result.max_valid_pairs == 2) & rates["max"].eq(0).all(axis=1)
    result["effort_spread_pp"] = 100 * pd.concat([
        low_max.xs(arm, axis=1, level=1).max(axis=1, skipna=False)
        - low_max.xs(arm, axis=1, level=1).min(axis=1, skipna=False)
        for arm in ARMS
    ], axis=1).max(axis=1, skipna=False)
    delta = accuracy.xs("v2", axis=1, level=1) - accuracy.xs("baseline", axis=1, level=1)
    result["largest_condition_gap_low_max_pp"] = 100 * delta.drop(columns="off").abs().max(axis=1, skipna=False)
    result["effort_separates"] = complete & result.effort_spread_pp.ge(50 - 1e-9)
    result["condition_separates"] = complete & result.largest_condition_gap_low_max_pp.ge(50 - 1e-9)
    result["v2_minus_baseline_pp"] = 100 * delta.mean(axis=1, skipna=False)
    result["qni_helps"] = complete & result.off_valid_pairs.ge(2) & result.v2_minus_baseline_pp.ge(25 - 1e-9)
    result["qni_hurts"] = complete & result.off_valid_pairs.ge(2) & result.v2_minus_baseline_pp.le(-25 + 1e-9)
    result["keep_without_extremes"] = ~(result.easy | result.unsolved_at_max)
    max_ungraded = result[[f"max_{arm}_ungraded_ledger" for arm in ARMS]].sum(axis=1)
    max_grader_errors = result[[f"max_{arm}_grader_errors" for arm in ARMS]].sum(axis=1)
    result["keep_pending_cap_review"] = ~(result.easy | (
        result.unsolved_at_max & max_ungraded.eq(0) & max_grader_errors.eq(0)
    ))
    result["keep_separating"] = result.keep_without_extremes & (result.effort_separates | result.condition_separates)
    for column in result.filter(regex="_pp$"):
        result[column] = result[column].round(4)
    return result


def power(n, sd, delta=.018):
    return nct.sf(t.ppf(.95, n - 1), n - 1, delta * np.sqrt(n) / sd)


def summaries(result, pairs, units):
    lower = pairs[pairs.effort.isin(EFFORTS[:3])]
    effects = averages(lower[lower.task.isin(eligible(lower))])
    assert len(effects) == 359 and abs(effects.mean() - .01792436903857517) < 1e-12
    for label, subset in [("full", result),
                          ("pending cap review", result[result.keep_pending_cap_review]),
                          ("without extremes", result[result.keep_without_extremes]),
                          ("separating", result[result.keep_separating])]:
        used = effects.loc[effects.index.intersection(subset.index)]
        hours = units[units.task.isin(subset.index)].groupby(units.effort.isin(EFFORTS[:3])).dispatch_s.sum() / 3600
        print(label, len(subset), len(used), used.mean(), used.std(), power(len(used), used.std()),
              power(len(used), effects.std()), {("lower" if k else "upper"): v for k, v in hours.items()})
        print(subset.groupby(["category", "group"]).size().unstack(fill_value=0).to_string())

    flags = ["easy", "unsolved_at_max", "effort_separates", "condition_separates", "qni_helps", "qni_hurts"]
    print("Flags", result[flags].sum().to_dict())
    print("Separation union", (result.effort_separates | result.condition_separates).sum())
    compare = result.filter(regex=r"^(low|medium|high|xhigh|max)_(baseline|v2)_accuracy_pct$")
    complete = result[[f"{e}_valid_pairs" for e in EFFORTS[1:]]].ge(2).all(axis=1)
    print("Ceiling thresholds with coverage",
          {threshold: int((complete & compare.ge(threshold).all(axis=1)).sum()) for threshold in (75, 90)})
    print("Direction thresholds with coverage",
          {threshold: (int((complete & result.off_valid_pairs.ge(2) & result.v2_minus_baseline_pp.ge(threshold)).sum()),
                       int((complete & result.off_valid_pairs.ge(2) & result.v2_minus_baseline_pp.le(-threshold)).sum()))
           for threshold in (20, 25, 30)})
    print("Missing max pair", result[result.max_valid_pairs < 2][["max_valid_pairs", "max_baseline_accuracy_pct", "max_v2_accuracy_pct"]].to_string())
    print("Timing", units.groupby(["effort", "arm"]).agg(
        runs=("dispatch_s", "size"), hours=("dispatch_s", lambda x: x.sum()/3600),
        mean_s=("dispatch_s", "mean"), runner_records=("runner_s", "count"),
        runner_h=("runner_s", lambda x: x.sum()/3600), timeouts=("timeout", "sum"),
        grader_errors=("grader_error", "sum"), ungraded_ledger=("ungraded_ledger", "sum"),
        ledger_size_stop=("ledger_size_stop", "sum")).reindex(EFFORTS, level="effort").round(3).to_string())
    print("Timeout finish states", units[units.timeout].groupby(["effort","arm","finish_state","answer_kind"], dropna=False).size().to_string())
    print("Finish without result timer", units[units.runner_s.isna()].to_string(index=False))
    for column in ("total_s", "timeouts", "grader_errors", "v2_minus_baseline_pp"):
        print(column, result.nlargest(12, column)[[column, "group", "timeouts"]].to_string())
    print("v2 harms", result.nsmallest(12, "v2_minus_baseline_pp")[["v2_minus_baseline_pp", "timeouts", "grader_errors"]].to_string())
    hard = result[result.unsolved_at_max].index
    hard_outcomes = units[units.task.isin(hard)].assign(
        answer_kind=lambda f: f.answer_kind.fillna("none")
    ).pivot_table(index="task", columns="answer_kind", values="rep", aggfunc="count", fill_value=0)
    print("Hard profiles", result.loc[hard, ["qubits", "authored_difficulty", "timeouts", "grader_errors"]].join(hard_outcomes).to_string())
    late = units[units.task.isin(hard) & units.effort.eq("max")]
    print("Hard max", late.groupby(
        ["answer_kind", "ungraded_ledger", "ledger_size_stop", "grader_error"], dropna=False).size().to_string())
    print("Hard max by task", late.groupby("task")[["ungraded_ledger", "ledger_size_stop", "grader_error"]].sum().to_string())
    hard_valid = pairs[pairs.task.isin(hard)].dropna(subset=list(ARMS))
    print("Hard any success", hard_valid.groupby("task")[list(ARMS)].sum().gt(0).any(axis=1).sum())
    print("All-effort zero", result.filter(regex=r"^(off|low|medium|high|xhigh|max)_(baseline|v2)_accuracy_pct$").eq(0).all(axis=1).sum())
    print("Hard with successful early effort", pairs[pairs.task.isin(hard) & pairs.effort.isin(EFFORTS[:3])].dropna(subset=list(ARMS)).groupby("task")[list(ARMS)].sum().gt(0).any(axis=1).sum())
    print("Top timeout hours", units.loc[units.timeout, "dispatch_s"].sum()/3600)
    print("Per-category flags", result.groupby("category")[flags].sum().to_string())
    print("Per-difficulty flags", result.groupby("authored_difficulty")[flags].sum().to_string())
    print("Per-origin flags", result.groupby("group")[flags].sum().to_string())
    print("Category hours and timeouts", units.join(result.category, on="task").groupby("category").agg(
        hours=("dispatch_s", lambda x: x.sum()/3600), timeouts=("timeout", "sum")).to_string())
    print("Timeout-heavy hours", result.loc[result.timeouts.ge(3), ["total_s", "timeouts"]].to_string())
    faults = units.groupby(["task", "effort", "rep"])[["ungraded_ledger", "grader_error"]].any()
    filtered = pairs.join(faults, on=["task", "effort", "rep"]).query(
        "not ungraded_ledger and not grader_error").dropna(subset=list(ARMS))
    rates = filtered.groupby(["task", "effort"])[list(ARMS)].mean().unstack()
    rates.columns = [f"{arm}_{effort}" for arm, effort in rates.columns]
    max_cols = ["baseline_max", "v2_max"]
    print("Sensitivity max", rates[max_cols].mean().to_dict(), rates[max_cols].notna().sum().to_dict())
    print("Sensitivity max difficulty", rates[max_cols].join(result.authored_difficulty).groupby(
        "authored_difficulty")[max_cols].mean().to_string())
    print("Sensitivity max categories", rates[max_cols].join(result.category).groupby(
        "category")[max_cols].mean().to_string())
    print("Ledger-affected max tasks", units[units.effort.eq("max") & units.ungraded_ledger].task.nunique())
    print("Difficulty width stats", result.groupby("authored_difficulty").qubits.agg(["min", "median", "max"]).to_string())


def group_rates(result):
    fields = [f"{effort}_{arm}_accuracy_pct" for effort in EFFORTS for arm in ARMS]
    groups = [("種類", "category"), ("出どころ", "group"), ("公開課題集", "public_collection"),
              ("書き足しの難易度", "authored_difficulty")]
    summaries = {}
    for label, by in groups:
        grouped = result.groupby(by)
        tab = grouped[fields].mean()
        tab.insert(0, "課題数", grouped.size())
        summaries[label] = tab
        print(label, tab.round(2).to_string())
    return summaries["種類"]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("confirm", type=Path)
    parser.add_argument("high", type=Path)
    parser.add_argument("assignments", type=Path)
    args = parser.parse_args()
    low_pairs, low_units = collect(args.confirm, EFFORTS[:3], 4, 13248)
    high_pairs, high_units = collect(args.high, EFFORTS[3:], 2, 4320)
    for field in ("group", "source", "category"):
        assert low_pairs.groupby("task")[field].first().equals(high_pairs.groupby("task")[field].first())
    pairs = pd.concat([low_pairs, high_pairs], ignore_index=True)
    units = pd.concat([low_units, high_units], ignore_index=True)
    assert len(pairs) == 6480 and len(units) == 12960
    metadata = task_metadata(args.high, pairs, args.assignments,
                             DIRECTORY.parent / "qni-luna-confirm-v1/confirmatory-audit")
    result = per_task(metadata, pairs, units)
    prior = read(args.high / "effort-accuracy.json")
    for row in prior["rows"]:
        effort = row["effort"]
        for arm in ARMS:
            assert abs(result[f"{effort}_{arm}_accuracy_pct"].mean() - row[arm]["accuracy_pct"]) < .0001
            assert result[f"{effort}_{arm}_timeouts"].sum() == row[arm]["recorded_wall_timeouts"]
    result.to_csv(DIRECTORY / "per-task.csv")
    group_rates(result)
    summaries(result, pairs, units)


if __name__ == "__main__":
    main()
