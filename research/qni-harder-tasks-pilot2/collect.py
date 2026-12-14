#!/usr/bin/env python3
"""Collect audited tasks and pin the exact inputs to the evaluation."""
from hashlib import sha256
import json
from pathlib import Path
from shutil import copytree
import sys


def main(evidence):
    destination = Path(__file__).resolve().parent
    bundles = evidence / "isolated" / "bundles"
    decisions = []
    for line in (destination / "assignments.tsv").read_text().splitlines():
        author, stratum, n, _ = line.split("\t")
        audit = bundles / f"A{int(author[1:])+6:02}"
        assert (audit / "done").is_file()
        record = audit / "work/decisions.json"
        reviews = json.loads(record.read_text()) if record.is_file() else []
        by_id = {r["id"]: r for r in reviews}
        assert len(by_id) == len(reviews)
        graded = {
            json.loads(line)["id"]
            for line in (audit / "coordinator-grading.jsonl").read_text().splitlines()
        }
        for index in range(1, int(n) + 1):
            suffix = f"{index:02}"
            task_id = f"harder-pilot2/{stratum}/{suffix}"
            review = dict(by_id.get(task_id, {
                "id": task_id, "verdict": "reject", "reason": "監査判定なし。", "grader": "監査判定なし。",
            }), author=author, audit=audit.name)
            assert review["verdict"] in {"accept", "reject"}
            if review["verdict"] == "accept" and task_id not in graded:
                review["verdict"] = "reject"
                review["reason"] += " 実採点の再実行で模範解答と誤答を確認できなかった。"
            folder = audit / "work/tasks" / suffix
            inputs = {key: folder / name for key, name in [
                ("gradingSha256", "task.md"), ("bodySha256", "prompt.md"),
                ("referenceSha256", "reference.json"),
            ]}
            if all(f.is_file() for f in inputs.values()):
                review.update({key: sha256(f.read_bytes()).hexdigest() for key, f in inputs.items()})
                copytree(folder, destination / "tasks" / stratum / suffix, dirs_exist_ok=True)
            decisions.append(review)
    (destination / "decisions.json").write_text(
        json.dumps(decisions, ensure_ascii=False, indent=2).replace(chr(0x2014), "、") + "\n"
    )


if __name__ == "__main__":
    main(Path(sys.argv[1]))
