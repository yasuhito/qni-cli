#!/usr/bin/env python3
"""Collect packages accepted by the independent audit and both pinned checks."""
from hashlib import sha256
import json
from pathlib import Path
import re
import sys

HERE = Path(__file__).resolve().parent
FILES = {"task.md": "gradingSha256", "prompt.md": "bodySha256",
         "reference.json": "referenceSha256", "checks.json": "checksSha256",
         "derivation.md": None}


def read(path):
    return json.loads(path.read_text(encoding="utf-8"))


def collect(root):
    bundles = root / "isolated/bundles"
    overrides_file = root / "repair-bundles.json"
    overrides = read(overrides_file) if overrides_file.exists() else {}
    rows = []
    for line in (HERE / "assignments.tsv").read_text().splitlines():
        author, stratum, count, _ = line.split("\t")
        default_audit = f"A{int(author[1:]) + 20:02}"
        audit = overrides.get(author, {}).get("audit", default_audit)
        verification_id = overrides.get(author, {}).get("verification", author)
        bundle = bundles / audit
        assert (bundle / "done").is_file(), f"{audit} is still running"
        source = bundle / "work/decisions.json"
        audited = read(source) if source.exists() else []
        by_id = {row["id"]: row for row in audited}
        assert len(by_id) == len(audited), audit
        for number in range(1, int(count) + 1):
            suffix = f"{number:02}"
            allowed_ids = [f"harder-pilot6/{stratum}/{author}{sep}{suffix}" for sep in ("/", "-")]
            check_file = root / "verification" / verification_id / (suffix + ".json")
            proof = read(check_file) if check_file.is_file() and check_file.stat().st_size else None
            task_id = proof["id"] if proof else next(
                (candidate for candidate in allowed_ids if candidate in by_id), allowed_ids[0],
            )
            assert task_id in allowed_ids, task_id
            relative = task_id.removeprefix("harder-pilot6/")
            review = by_id.get(task_id)
            accepted = bool(review and review["verdict"] == "accept" and proof)
            row = {"id": task_id, "author": author, "audit": audit,
                   "verdict": "accept" if accepted else "reject",
                   "reason": review["reason"] if review else "個別の監査判定を回収できなかった。"}
            if not proof:
                row["reason"] += " 固定採点器と v2 の両方を使う事前確認を通過しなかった。"
            if proof:
                assert proof["id"] == task_id
                row.update(proof)
            first_review = bundles / default_audit / "work/decisions.json"
            if audit != default_audit and first_review.is_file():
                previous = next((item for item in read(first_review) if item["id"] == task_id), None)
                if previous:
                    row["initialReview"] = previous
            rows.append(row)
            if not accepted:
                continue
            folder = bundle / "work/tasks" / suffix
            dest = HERE / "tasks" / relative
            dest.mkdir(parents=True, exist_ok=True)
            for name, digest in FILES.items():
                file = folder / name
                assert file.is_file() and not file.is_symlink(), name
                data = file.read_bytes()
                if digest:
                    assert sha256(data).hexdigest() == proof[digest], task_id
                assert "\u2014" not in data.decode("utf-8"), task_id
                (dest / name).write_bytes(data)
            wrong = dest / "wrong"
            wrong.mkdir(exist_ok=True)
            for item in proof["rejected"]:
                name = item["name"]
                assert re.fullmatch(r"[A-Za-z0-9_-]+\.json", name), name
                file = folder / "wrong" / name
                assert file.is_file() and not file.is_symlink(), name
                data = file.read_bytes()
                if "sha256" in item:
                    assert sha256(data).hexdigest() == item["sha256"], task_id
                (wrong / name).write_bytes(data)
    (HERE / "decisions.json").write_text(
        json.dumps(rows, ensure_ascii=False, indent=2).replace("\u2014", "、") + "\n",
        encoding="utf-8",
    )


if __name__ == "__main__":
    collect(Path(sys.argv[1]))
