#!/usr/bin/env python3
"""Align the authored task's submission paragraph to the pinned angle parser."""
import json
from pathlib import Path
import re
from shutil import copytree
import sys


def revise(source, target, notation):
    copytree(source, target)
    for folder in target.iterdir():
        if not re.fullmatch(r"0[1-4]", folder.name):
            continue
        prompt = folder / "prompt.md"
        task = folder / "task.md"
        raw = prompt.read_text().strip()
        frontmatter = re.fullmatch(r"(---\n[\s\S]*?\n---\n)\s*([\s\S]*)", task.read_text())
        assert frontmatter and frontmatter[2].strip() == raw, folder
        paragraphs = raw.split("\n\n")
        angles = [index for index, p in enumerate(paragraphs) if "ラジアン" in p and "1000000" in p]
        assert len(angles) == 1, folder
        paragraphs[angles[0]] = notation
        body = "\n\n".join(paragraphs) + "\n"
        prompt.write_text(body)
        task.write_text(frontmatter[1] + "\n" + body)
        if "harder-pilot6/block-unitary/one-stage/A05-01" in frontmatter[1]:
            checks = folder / "checks.json"
            probes = json.loads(checks.read_text())
            probes.append({"input": "1|000100>",
                           "target": "0.3333333333333333|000100>-0.9428090415820634i|001000>",
                           "phase": "exact"})
            checks.write_text(json.dumps(probes, indent=2) + "\n")


if __name__ == "__main__":
    src, dst = map(Path, sys.argv[1:])
    revise(src, dst, Path(__file__).with_name("angle-notation.md").read_text().strip())
