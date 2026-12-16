#!/usr/bin/env python3
"""Run the preserved bounded drivers without writing to the source studies."""

import argparse
from concurrent.futures import ThreadPoolExecutor
from hashlib import sha256
import json
import os
from pathlib import Path
import random
import re
import shutil
import subprocess
import time

PARENT = Path.home() / ".local/share/qni-evidence/dev-record-limit-v1"
SOURCES = {
    "pilot3": "harder-sol-ceiling-20261215-v1",
    "pilot4": "harder-pilot4-20261215-v1",
    "pilot5": "harder-pilot5-20261215-v1",
    "pilot6": "harder-pilot6-20261216-v1",
}
ARMS = {"no-tools": "baseline", "qni-assisted": "two-stage-check-required-v2"}
EFFORTS = ("low", "medium", "high")
RETRY = {"transport_error", "no_result"}
WALL, REQUESTS, TOOLS = 2400, 192, 256


def read(file):
    return json.loads(file.read_text())


def write(file, value):
    file.parent.mkdir(parents=True, exist_ok=True)
    tmp = file.with_name(file.name + ".tmp")
    tmp.write_text(json.dumps(value, ensure_ascii=False) + "\n")
    tmp.replace(file)


def path_for(root, pilot, effort, task, arm):
    key = f"{arm}-{effort}-{task.replace('/', '__')}"
    return root / "data" / pilot / ARMS[arm] / "rep0/cells" / key


def prepare(root):
    root.mkdir(mode=0o700, exist_ok=False)
    source_snapshot = {}
    for pilot, source_name in SOURCES.items():
        source = PARENT / source_name
        target = root / "snapshots" / pilot
        target.mkdir(parents=True)
        for leaf in ("runtime", "plan"):
            subprocess.run(["cp", "--archive", "--reflink=auto", source / leaf, target / leaf], check=True)
        plan = read(target / "plan/plan.json")
        assert len(plan["tasks"]) == (42 if pilot == "pilot3" else 40)
        assert {cell["model"] for cell in plan["cells"]} == {"gpt-6.2-sol"}
        hashes = {}
        for leaf in ("plan", "runtime/scripts"):
            for file in sorted((source / leaf).rglob("*")):
                if not file.is_file() or file.suffix not in (".js", ".cjs", ".json", ".txt"):
                    continue
                rel = file.relative_to(source)
                digest = sha256(file.read_bytes()).hexdigest()
                assert sha256((target / rel).read_bytes()).hexdigest() == digest, rel
                hashes[str(rel)] = digest
        source_snapshot[pilot] = {"source": source_name, "sha256": hashes}
    write(root / "snapshots.json", source_snapshot)


def jobs(root, efforts):
    queue = []
    for pilot in SOURCES:
        plan = read(root / "snapshots" / pilot / "plan/plan.json")
        tasks = sorted(row["taskId"] for row in plan["tasks"])
        for effort in efforts:
            for task in tasks:
                queue.extend((pilot, effort, task, arm) for arm in ARMS)
    random.Random("qni-sol-effort-sweep-v1").shuffle(queue)
    return queue


def attempts(root, pilot, effort, task, arm):
    key = f"{arm}-{effort}-{task.replace('/', '__')}"
    return sorted((root / "launches" / pilot / key).glob("*.json"))


def run_cell(root, job, retry):
    pilot, effort, task, arm = job
    cell = path_for(root, *job)
    last = attempts(root, *job)
    if last and (not retry or read(last[-1])["failure"] not in RETRY):
        return False
    if retry and not last:
        return False
    if cell.exists():
        archived = root / "retired" / pilot / ARMS[arm] / (cell.name + "-" + str(time.time_ns()))
        archived.parent.mkdir(parents=True, exist_ok=True)
        cell.rename(archived)
    base = root / "snapshots" / pilot
    runtime = base / "runtime"
    node = read(base / "plan/plan.json")["environmentPins"]["nodeBinary"]
    options = dict(taskId=task, effort=effort, arm=arm, rep=0, variant=ARMS[arm],
                   outRoot=str(root / "data" / pilot), planDir=str(base / "plan"),
                   limits=dict(wallMs=WALL * 1000, modelRequests=REQUESTS, toolAttempts=TOOLS),
                   observeTransport=True, sharedPromptWorkspace=True)
    command = [
        "/usr/bin/timeout", "--signal=KILL", str(WALL + 30),
        "/usr/bin/unshare", "--user", "--map-current-user", "--mount",
        "--pid", "--fork", "--mount-proc", "--kill-child=SIGKILL", node,
        str(runtime / "scripts/qni_dev_cell_bounded.js"), json.dumps(options),
    ]
    started = time.time_ns()
    process = subprocess.run(command, cwd=runtime, stdout=subprocess.DEVNULL,
                             stderr=subprocess.DEVNULL, check=False,
                             env={"HOME": str(Path.home()), "LANG": "C.UTF-8",
                                  "PATH": str(Path(node).parent) + ":/usr/bin:/bin"})
    result = cell / "result.json"
    row = read(result) if result.is_file() else {}
    elapsed = (time.time_ns() - started) / 1e9
    failure = (row.get("initialFailure") or row.get("failure")) if row else "no_result"
    if not row and elapsed >= WALL + 29:
        failure = "outer_timeout"
    launch = dict(pilot=pilot, effort=effort, task=task, arm=arm, started=started,
                  elapsed=elapsed, code=process.returncode,
                  failure=failure, kind=row.get("kind"), saved=bool(row))
    key = f"{arm}-{effort}-{task.replace('/', '__')}"
    write(root / "launches" / pilot / key / f"{started}.json", launch)
    print(json.dumps(launch), flush=True)
    return True


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("command", choices=("prepare", "run", "retry"))
    parser.add_argument("root", type=Path)
    parser.add_argument("efforts", nargs="*", metavar="effort")
    parser.add_argument("--parallel", type=int, default=8)
    args = parser.parse_args()
    root = args.root.resolve()
    assert root.parent == PARENT and re.fullmatch(r"sol-effort-sweep-\d{8}-v1", root.name)
    os.umask(0o077)
    if args.command == "prepare":
        prepare(root)
        return
    assert args.efforts and set(args.efforts) <= set(EFFORTS) and args.parallel >= 1
    queue = jobs(root, args.efforts)
    lock = root / "running"
    with lock.open("x") as flag:
        flag.write(str(os.getpid()))
    try:
        with ThreadPoolExecutor(max_workers=args.parallel) as pool:
            list(pool.map(lambda job: run_cell(root, job, args.command == "retry"), queue))
    finally:
        lock.unlink()


if __name__ == "__main__":
    main()
