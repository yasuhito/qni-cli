"""Aggregate completed Luna runs for a descriptive plot, without inference on a hypothesis."""
from collections import Counter
import hashlib
import json
from pathlib import Path
import sys

import numpy as np

from qni_confirm_local_analyze import load, publish, read

LOWER = ("off", "low", "medium")
HIGH = ("high", "xhigh", "max")
ARMS = ("baseline", "v2")


def summarize(frame):
    valid = frame.dropna(subset=list(ARMS))
    tasks = valid.groupby("task")[list(ARMS)].mean().to_numpy()
    result = {"tasks": len(tasks), "pairs": len(valid), "excluded_pairs": len(frame)-len(valid)}
    keys = [("baseline", "accuracy_pct"), ("v2", "accuracy_pct"), ("difference", "pp")]
    if not len(tasks):
        return {**result, **{name: {key: None, "ci95": None} for name, key in keys}}
    values = 100 * np.column_stack((tasks, tasks[:, 1]-tasks[:, 0]))
    rng = np.random.default_rng(20261207)
    draws = np.concatenate([
        values[rng.integers(len(values), size=(1000, len(values)))].mean(axis=1)
        for _ in range(100)
    ])
    intervals = np.quantile(draws, [.025, .975], axis=0).T
    return {**result, **{
        name: {key: float(mean), "ci95": ci.tolist()}
        for (name, key), mean, ci in zip(keys, values.mean(axis=0), intervals)
    }}


def cohort(root, efforts, repeats, all_cells):
    completed = read(root / "completed.json")
    assert completed["done"] == all_cells and completed["remaining"] == 0
    plan = root / "release/confirm-plan"
    path = plan / "schedule.json"
    digest = hashlib.sha256(path.read_bytes()).hexdigest()
    assert digest == read(root / "seal.json")["schedule"]
    schedule = [p for p in read(path) if p["group"] != "secondary"]
    assert len({p["id"] for p in schedule}) == 360
    assert {p["effort"] for p in schedule} == set(efforts)
    assert Counter((p["effort"], p["rep"]) for p in schedule) == {
        (effort, rep): 360 for effort in efforts for rep in range(repeats)
    }
    assert all(sorted(p["arms"]) == ["no-tools", "qni-assisted"] for p in schedule)
    frame, usage = load(root, schedule, read(plan / "analysis-metadata.json")["metadata"])
    output = []
    for effort in efforts:
        rows = frame[frame.effort == effort]
        result = summarize(rows)
        for arm in ARMS:
            result[arm].update(
                missing=dict(Counter(rows[arm+"_excluded"].dropna())),
                recorded_wall_timeouts=sum(
                    "wall_timeout" in {r.get("failure"), r.get("initialFailure"), r.get("kind")}
                    for r in usage[arm] if r["effort"] == effort
                ),
            )
        output.append({"effort": effort, "repetitions": repeats, **result})
    return output, set(frame.task)


def main(high_root, lower_root):
    high, high_tasks = cohort(high_root, HIGH, 2, 4320)
    lower, lower_tasks = cohort(lower_root, LOWER, 4, 13248)
    assert high_tasks == lower_tasks
    rows = lower + high
    best = max((row[arm]["accuracy_pct"] for row in rows for arm in ARMS
                if row[arm]["accuracy_pct"] is not None), default=None)
    highest = [{"effort": row["effort"], "condition": arm, "accuracy_pct": best}
               for row in rows for arm in ARMS if best is not None and row[arm]["accuracy_pct"] == best]
    out = {"tasks_planned": 360, "bootstrap_draws": 100000, "bootstrap_seed": 20261207,
           "rows": rows, "highest": highest}
    publish(high_root / "effort-accuracy.json", json.dumps(out, ensure_ascii=False, allow_nan=False, indent=2) + "\n")


if __name__ == "__main__":
    assert len(sys.argv) == 3
    main(Path(sys.argv[1]), Path(sys.argv[2]))
