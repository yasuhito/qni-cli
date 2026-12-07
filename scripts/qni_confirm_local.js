const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { createHash } = require("node:crypto");
const { spawn, execFileSync } = require("node:child_process");
const { setTimeout: delay } = require("node:timers/promises");
const { writeNewJson } = require("./qni_durable_json");
const { hostBusy } = require("./qni_dev_run");
const { DEV_ROOT, V8_PLAN } = require("./qni_dev_cell");
const { assertDevDestination, verifyPins } = require("./qni_dev_preflight");
const { treeHash } = require("./qni_assistance_pilot");

const repo = path.resolve(__dirname, "..");
const anchor = "7a90879b57761aca6304427262a049c69d39f53f";
const v2 = "two-stage-check-required-v2";
const seed = "qni-luna-confirm-local-20261129-v1";
const highSeed = "qni-luna-high-effort-local-v1";
const evidenceHome = "/home/yasuhito/.local/share/qni-evidence";
const highRoot = path.join(evidenceHome, "luna-high-effort-local-v1");
const lowerRoot = path.join(evidenceHome, "luna-confirm-local-20261129-v1");
const infrastructure = new Set([
  "auth_error",
  "identity_error",
  "transport_error",
  "quota_error",
  "unexpected_recovery",
  "no_result",
]);
const sha = (data) => createHash("sha256").update(data).digest("hex");
const read = (file) => JSON.parse(fs.readFileSync(file, "utf8"));
const jsonLines = (file) =>
  fs.readFileSync(file, "utf8").trimEnd().split("\n").map(JSON.parse);
const slug = (s) => s.replaceAll("/", "__");
const variant = (arm) => (arm === "no-tools" ? "baseline" : v2);

function pairs(tasks, study = "lower") {
  assert(study === "lower" || study === "high");
  const efforts =
    study === "high" ? ["high", "xhigh", "max"] : ["off", "low", "medium"];
  const scheduleSeed = study === "high" ? highSeed : seed;
  const planned = [];
  for (const { id, group } of tasks) {
    if (study === "high" && group === "secondary") continue;
    for (const effort of efforts) {
      const first =
        parseInt(sha([scheduleSeed, id, effort].join("\n")).slice(0, 2), 16) %
        2;
      for (let rep = 0; rep < (study === "high" ? 2 : 4); rep++) {
        const arms = ["no-tools", "qni-assisted"];
        if ((first + rep) % 2) arms.reverse();
        planned.push({
          id,
          group,
          effort,
          rep,
          arms,
          key: sha([scheduleSeed, id, effort, rep].join("\n")),
        });
      }
    }
  }
  return planned.sort(
    (a, b) =>
      Number(a.group === "secondary") - Number(b.group === "secondary") ||
      a.key.localeCompare(b.key)
  );
}

function renderUser(template, oldBody, gates, newBody) {
  const gateStart = "## available_gates\n\n";
  const gateEnd = "\n\n## response_format";
  const bodyStart = "## neutral_task_body\n\n";
  const start = template.indexOf(gateStart) + gateStart.length;
  const end = template.indexOf(gateEnd, start);
  assert(start >= gateStart.length && end > start && gates.length);
  const body = template.indexOf(bodyStart, end) + bodyStart.length;
  assert(
    body >= bodyStart.length &&
      template.slice(body).startsWith(oldBody + "\n\n")
  );
  return (
    template.slice(0, start) +
    gates.map((g) => "- " + g).join("\n") +
    template.slice(end, body) +
    newBody.trim() +
    template.slice(body + oldBody.length)
  );
}

function cellPath(root, cell) {
  return path.join(
    root,
    "cells",
    variant(cell.arm),
    "rep" + cell.rep,
    "cells",
    `${cell.arm}-${cell.effort}-${slug(cell.id)}`
  );
}

function markerPath(root, cell, name) {
  return path.join(
    root,
    "dispatch",
    `${cell.arm}-${cell.effort}-${cell.rep}-${slug(cell.id)}`,
    name + ".json"
  );
}

