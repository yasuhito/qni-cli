#!/usr/bin/env python3
"""Collect separately audited task packages and record their exact digests."""
from hashlib import sha256
import json
from pathlib import Path
from shutil import copytree
import sys

HERE = Path(__file__).resolve().parent


def reviews(bundle):
    assert (bundle / "done").is_file(), bundle.name
    record = bundle / "work/decisions.json"
    rows = json.loads(record.read_text()) if record.is_file() else []
    by_id = {row["id"]: row for row in rows}
    assert len(by_id) == len(rows), bundle.name
    graded = {json.loads(line)["id"]
              for line in (bundle / "coordinator-grading.jsonl").read_text().splitlines()}
    return by_id, graded


def decision(task_id, author, audit, by_id, graded):
    row = dict(by_id.get(task_id, {
        "id": task_id, "verdict": "reject", "reason": "監査判定なし。",
        "grader": "監査判定なし。",
    }), author=author, audit=audit.name)
    assert row["verdict"] in {"accept", "reject"}, task_id
    if row["verdict"] == "accept" and task_id not in graded:
        row["verdict"] = "reject"
        row["reason"] += " 固定採点器の再実行で検証を完了できなかった。"
    return row


def main(root):
    bundles = root / "isolated/bundles"
    repair_file = root / "repairs.json"
    repairs = json.loads(repair_file.read_text()) if repair_file.exists() else {}
    decisions = []
    for line in (HERE / "assignments.tsv").read_text().splitlines():
        author, stratum, count, _ = line.split("\t")
        audit = bundles / f"A{int(author[1:]) + 8:02}"
        outcomes = reviews(audit)
        for i in range(1, int(count) + 1):
            suffix = f"{i:02}"
            relative = f"{stratum}/{author}/{suffix}"
            task_id = f"harder-pilot4/{relative}"
            row = decision(task_id, author, audit, *outcomes)
            folder = audit / "work/tasks" / suffix
            if repair := repairs.get(task_id):
                assert row["verdict"] == "reject", task_id
                prev = row
                followup = bundles / repair["audit"]
                row = decision(task_id, repair["author"], followup, *reviews(followup))
                row["originalReview"] = prev
                folder = followup / "work/tasks" / suffix
            inputs = {key: folder / name for key, name in [
                ("gradingSha256", "task.md"), ("bodySha256", "prompt.md"),
                ("referenceSha256", "reference.json"),
            ]}
            if all(p.is_file() for p in inputs.values()):
                row.update({key: sha256(path.read_bytes()).hexdigest() for key, path in inputs.items()})
                copytree(folder, HERE / "tasks" / relative, dirs_exist_ok=True)
            else:
                assert row["verdict"] == "reject", task_id
            decisions.append(row)
    (HERE / "decisions.json").write_text(
        json.dumps(decisions, ensure_ascii=False, indent=2).replace(chr(0x2014), "、") + "\n"
    )


if __name__ == "__main__":
    main(Path(sys.argv[1]))
