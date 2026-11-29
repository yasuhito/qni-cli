"""One confirmatory analysis, after all 13,248 dispatches are terminal."""

from collections import Counter
import hashlib
import json
import os
from pathlib import Path
import sys
import warnings
from tempfile import NamedTemporaryFile

import numpy as np
import pandas as pd
import scipy
from scipy import stats
import statsmodels
from statsmodels.genmod.bayes_mixed_glm import BinomialBayesMixedGLM

INFRA = {"no_result", "auth_error", "identity_error", "transport_error",
         "quota_error", "unexpected_recovery"}
V2 = "two-stage-check-required-v2"
EFFORTS = ("off", "low", "medium")
RNG = np.random.default_rng(20261129)


def read(path):
    return json.loads(path.read_bytes())


def status(row):
    if row is None:
        return np.nan, "no_result"
    fault = next((x for x in (row.get("failure"), row.get("initialFailure"), row.get("kind"))
                  if x in INFRA), None)
    stages = row.get("stages") or {}
    fallback = (stages.get("selected") == 1
                and (stages.get("first") or {}).get("submissionValid")
                and row.get("answerKind"))
    if fault and not fallback:
        return np.nan, fault
    return int(row.get("answerKind") == "correct"), None


def load(root, schedule, metadata):
    records = []
    usages = {"baseline": [], "v2": []}
    for pair in schedule:
        ident, effort, rep = (pair[k] for k in ("id", "effort", "rep"))
        out = {"task": ident, "effort": effort, "rep": rep, "group": pair["group"],
               **metadata[ident]}
        slug = ident.replace("/", "__")
        for arm, name, variant in [("no-tools", "baseline", "baseline"), ("qni-assisted", "v2", V2)]:
            dispatch = root / "dispatch" / f"{arm}-{effort}-{rep}-{slug}"
            assert (dispatch / "launched.json").is_file() and (dispatch / "finished.json").is_file(), dispatch
            file = root / "cells" / variant / f"rep{rep}" / "cells" / f"{arm}-{effort}-{slug}" / "result.json"
            row = read(file) if file.exists() else None
            if row is not None:
                assert (row["taskId"], row["effort"], row["rep"], row["arm"]) == (ident, effort, rep, arm)
                assert row["variant"] == variant
                usages[name].append(row)
            out[name], out[name + "_excluded"] = status(row)
            out[name + "_grader"] = row is not None and "grader_error" in (row.get("failure"), row.get("kind"))
        records.append(out)
    frame = pd.DataFrame(records)
    assert not frame.duplicated(["task", "effort", "rep"]).any()
    return frame.assign(delta=frame.v2-frame.baseline), usages


def eligible(frame):
    observed = frame.dropna(subset="delta").groupby("task").effort.agg(["size", "nunique"])
    return set(observed.index[(observed["size"] >= 9) & (observed["nunique"] == 3)])


def averages(frame):
    return frame.groupby("task").delta.mean().dropna()


def describe(frame):
    values = averages(frame)
    valid = frame.dropna(subset="delta")
    if values.empty:
        return {"tasks": 0, "pairs": 0, "excluded": len(frame)}
    return {"tasks": len(values), "pairs": len(valid), "excluded": len(frame)-len(valid),
            "baseline_correct": int(valid.baseline.sum()), "v2_correct": int(valid.v2.sum()),
            "difference_pp": 100*float(values.mean())}


def bootstrap(frame):
    groups = [averages(rows).to_numpy() for _, rows in frame.groupby("group")]
    groups = [g for g in groups if len(g)]
    n = sum(map(len, groups))
    if not n:
        return None
    # Keep the registered 88:272 source weights in each resample when both sources are present.
    if set(frame.group) == {"public", "authored"} and len(groups) == 2:
        counts = (272, 88)  # pandas groupby order is authored, public.
    else:
        counts = tuple(map(len, groups))
    draws = np.concatenate([
        sum(g[RNG.integers(len(g), size=(2000, count))].sum(axis=1) for g, count in zip(groups, counts))
        / sum(counts)
        for _ in range(50)
    ])
    return (100*np.quantile(draws, [.025, .975])).tolist()