function classify(root, cell) {
  const file = path.join(cellPath(root, cell), "result.json");
  if (!fs.existsSync(file)) return "no_result";
  const { failure, initialFailure } = read(file);
  return (
    [failure, initialFailure].find((kind) => infrastructure.has(kind)) ??
    "finished"
  );
}

function syncDirectory(directory) {
  const fd = fs.openSync(directory, "r");
  try {
    fs.fsyncSync(fd);
  } finally {
    fs.closeSync(fd);
  }
}

function progress(root, schedule) {
  const counts = {};
  let active = 0;
  for (const pair of schedule)
    for (const arm of pair.arms) {
      const cell = { ...pair, arm };
      const file = markerPath(root, cell, "finished");
      if (fs.existsSync(file)) {
        const { state } = read(file);
        counts[state] = (counts[state] ?? 0) + 1;
      } else if (fs.existsSync(markerPath(root, cell, "launched"))) {
        active++;
      }
    }
  const done = Object.values(counts).reduce((a, b) => a + b, 0);
  const first = path.join(root, "started.json");
  const started = fs.existsSync(first) ? Date.parse(read(first).at) : 0;
  const remaining = schedule.length * 2 - done;
  return {
    done,
    remaining,
    active,
    infrastructure: Object.fromEntries(
      Object.entries(counts).filter(([k]) => infrastructure.has(k))
    ),
    eta:
      started && done
        ? new Date(
            Date.now() + ((Date.now() - started) * remaining) / done
          ).toISOString()
        : null,
  };
}

async function runPairs({
  root,
  schedule,
  hostBusy,
  launch,
  recovered = () => "no_result",
  paused = () => false,
}) {
  let next = 0,
    stopped = false,
    infraStreak = 0;
  function observe(state) {
    infraStreak = infrastructure.has(state) ? infraStreak + 1 : 0;
    if (state !== "auth_error" && state !== "quota_error" && infraStreak < 3)
      return;
    const file = path.join(root, "paused.json");
    if (!fs.existsSync(file))
      writeNewJson(file, { state, at: new Date().toISOString() });
    stopped = true;
  }
  for (const pair of schedule)
    for (const arm of pair.arms) {
      const cell = { ...pair, arm };
      if (
        fs.existsSync(markerPath(root, cell, "launched")) &&
        !fs.existsSync(markerPath(root, cell, "finished"))
      ) {
        const state = recovered(cell);
        writeNewJson(markerPath(root, cell, "finished"), {
          state,
          recovered: true,
        });
        observe(state);
      }
    }
  async function worker() {
    while (!stopped && !paused() && next < schedule.length) {
      const pair = schedule[next++];
      for (const arm of pair.arms) {
        const cell = { ...pair, arm };
        const done = markerPath(root, cell, "finished");
        if (fs.existsSync(done)) continue;
        while (!stopped && !paused() && hostBusy()) await delay(30000);
        if (stopped || paused()) return;
        const claim = markerPath(root, cell, "launched");
        fs.mkdirSync(path.dirname(claim), { recursive: true, mode: 0o700 });
        syncDirectory(root);
        syncDirectory(path.join(root, "dispatch"));
        writeNewJson(claim, {
          at: new Date().toISOString(),
          id: cell.id,
          arm,
          effort: cell.effort,
          rep: cell.rep,
        });
        const state = await launch(cell);
        writeNewJson(done, { state, at: new Date().toISOString() });
        observe(state);
      }
    }
  }
  const safeWorker = () =>
    worker().catch((error) => {
      stopped = true;
      throw error;
    });
  const results = await Promise.allSettled([safeWorker(), safeWorker()]);
  const failure = results.find((r) => r.status === "rejected");
  if (failure) throw failure.reason;
}

