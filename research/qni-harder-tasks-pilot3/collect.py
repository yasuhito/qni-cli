#!/usr/bin/env python3
"""Collect audited tasks and pin the exact inputs to the evaluation."""
from hashlib import sha256
import json
from pathlib import Path
from shutil import copytree
import sys


def audit_records(bundle):
    assert (bundle / "done").is_file()
    record = bundle / "work/decisions.json"
    reviews = json.loads(record.read_text()) if record.is_file() else []
    by_id = {review["id"]: review for review in reviews}
    assert len(by_id) == len(reviews)
    graded = {
        json.loads(line)["id"]
        for line in (bundle / "coordinator-grading.jsonl").read_text().splitlines()
    }
    return by_id, graded


def decision(task_id, author, audit, by_id, graded):
    review = dict(by_id.get(task_id, {
        "id": task_id, "verdict": "reject", "reason": "監査判定なし。", "grader": "監査判定なし。",
    }), author=author, audit=audit.name)
    assert review["verdict"] in {"accept", "reject"}
    if review["verdict"] == "accept" and task_id not in graded:
        review["verdict"] = "reject"
        review["reason"] += " 実採点の再実行で模範解答と誤答を確認できなかった。"
    return review


def main(evidence):
    destination = Path(__file__).resolve().parent
    bundles = evidence / "isolated" / "bundles"
    repairs = {
        **{("A05", index): ("A13", "A14") for index in range(1, 8)},
        ("A06", 7): ("A15", "A16"),
    }
    repaired = {name: audit_records(bundles / name) for name in ("A14", "A16")}
    decisions = []
    for line in (destination / "assignments.tsv").read_text().splitlines():
        author, stratum, n, _ = line.split("\t")
        audit = bundles / f"A{int(author[1:])+6:02}"
        by_id, graded = audit_records(audit)
        for index in range(1, int(n) + 1):
            suffix = f"{index:02}"
            task_id = f"harder-pilot3/{stratum}/{suffix}"
            review = decision(task_id, author, audit, by_id, graded)
            folder = audit / "work/tasks" / suffix
            if (repair := repairs.get((author, index))) is not None:
                assert review["verdict"] == "reject", task_id
                repair_author, repair_audit = repair
                followup = bundles / repair_audit
                original = review
                review = decision(task_id, repair_author, followup, *repaired[repair_audit])
                review["originalReview"] = original
                folder = followup / "work/tasks" / suffix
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
