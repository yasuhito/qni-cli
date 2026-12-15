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
assert.match(path.basename(root), /^harder-sol-ceiling-20261215-v1$/);
const previous = path.join(evidenceParent, "harder-pilot3-20261215-v1");
const runtime = path.join(root, "runtime");
const planDir = path.join(root, "plan");
const evidence = path.join(root, "data/s2400");
const runner = "scripts/qni_dev_cell_bounded.js";
const wallSeconds = 2400;
const modelRequests = 192;
const toolAttempts = 256;
const outerSeconds = wallSeconds + 30;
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
  assert.equal(base.tasks.length, 42);
  assert.deepEqual(read(path.join(planDir, "plan.json")), base);
  const original = read(path.join(previous, "plan/schedule.json"));
  const schedule = original.schedule.filter(({ effort }) => effort === "max");
  assert.equal(schedule.length, 42);
  assert.equal(new Set(schedule.map(({ taskId }) => taskId)).size, 42);
  const solPlan = {
    ...base,
    cells: base.cells.map((cell) => ({ ...cell, model })),
  };
  const modelFile = path.join(__dirname, "sol-model.json");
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
  fs.renameSync(path.join(planDir, "plan.json"), path.join(planDir, "luna-plan.json"));
  fs.renameSync(path.join(planDir, "schedule.json"), path.join(planDir, "luna-schedule.json"));
  writeNewJson(path.join(planDir, "plan.json"), solPlan);
  writeNewJson(path.join(planDir, "schedule.json"), { ...original, model, schedule });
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
    console.error("Sol ceiling run stopped. Inspect structured launch metadata.");
    process.exitCode = 1;
  });
else throw new Error("use prepare or run");