function cellArgs(root, cell, probe = false) {
  return [
    "--signal=KILL",
    probe ? "1800s" : "330s",
    "/usr/bin/unshare",
    "--user",
    "--map-current-user",
    "--mount",
    "--pid",
    "--fork",
    "--mount-proc",
    "--kill-child=SIGKILL",
    "/usr/bin/bwrap",
    "--bind",
    "/",
    "/",
    "--dev-bind",
    "/dev",
    "/dev",
    "--ro-bind",
    repo,
    repo,
    "--bind",
    path.join(root, "cells"),
    DEV_ROOT,
    "--",
    process.execPath,
    path.join(__dirname, "qni_confirm_local_cell.js"),
    JSON.stringify(
      probe
        ? {
            probe: true,
            ...(root === highRoot ? { efforts: ["high", "xhigh", "max"] } : {}),
          }
        : {
            arm: cell.arm,
            effort: cell.effort,
            taskId: cell.id,
            rep: cell.rep,
            variant: variant(cell.arm),
          }
    ),
  ];
}

const closedEnv = () => ({
  PATH: path.dirname(process.execPath) + ":/usr/bin:/bin",
  HOME: "/home/yasuhito",
  LANG: "C.UTF-8",
});

function launchCell(root, cell) {
  return new Promise((resolve, reject) => {
    const child = spawn("/usr/bin/timeout", cellArgs(root, cell), {
      cwd: repo,
      env: closedEnv(),
      stdio: "ignore",
    });
    child.once("error", reject);
    child.once("close", () => {
      try {
        resolve(classify(root, cell));
      } catch (e) {
        reject(e);
      }
    });
  });
}

function verifyRelease(root) {
  const seal = read(path.join(root, "seal.json"));
  assert.equal(path.join(root, "release"), repo);
  assert.equal(treeHash(repo), seal.tree, "frozen release drift");
  const plan = read(path.join(repo, "confirm-plan", "plan.json"));
  verifyPins(plan);
  if (root === highRoot)
    assert.equal(sha(fs.readFileSync(process.execPath)), seal.node);
  assert.equal(
    sha(fs.readFileSync(path.join(repo, "confirm-plan", "schedule.json"))),
    seal.schedule
  );
  return read(path.join(repo, "confirm-plan", "schedule.json"));
}

function canonicalLine(value) {
  return JSON.stringify(value, Object.keys(value).sort()) + "\n";
}

