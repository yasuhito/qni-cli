#!/usr/bin/env python3
"""Collect the audited task artifacts and record approval against file digests."""
from hashlib import sha256
import json
from pathlib import Path
from shutil import copytree
import sys


def read(path):
    return json.loads(path.read_text()) if path.is_file() else []


def collect(location, evidence):
    bundles = evidence / "isolated" / "bundles"
    decisions = []
    initial_rejections = []
    revision = bundles / "A14"
    assert (revision / "done").is_file()
    revised = {r["id"]: r for r in read(revision / "work" / "decisions.json")}
    rechecked = grade_ids(revision)
    for line in (location / "assignments.tsv").read_text().splitlines():
        author, stratum, count, _ = line.split("\t")
        audit = bundles / f"A{int(author[1:]) + 6:02}"
        assert (audit / "done").is_file()
        reviews = read(audit / "work" / "decisions.json")
        by_id = {row["id"]: row for row in reviews}
        assert len(by_id) == len(reviews)
        checked = grade_ids(audit)
        for n in range(1, int(count) + 1):
            index = f"{n:02}"
            task_id = f"timelimit-pilot/{stratum}/{index}"
            record = dict(by_id.get(task_id, {
                "id": task_id, "verdict": "reject",
                "reason": "独立監査の判定が得られなかった。", "grader": "監査判定なし。",
            }), author=author, audit=audit.name)
            folder = audit / "work" / "tasks" / index
            if task_id in revised:
                assert record["verdict"] == "reject"
                initial_rejections.append(dict(record))
                copytree(folder, location / "rejected-drafts" / stratum / index, dirs_exist_ok=True)
                record = dict(revised[task_id], author="A13", audit="A14", revised=True)
                folder = revision / "work" / "tasks" / index
                eligible = rechecked
            else:
                eligible = checked
            assert record["verdict"] in {"accept", "reject"}
            for key in ("reason", "grader"):
                record[key] = record[key].replace(chr(0x2014), "、")
            if record["verdict"] == "accept" and task_id not in eligible:
                record["verdict"] = "reject"
                record["reason"] += " 実採点の再実行で模範解答と誤答を確認できなかった。"
            task_files = {key: folder / name for key, name in (
                ("gradingSha256", "task.md"), ("bodySha256", "prompt.md"),
                ("referenceSha256", "reference.json"),
            )}
            if all(f.is_file() for f in task_files.values()):
                record.update({key: sha256(file.read_bytes()).hexdigest()
                               for key, file in task_files.items()})
                copytree(folder, location / "tasks" / stratum / index, dirs_exist_ok=True)
            decisions.append(record)
    for name, rows in (("decisions.json", decisions), ("initial-rejections.json", initial_rejections)):
        data = json.dumps(rows, ensure_ascii=False, indent=2).replace(chr(0x2014), "、")
        (location / name).write_text(data + "\n")


def grade_ids(bundle):
    return {json.loads(line)["id"] for line in
            (bundle / "coordinator-grading.jsonl").read_text().splitlines()}


def collect_interference_revisions(location, evidence):
    bundle = evidence / "isolated" / "bundles" / "A16"
    assert (bundle / "done").is_file()
    original = {r["id"]: r for r in read(location / "decisions.json")}
    reviews = {r["id"]: r for r in read(bundle / "work" / "decisions.json")}
    checked = grade_ids(bundle)
    decisions = []
    for index in ("01", "02", "04", "05", "06", "07"):
        task_id = "timelimit-pilot/states/interference/" + index
        assert original[task_id]["verdict"] == "reject"
        record = dict(reviews.get(task_id, {
            "id": task_id, "verdict": "reject",
            "reason": "再監査の判定が得られなかった。", "grader": "再監査判定なし。",
        }), author="A15", audit="A16", revised=True)
        assert record["verdict"] in {"accept", "reject"}
        if record["verdict"] == "accept" and task_id not in checked:
            record["verdict"] = "reject"
            record["reason"] += " 実採点の再実行で模範解答と誤答を確認できなかった。"
        folder = bundle / "work" / "tasks" / index
        for key, name in (("gradingSha256", "task.md"), ("bodySha256", "prompt.md"),
                          ("referenceSha256", "reference.json")):
            record[key] = sha256((folder / name).read_bytes()).hexdigest()
        copytree(folder, location / "revised-tasks" / "states" / "interference" / index, dirs_exist_ok=True)
        decisions.append(record)
    rendered = json.dumps(decisions, ensure_ascii=False, indent=2).replace(chr(0x2014), "、")
    (location / "interference-revisions.json").write_text(rendered + "\n")


if __name__ == "__main__":
    func = collect_interference_revisions if sys.argv[2:] == ["revisions"] else collect
    func(Path(__file__).resolve().parent, Path(sys.argv[1]))
