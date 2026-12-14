const assert = require("node:assert/strict");
const { execFile } = require("node:child_process");
const { createHash } = require("node:crypto");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const repo = path.resolve(__dirname, "../..");
const { assertDevDestination, verifyPins } = require(
  path.join(repo, "scripts/qni_dev_preflight")
);
const { treeHash } = require(path.join(repo, "scripts/qni_assistance_pilot"));
const { writeNewJson } = require(path.join(repo, "scripts/qni_durable_json"));
const sha = (value) => createHash("sha256").update(value).digest("hex");
const read = (file) => JSON.parse(fs.readFileSync(file, "utf8"));
const evidenceParent = path.join(
  os.homedir(),
  ".local/share/qni-evidence/dev-record-limit-v1"
);
const [command, destination, count = "32"] = process.argv.slice(2);
assert(destination);
const root = assertDevDestination(destination);
assert.equal(path.dirname(root), evidenceParent);
assert.match(path.basename(root), /^harder-nolimit-[a-z0-9-]+$/);
const previous = path.join(evidenceParent, "harder-timelimit-20261214-v1");
const runtime = path.join(root, "runtime");
const planDir = path.join(root, "plan");
const evidence = path.join(root, "data/s1800");
const runner = "scripts/qni_dev_cell_bounded.js";
const wallSeconds = 1800;
const outerSeconds = wallSeconds + 30;
const seed = "qni-harder-nolimit-v1";
const variantFor = (arm) =>
  arm === "qni-assisted" ? "two-stage-check-required-v2" : "baseline";

function copyVerified(source, target, digest) {
  const bytes = fs.readFileSync(source);
  assert.equal(sha(bytes), digest);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, bytes, { flag: "wx" });
}

function prepare() {
  const plans = [previous, previous + "-revisions"].map((dir) => ({
    dir,
    plan: read(path.join(dir, "plan/plan.json")),
  }));
  const base = plans[0].plan;
  verifyPins(base, { dist: path.join(runtime, "dist") });
  assert.equal(
    treeHash(path.join(runtime, "dist-check-v2")),
    "a5e4a78b06ee49c643aa1d51ace451d08f9caaff7095ca387283e8e397f720d5"
  );
  assert.equal(
    sha(fs.readFileSync(path.join(runtime, runner))),
    sha(fs.readFileSync(path.join(repo, runner)))
  );
  fs.mkdirSync(planDir);
  copyVerified(
    path.join(previous, "plan/system.txt"),
    path.join(planDir, "system.txt"),
    base.systemSha256
  );
  const tool = "qni-tool.json";
  const toolHash = sha(fs.readFileSync(path.join(previous, "plan", tool)));
  assert.equal(
    toolHash,
    sha(fs.readFileSync(path.join(previous + "-revisions", "plan", tool)))
  );
  copyVerified(
    path.join(previous, "plan", tool),
    path.join(planDir, tool),
    toolHash
  );
  const tasks = plans.flatMap(({ dir, plan }) => {
    for (const key of ["environmentPins", "caps", "systemSha256", "cells"]) {
      assert.deepEqual(plan[key], base[key]);
    }
    return plan.tasks.map((task) => {
      assert.match(task.taskId, /^timelimit-pilot\/[a-z]+\/[a-z-]+\/0[1-8]$/);
      const grade = "benchmarks/quantum-katas/" + task.taskId + ".md";
      const prompt = task.armUserFiles["no-tools"];
      copyVerified(
        path.join(dir, "runtime", grade),
        path.join(runtime, grade),
        task.taskFileSha256
      );
      copyVerified(
        path.join(dir, "plan", prompt),
        path.join(planDir, prompt),
        task.userSha256ByArm["no-tools"]
      );
      return task;
    });
  });
  assert.equal(tasks.length, 30);
  assert.equal(new Set(tasks.map(({ taskId }) => taskId)).size, 30);
  const order = (rows) => rows.sort((a, b) => a.key.localeCompare(b.key));
  const schedule = order(
    tasks.flatMap(({ taskId }) =>
      ["high", "max"].map((effort) => {
        const key = sha([seed, effort, taskId].join("\n"));
        const arms = order(
          base.cells.map(({ arm }) => ({
            arm,
            key: sha([key, arm].join("\n")),
          }))
        ).map(({ arm }) => arm);
        return { taskId, effort, key, arms };
      })
    )
  );
  writeNewJson(path.join(planDir, "plan.json"), { ...base, tasks });
  writeNewJson(path.join(planDir, "schedule.json"), {
    seed,
    wallSeconds,
    outerSeconds,
    schedule,
  });
}