function preparePlan(manifest, release) {
  const source = read(path.join(V8_PLAN, "plan.json"));
  const baseDirectory = path.join(repo, "benchmarks", "quantum-katas");
  const old = source.tasks[0];
  const oldBody = fs
    .readFileSync(path.join(baseDirectory, old.taskId + ".md"), "utf8")
    .replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, "")
    .trim();
  const template = fs.readFileSync(
    path.join(V8_PLAN, old.armUserFiles["no-tools"]),
    "utf8"
  );
  const { loadBenchmarkTask } = require(
    path.join(release, "dist/evaluation_runner/benchmark_task.js")
  );
  const planDir = path.join(release, "confirm-plan");
  fs.mkdirSync(planDir);
  for (const [name, pin] of [
    ["system.txt", source.systemSha256],
    [source.toolFile, source.toolSha256],
  ]) {
    const bytes = fs.readFileSync(path.join(V8_PLAN, name));
    assert.equal(sha(bytes), pin);
    fs.writeFileSync(path.join(planDir, name), bytes);
  }
  for (const row of source.tasks) {
    const body = fs
      .readFileSync(path.join(baseDirectory, row.taskId + ".md"), "utf8")
      .replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, "");
    assert.equal(
      sha(renderUser(template, oldBody, row.availableGates, body)),
      row.userSha256ByArm["no-tools"],
      row.taskId
    );
  }
  const rows = jsonLines(path.join(manifest, "files-and-paths.jsonl"));
  const auxiliary = jsonLines(path.join(manifest, "supporting-inputs.jsonl"));
  const selectionBytes = fs.readFileSync(
    path.resolve(manifest, "../../secondary/selection.json")
  );
  assert.equal(
    sha(selectionBytes),
    auxiliary.find((f) => f.file === "secondary/selection.json").sha256
  );
  const metadata = {};
  assert.equal(rows.length, 552);
  assert.equal(new Set(rows.map((r) => r.id)).size, 552);
  const tasks = rows.map((row) => {
    assert.match(row.id, /^[a-z0-9-]+(?:\/[a-z0-9-]+)+$/);
    const expected =
      row.group === "public" ? ["grading", "prompt"] : ["task.md", "prompt.md"];
    const files = new Map(
      row.files.map((f) => {
        const bytes = fs.readFileSync(row.paths[f.file]);
        assert.equal(bytes.length, f.bytes);
        assert.equal(sha(bytes), f.sha256, row.id + "/" + f.file);
        return [f.file, bytes];
      })
    );
    assert.equal(
      sha(row.files.map(canonicalLine).join("")),
      row.task_sha256,
      row.id
    );
    const [grade, body] = expected.map((f) => files.get(f));
    const taskFile = path.join(
      release,
      "benchmarks",
      "quantum-katas",
      row.id + ".md"
    );
    fs.mkdirSync(path.dirname(taskFile), { recursive: true });
    fs.writeFileSync(taskFile, grade, { flag: "wx" });
    const task = loadBenchmarkTask(taskFile);
    assert.equal(task.id, row.id);
    const publicSource = files.has("provenance")
      ? JSON.parse(files.get("provenance"))
      : null;
    metadata[row.id] = {
      category: publicSource?.category ?? row.id.split("/")[1],
      source: row.id.split("/")[1],
    };
    const user = renderUser(
      template,
      oldBody,
      task.availableGates,
      body.toString("utf8")
    );
    const file = `prompts/${row.id}/no-tools.txt`;
    fs.mkdirSync(path.dirname(path.join(planDir, file)), { recursive: true });
    fs.writeFileSync(path.join(planDir, file), user);
    return {
      taskId: row.id,
      availableGates: task.availableGates,
      systemFile: "system.txt",
      taskFileSha256: sha(grade),
      armUserFiles: { "no-tools": file },
      userSha256ByArm: { "no-tools": sha(user) },
    };
  });
  const digests = read(path.join(manifest, "digests.json"));
  for (const [name, selection] of [
    ["all", rows],
    ["primary", rows.filter((r) => r.group !== "secondary")],
    ["secondary", rows.filter((r) => r.group === "secondary")],
  ]) {
    const generated = selection
      .map((r) => canonicalLine({ id: r.id, task_sha256: r.task_sha256 }))
      .join("");
    assert.equal(selection.length, digests[name].tasks);
    assert.equal(sha(generated), digests[name].sha256);
    assert.equal(
      sha(fs.readFileSync(path.join(manifest, name + ".jsonl"))),
      digests[name].sha256
    );
  }
  const schedule = pairs(rows);
  assert.equal(schedule.filter((r) => r.group !== "secondary").length, 4320);
  assert.equal(schedule.filter((r) => r.group === "secondary").length, 2304);
  writeNewJson(path.join(planDir, "schedule.json"), schedule);
  writeNewJson(path.join(planDir, "analysis-metadata.json"), {
    metadata,
    selection: JSON.parse(selectionBytes),
  });
  writeNewJson(path.join(planDir, "plan.json"), {
    environmentPins: source.environmentPins,
    caps: source.caps,
    systemSha256: source.systemSha256,
    tasks,
    cells: ["no-tools", "qni-assisted"].map((arm) =>
      source.cells.find((c) => c.arm === arm && c.effort === "low")
    ),
  });
}