def tests(frame):
    values = averages(frame)
    nonzero = values[values != 0]
    t = {"degrees_of_freedom": len(values)-1, "one_sided_p": None, "two_sided_ci_pp": None}
    if len(values) > 1 and values.std() > 0:
        one = stats.ttest_1samp(values, 0, alternative="greater")
        ci = stats.ttest_1samp(values, 0).confidence_interval()
        t.update(statistic=float(one.statistic), one_sided_p=float(one.pvalue),
                 two_sided_ci_pp=[100*float(ci.low), 100*float(ci.high)])
    return {"t": t, "sign_one_sided_p": float(stats.binomtest(int((nonzero > 0).sum()), len(nonzero), alternative="greater").pvalue) if len(nonzero) else 1.,
            "wilcoxon_one_sided_p": float(stats.wilcoxon(values.round(12), alternative="greater", method="asymptotic").pvalue) if len(nonzero) else 1.}


def mixed(frame):
    valid = frame.dropna(subset="delta")
    if valid.empty:
        return None
    stacked = valid.melt(id_vars=["task", "group", "effort", "rep"], value_vars=["baseline", "v2"],
                         var_name="condition", value_name="correct")
    stacked["treated"] = (stacked.condition == "v2").astype(int)
    outputs = {}
    models = [("registered", "correct ~ treated + C(effort) + C(rep)")]
    if stacked.group.nunique() > 1:
        models.append(("exploratory_source_interaction", "correct ~ treated * C(group) + C(effort) + C(rep)"))
    for label, formula in models:
        with warnings.catch_warnings(record=True) as caught:
            model = BinomialBayesMixedGLM.from_formula(formula, {"task": "0 + C(task)"}, stacked,
                                                       vcp_p=.5, fe_p=2)
            fit = model.fit_vb()
        outputs[label] = {"converged": bool(fit.optim_retvals["success"]),
                          "warnings": [str(item.message) for item in caught],
                          "effects": {term: {"log_or": float(mu), "or": float(np.exp(mu)),
                                             "interval": np.exp([mu-1.96*sd, mu+1.96*sd]).tolist()}
                                      for term, mu, sd in zip(model.exog_names, fit.fe_mean, fit.fe_sd)},
                          "task_sd": float(np.exp(fit.vcp_mean[0]))}
    return outputs


def impute(frame, baseline_value, v2_value):
    result = frame.assign(baseline=frame.baseline.fillna(baseline_value), v2=frame.v2.fillna(v2_value))
    return describe(result.assign(delta=result.v2-result.baseline))


def breakdown(frame, key):
    return {str(k): describe(rows) for k, rows in frame.groupby(key)}


def outcomes(frame):
    keep = eligible(frame)
    restricted = frame[frame.task.isin(keep)]
    exclude_graders = frame[~(frame.baseline_grader | frame.v2_grader)]
    return {"estimate": describe(restricted), **tests(restricted), "bootstrap_ci_pp": bootstrap(restricted),
            "missing": {arm: {str(k): {str(effort): dict(Counter(x for x in part[arm+"_excluded"] if x is not None))
                                      for effort, part in group.groupby("effort")}
                              for k, group in frame.groupby("group")} for arm in ("baseline", "v2")},
            "grader_failures": {arm: int(frame[arm+"_grader"].sum()) for arm in ("baseline", "v2")},
            "effort": breakdown(restricted, "effort"), "repetition": breakdown(restricted, "rep"),
            "source": breakdown(restricted, "source"), "category": breakdown(restricted, "category"),
            "origin": breakdown(restricted, "group"), "mixed": mixed(restricted),
            "sensitivity": {"both_wrong": impute(frame, 0, 0), "favours_baseline": impute(frame, 1, 0),
                            "favours_v2": impute(frame, 0, 1),
                            "without_grader_failures": describe(exclude_graders[exclude_graders.task.isin(eligible(exclude_graders))])}}


def secondary_weights(frame, selection):
    effects = averages(frame[frame.task.isin(eligible(frame))])
    tags = {x["id"]: (x["family"], x["width"], x["band"]) for x in selection["tasks"]}
    weights = {(x["family"], x["width"], x["band"]): x["count"] for x in selection["strata"]}
    values = {}
    for ident, effect in effects.items():
        values.setdefault(tags[ident], []).append(effect)
    strata = {tag: np.mean(samples) for tag, samples in values.items()}
    if not strata:
        return None
    return {"equal_strata_pp": 100*float(np.mean(list(strata.values()))),
            "population_weighted_pp": 100*float(np.average(list(strata.values()), weights=[weights[k] for k in strata])),
            "observed_strata": len(strata), "planned_strata": len(weights)}