function launch({ taskId, effort }, arm, node) {
  const variant = variantFor(arm);
  const name = `${arm}-${effort}-${taskId.replaceAll("/", "__")}`;
  const cell = path.join(evidence, variant, "rep0", "cells", name);
  const resultPath = path.join(cell, "result.json");
  if (fs.existsSync(resultPath)) return Promise.resolve(false);
  if (fs.existsSync(cell))
    fs.renameSync(cell, cell + ".interrupted-" + Date.now());
  const options = JSON.stringify({
    taskId,
    effort,
    arm,
    rep: 0,
    variant,
    outRoot: evidence,
    planDir,
    limits: { wallMs: wallSeconds * 1000 },
    sharedPromptWorkspace: true,
  });
  const argv = [
    "--signal=KILL",
    outerSeconds + "s",
    "/usr/bin/unshare",
    "--user",
    "--map-current-user",
    "--mount",
    "--pid",
    "--fork",
    "--mount-proc",
    "--kill-child=SIGKILL",
    node,
    path.join(runtime, runner),
    options,
  ];
  return new Promise((resolve, reject) => {
    const started = Date.now();
    execFile(
      "/usr/bin/timeout",
      argv,
      {
        cwd: runtime,
        env: {
          HOME: os.homedir(),
          LANG: "C.UTF-8",
          PATH: path.dirname(node) + ":/usr/bin:/bin",
        },
      },
      (error) => {
        try {
          const saved = fs.existsSync(resultPath);
          const row = {
            taskId,
            effort,
            arm,
            wallSeconds,
            outerSeconds,
            started,
            elapsedMs: Date.now() - started,
            code: error?.code ?? 0,
            signal: error?.signal ?? null,
            saved,
          };
          writeNewJson(
            path.join(root, "launches", `${name}-${started}.json`),
            row
          );
          console.log(JSON.stringify(row));
          const result = saved ? read(resultPath) : null;
          resolve(
            !result ||
              [
                "auth_error",
                "identity_error",
                "quota_error",
                "ledger_error",
              ].includes(result.kind)
          );
        } catch (failure) {
          reject(failure);
        }
      }
    );
  });
}

async function run() {
  const parallel = Number(count);
  assert(Number.isInteger(parallel) && parallel >= 2 && parallel % 2 === 0);
  const node = read(path.join(planDir, "plan.json")).environmentPins.nodeBinary;
  assert.equal(process.execPath, node);
  const metadata = read(path.join(planDir, "schedule.json"));
  assert.equal(metadata.wallSeconds, wallSeconds);
  assert.equal(metadata.outerSeconds, outerSeconds);
  fs.mkdirSync(path.join(root, "launches"), { recursive: true });
  const lock = path.join(root, "running");
  fs.writeFileSync(lock, String(process.pid), { flag: "wx" });
  try {
    let next = 0;
    let failures = 0;
    let stopped = false;
    async function work() {
      while (next < metadata.schedule.length && !stopped) {
        const block = metadata.schedule[next++];
        const errors = await Promise.all(
          block.arms.map((arm) => launch(block, arm, node))
        );
        failures = errors.every(Boolean) ? failures + 1 : 0;
        stopped ||= failures >= 2;
      }
    }
    await Promise.all(Array.from({ length: parallel / 2 }, work));
    assert(!stopped, "two adjacent pairs failed in both arms");
  } finally {
    fs.unlinkSync(lock);
  }
}

process.umask(0o077);
if (command === "prepare") prepare();
else if (command === "run")
  run().catch(() => {
    console.error(
      "Long-budget pilot stopped. Inspect structured launch metadata."
    );
    process.exitCode = 1;
  });
else throw new Error("use prepare or run");