function prepare(root, manifest, dist, checkV1, checkV2, analysisRuntime) {
  fs.mkdirSync(root, { mode: 0o700 });
  fs.mkdirSync(path.join(root, "cells"), { mode: 0o700 });
  const release = path.join(root, "release");
  fs.mkdirSync(release, { mode: 0o700 });
  const tar = path.join(root, "source.tar");
  execFileSync(
    "git",
    ["archive", "-o", tar, anchor, "scripts", "libexec", "package.json"],
    { cwd: repo }
  );
  execFileSync("tar", ["-xf", tar, "-C", release]);
  fs.unlinkSync(tar);
  for (const name of [
    "qni_confirm_local.js",
    "qni_confirm_local_cell.js",
    "qni_confirm_local_probe.js",
    "qni_confirm_local_analyze.py",
    "qni_confirm_local_monitor.js",
  ])
    fs.copyFileSync(
      path.join(__dirname, name),
      path.join(release, "scripts", name)
    );
  for (const [src, dest] of [
    [dist, "dist"],
    [checkV1, "dist-check"],
    [checkV2, "dist-check-v2"],
    [path.join(repo, "node_modules"), "node_modules"],
    [path.join(repo, ".python-symbolic"), ".python-symbolic"],
    [analysisRuntime, "analysis-runtime"],
  ])
    execFileSync("cp", [
      "-a",
      "--reflink=auto",
      "--",
      src,
      path.join(release, dest),
    ]);
  preparePlan(manifest, release);
  sealRelease(root, release);
}

function prepareHigh(root) {
  assert.equal(root, highRoot);
  const original = path.join(lowerRoot, "release");
  const previousSeal = read(path.join(lowerRoot, "seal.json"));
  const schedulePath = path.join(original, "confirm-plan/schedule.json");
  assert.equal(sha(fs.readFileSync(schedulePath)), previousSeal.schedule);
  const oldSchedule = read(schedulePath);
  const tasks = [
    ...new Map(
      oldSchedule.map(({ id, group }) => [id, { id, group }])
    ).values(),
  ];
  const schedule = pairs(tasks, "high");
  assert.equal(schedule.length, 2160);
  fs.mkdirSync(root, { mode: 0o700 });
  fs.mkdirSync(path.join(root, "cells"), { mode: 0o700 });
  const release = path.join(root, "release");
  execFileSync("cp", ["-a", "--reflink=auto", "--", original, release]);
  const lateCache = path.join(
    release,
    "analysis-runtime/lib/python3.13/site-packages/pandas/core/reshape/__pycache__/reshape.cpython-313.pyc"
  );
  if (treeHash(release) !== previousSeal.tree) {
    // A read-only inspection of the previous results generated this Python cache after the freeze.
    fs.unlinkSync(lateCache);
    assert.equal(
      treeHash(release),
      previousSeal.tree,
      "previous release drift"
    );
  }
  for (const name of [
    "qni_confirm_local.js",
    "qni_confirm_local_cell.js",
    "qni_confirm_local_probe.js",
    "qni_confirm_high_notify.js",
    "qni_confirm_high_analyze.py",
    "qni_confirm_high_plot.py",
  ])
    fs.copyFileSync(
      path.join(__dirname, name),
      path.join(release, "scripts", name)
    );
  fs.writeFileSync(
    path.join(release, "confirm-plan/schedule.json"),
    JSON.stringify(schedule) + "\n"
  );
  sealRelease(root, release, true);
}

function sealRelease(root, release, high = false) {
  const seal = {
    tree: treeHash(release),
    scripts: treeHash(path.join(release, "scripts")),
    dist: treeHash(path.join(release, "dist")),
    check: treeHash(path.join(release, "dist-check")),
    checkV2: treeHash(path.join(release, "dist-check-v2")),
    schedule: sha(
      fs.readFileSync(path.join(release, "confirm-plan", "schedule.json"))
    ),
    plan: sha(fs.readFileSync(path.join(release, "confirm-plan", "plan.json"))),
    runner: sha(fs.readFileSync(__filename)),
    driver: sha(
      fs.readFileSync(path.join(release, "scripts", "qni_dev_cell.js"))
    ),
    analysisRuntime: treeHash(path.join(release, "analysis-runtime")),
    analysisPython: sha(
      fs.readFileSync(path.join(release, "analysis-runtime/bin/python"))
    ),
    ...(high
      ? {
          node: sha(fs.readFileSync(process.execPath)),
          analyzer: sha(
            fs.readFileSync(
              path.join(release, "scripts/qni_confirm_high_analyze.py")
            )
          ),
          grader: treeHash(path.join(release, "dist/evaluation_runner")),
          tasks: treeHash(path.join(release, "benchmarks/quantum-katas")),
        }
      : {}),
  };
  writeNewJson(path.join(root, "seal.json"), seal);
  console.log(JSON.stringify(seal));
}

