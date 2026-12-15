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
const { renderUser } = require(path.join(repo, "scripts/qni_confirm_local"));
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
assert.match(path.basename(root), /^harder-pilot4-[0-9]{8}-v1$/);
const previous = path.join(evidenceParent, "harder-pilot3-20261215-v1");
const runtime = path.join(root, "runtime");
const planDir = path.join(root, "plan");
const evidence = path.join(root, "data/s2400");
const runner = "scripts/qni_dev_cell_bounded.js";
const wallSeconds = 2400;
const modelRequests = 192;
const toolAttempts = 256;
const outerSeconds = wallSeconds + 30;
const seed = "qni-harder-pilot4-v1";
const model = "gpt-6.2-sol";
const variantFor = (arm) =>
  arm === "qni-assisted" ? "two-stage-check-required-v2" : "baseline";

function copyVerified(source, target, digest) {
  const bytes = fs.readFileSync(source);
  assert.equal(sha(bytes), digest);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, bytes, { flag: "wx" });
}

function prepare() {
  const base = read(path.join(previous, "plan/plan.json"));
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
  copyVerified(
    path.join(previous, "plan", tool),
    path.join(planDir, tool),
    toolHash
  );
  const { loadBenchmarkTask } = require(
    path.join(runtime, "dist/evaluation_runner/benchmark_task")
  );
  const oldTask = base.tasks[0];
  const oldBody = fs
    .readFileSync(
      path.join(
        previous,
        "runtime/benchmarks/quantum-katas",
        oldTask.taskId + ".md"
      ),
      "utf8"
    )
    .replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, "")
    .trim();
  const template = fs.readFileSync(
    path.join(previous, "plan", oldTask.armUserFiles["no-tools"]),
    "utf8"
  );
  assert.equal(
    sha(renderUser(template, oldBody, oldTask.availableGates, oldBody)),
    oldTask.userSha256ByArm["no-tools"]
  );
  const decisions = read(path.join(__dirname, "decisions.json"));
  assert.equal(decisions.length, 40);
  assert.equal(new Set(decisions.map((row) => row.id)).size, decisions.length);
  const tasks = decisions
    .filter(({ verdict }) => verdict === "accept")
    .map((row) => {
      const { id: taskId, gradingSha256, bodySha256 } = row;
      assert.match(taskId, /^harder-pilot4\/[a-z]+\/[a-z-]+\/A0[1-8]\/0[1-5]$/);
      const source = path.join(
        __dirname,
        "tasks",
        taskId.slice("harder-pilot4/".length)
      );
      const taskFile = path.join(
        runtime,
        "benchmarks/quantum-katas",
        taskId + ".md"
      );
      copyVerified(path.join(source, "task.md"), taskFile, gradingSha256);
      const task = loadBenchmarkTask(taskFile);
      assert.equal(task.id, taskId);
      const body = fs.readFileSync(path.join(source, "prompt.md"), "utf8");
      assert.equal(sha(body), bodySha256);
      const user = renderUser(template, oldBody, task.availableGates, body);
      const userFile = "prompts/" + taskId + ".txt";
      const output = path.join(planDir, userFile);
      fs.mkdirSync(path.dirname(output), { recursive: true });
      fs.writeFileSync(output, user, { flag: "wx" });
      return {
        taskId,
        availableGates: task.availableGates,
        systemFile: "system.txt",
        taskFileSha256: gradingSha256,
        armUserFiles: { "no-tools": userFile },
        userSha256ByArm: { "no-tools": sha(user) },
      };
    });
  assert(tasks.length >= 36, "fewer than 36 audited tasks");
  const strata = new Map();
  for (const { taskId } of tasks) {
    const stratum = taskId.split("/").slice(1, 3).join("/");
    strata.set(stratum, (strata.get(stratum) ?? 0) + 1);
  }
  assert.equal(strata.size, 4);
  assert([...strata.values()].every((n) => n >= 8), "stratum underfilled");
  const order = (rows) => rows.sort((a, b) => a.key.localeCompare(b.key));
  const schedule = order(
    tasks.map(({ taskId }) => {
      const effort = "max";
      const key = sha([seed, effort, taskId].join("\n"));
      const arms = order(
        base.cells.map(({ arm }) => ({
          arm,
          key: sha([key, arm].join("\n")),
        }))
      ).map(({ arm }) => arm);
      return { taskId, effort, key, arms };
    })
  );
  const modelFile = path.join(repo, "research/qni-harder-tasks-sol-ceiling/sol-model.json");
  const modelDigest = sha(fs.readFileSync(modelFile));
  copyVerified(modelFile, path.join(planDir, "sol-model.json"), modelDigest);

  // Make the credential-blind Sol catalog visible to SDK lookup in this runtime
  // copy. The pinned driver still checks the provider, endpoint and model ID.
  const runnerFile = path.join(runtime, runner);
  const originalRunner = fs.readFileSync(runnerFile, "utf8");
  const anchor = "  const recording = {";
  const catalog = "modelsPath: null,";
  const extension = `
  const catalog = ${JSON.stringify(catalog)};
  const modelFile = path.join(options.planDir, "sol-model.json");
  assert.equal(sha256(fs.readFileSync(modelFile)), ${JSON.stringify(modelDigest)});
  assert.equal(source.split(catalog).length, 2);
  evaluationSource = evaluationSource.replace(catalog, "modelsPath: " + JSON.stringify(modelFile) + ",");
`;
  assert.equal(originalRunner.split(anchor).length, 2);
  fs.writeFileSync(runnerFile, originalRunner.replace(anchor, extension + anchor));
  writeNewJson(path.join(planDir, "plan.json"), {
    ...base,
    tasks,
    cells: base.cells.map((cell) => ({ ...cell, model })),
  });
  writeNewJson(path.join(planDir, "schedule.json"), {
    seed,
    model,
    wallSeconds,
    outerSeconds,
    modelRequests,
    toolAttempts,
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
    limits: { wallMs: wallSeconds * 1000, modelRequests, toolAttempts },
    observeTransport: true,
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
  assert.equal(metadata.model, model);
  assert.equal(metadata.wallSeconds, wallSeconds);
  assert.equal(metadata.outerSeconds, outerSeconds);
  assert.equal(metadata.modelRequests, modelRequests);
  assert.equal(metadata.toolAttempts, toolAttempts);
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
    console.error("Harder pilot 4 stopped. Inspect structured launch metadata.");
    process.exitCode = 1;
  });
else throw new Error("use prepare or run");