def usage(rows):
    checks = Counter(c.get("status") or c.get("kind") for row in rows for c in row.get("checks", []))
    result = {"results": len(rows), "cells_with_check": sum(bool(r.get("checks")) for r in rows), "checks": dict(checks)}
    for name in ("modelRequests", "toolAttempts", "elapsedMs"):
        values = [r[name] for r in rows if r.get(name) is not None]
        result[name] = {"total": sum(values), "mean": float(np.mean(values)) if values else None}
    for token in ("input", "output", "cacheRead", "cacheWrite"):
        values = [r["observedReportedTotals"][token] for r in rows
                  if (r.get("observedReportedTotals") or {}).get(token) is not None]
        result[token+"_tokens"] = {"n": len(values), "total": sum(values)}
    result["fallback_after_infra"] = sum(
        (r.get("stages") or {}).get("selected") == 1 and status(r)[1] is None
        and r.get("initialFailure") in INFRA for r in rows)
    return result


def publish(file, text):
    with NamedTemporaryFile(mode="w", encoding="utf-8", dir=file.parent, delete=False) as temp:
        temp.write(text)
        temp.flush()
        os.fsync(temp.fileno())
    try:
        os.link(temp.name, file)
    finally:
        os.unlink(temp.name)
    directory = os.open(file.parent, os.O_RDONLY)
    try:
        os.fsync(directory)
    finally:
        os.close(directory)


def main(root):
    completed = read(root / "completed.json")
    assert completed["done"] == 13248 and completed["remaining"] == 0
    release = root / "release"
    plan = release / "confirm-plan"
    schedule_file = plan / "schedule.json"
    seal = read(root / "seal.json")
    assert hashlib.sha256(schedule_file.read_bytes()).hexdigest() == seal["schedule"]
    publish(root / "analysis.started.json",
            json.dumps({"planned_cells": 13248, "schedule": seal["schedule"]})+"\n")
    definitions = read(plan / "analysis-metadata.json")
    frame, usages = load(root, read(schedule_file), definitions["metadata"])
    primary, secondary = frame[frame.group != "secondary"], frame[frame.group == "secondary"]
    assert len(primary) == 4320 and len(secondary) == 2304
    out = {"primary": outcomes(primary), "secondary": outcomes(secondary),
           "usage": {arm: usage(rows) for arm, rows in usages.items()},
           "versions": {"python": sys.version.split()[0], "numpy": np.__version__, "pandas": pd.__version__,
                        "scipy": scipy.__version__, "statsmodels": statsmodels.__version__}}
    out["secondary"]["strata"] = secondary_weights(secondary, definitions["selection"])
    p = out["primary"]
    estimate = p["estimate"]
    enough = estimate["tasks"] >= 344
    value = p["t"]["one_sided_p"]
    decision = "判定不能" if not enough or value is None else "主仮説を支持" if value < .05 else "主仮説の判定基準に未達"
    out["primary"]["decision"] = decision
    out["primary"]["effort_degradation_exceeds_5pp"] = {
        k: (r.get("difference_pp", 0.) < -5.) for k, r in p["effort"].items()}
    publish(root / "confirm-final-statistics.json", json.dumps(out, indent=2, ensure_ascii=False, allow_nan=False)+"\n")
    number = lambda item: "算出不能" if item is None else str(item)
    text = ["# Luna の確認評価の最終報告", "", f"主判定は **{decision}**。", "",
            f"有効課題 {estimate['tasks']} 件、有効な対応組 {estimate['pairs']} 組。",
            f"課題を等重みにした平均差は {number(estimate.get('difference_pp'))} ポイント、"
            f"片側 t 検定の p 値は {number(value)}。", "",
            "## 主・副評価と副解析", "",
            "副評価と副解析の検定値は未補正で、主判定には含めない。", "",
            "```json", json.dumps(out, indent=2, ensure_ascii=False, allow_nan=False), "```", ""]
    publish(root / "confirm-final-summary.md", "\n".join(text))


if __name__ == "__main__":
    main(Path(sys.argv[1]))