async function main([command, directory, ...rest]) {
  const root = assertDevDestination(directory);
  assert(root !== DEV_ROOT && !root.startsWith(DEV_ROOT + path.sep));
  assert(
    root === highRoot ||
      root.startsWith(
        "/home/yasuhito/.local/share/qni-evidence/luna-confirm-local-"
      ),
    "dedicated evidence root required"
  );
  process.umask(0o077);
  if (command === "prepare-high") return prepareHigh(root, ...rest);
  if (command === "prepare") {
    assert.notEqual(root, highRoot);
    return prepare(root, ...rest);
  }
  if (command === "monitor") {
    const schedulePath = path.join(repo, "confirm-plan/schedule.json");
    const registration = read(path.join(root, "registration.json"));
    const seal = fs.readFileSync(path.join(root, "seal.json"));
    assert.equal(sha(seal), registration.sealSha256);
    assert.equal(sha(fs.readFileSync(schedulePath)), JSON.parse(seal).schedule);
    if (root === highRoot) {
      assert.equal(path.join(root, "release"), repo);
      return require("./qni_confirm_high_notify").monitor(
        root,
        registration,
        () => progress(root, read(schedulePath)),
        (args) =>
          execFileSync(
            registration.orca,
            ["orchestration", ...args, "--from", registration.worker],
            {
              encoding: "utf8",
              timeout: 30000,
            }
          )
      );
    }
    return require("./qni_confirm_local_monitor").monitor(
      root,
      registration,
      progress(root, read(schedulePath)),
      () => verifyRelease(root)
    );
  }
  const schedule = verifyRelease(root);
  if (command === "validate") {
    execFileSync("/usr/bin/timeout", cellArgs(root, null, true), {
      cwd: repo,
      env: closedEnv(),
      stdio: "inherit",
    });
    return;
  }
  if (command === "validate-grading") {
    return require("./qni_confirm_local_probe").gradeReferences(rest[0]);
  }
  if (command === "status")
    return console.log(JSON.stringify(progress(root, schedule)));
  const registration = read(path.join(root, "registration.json"));
  assert.equal(
    sha(fs.readFileSync(path.join(root, "seal.json"))),
    registration.sealSha256
  );
  assert.match(registration.commit, /^[a-f0-9]{40}$/);
  if (root === highRoot) {
    assert.equal(registration.study, "luna-high-effort-local-v1");
    if (command === "plot-data") {
      const python = path.join(repo, "analysis-runtime/bin/python");
      assert.equal(
        sha(fs.readFileSync(python)),
        read(path.join(root, "seal.json")).analysisPython
      );
      return execFileSync(
        python,
        [path.join(__dirname, "qni_confirm_high_analyze.py"), root, lowerRoot],
        {
          env: {
            ...closedEnv(),
            PYTHONDONTWRITEBYTECODE: "1",
            OPENBLAS_NUM_THREADS: "1",
            OMP_NUM_THREADS: "1",
          },
          stdio: "inherit",
        }
      );
    }
  }
  assert.equal(command, "run");
  const started = path.join(root, "started.json");
  if (!fs.existsSync(started))
    writeNewJson(started, { at: new Date().toISOString() });
  const paused = () => fs.existsSync(path.join(root, "paused.json"));
  await runPairs({
    root,
    schedule,
    hostBusy,
    paused,
    launch: (cell) => launchCell(root, cell),
    recovered: (cell) => classify(root, cell),
  });
  const status = progress(root, schedule);
  console.log(JSON.stringify(status));
  if (!status.remaining) {
    const file = path.join(root, "completed.json");
    if (!fs.existsSync(file))
      writeNewJson(file, { ...status, at: new Date().toISOString() });
  }
}

if (require.main === module)
  main(process.argv.slice(2)).catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });

module.exports = { pairs, renderUser, runPairs };
