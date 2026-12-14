const assert = require("node:assert/strict");
const { execFile } = require("node:child_process");
const { createHash } = require("node:crypto");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const repo = path.resolve(__dirname, "../..");
const { renderUser } = require(path.join(repo, "scripts/qni_confirm_local"));
const { V8_PLAN } = require(path.join(repo, "scripts/qni_dev_cell"));
const { assertDevDestination, verifyPins } = require(
  path.join(repo, "scripts/qni_dev_preflight")
);
const { treeHash } = require(path.join(repo, "scripts/qni_assistance_pilot"));
const { writeNewJson } = require(path.join(repo, "scripts/qni_durable_json"));
const sha = (bytes) => createHash("sha256").update(bytes).digest("hex");
const read = (file) => JSON.parse(fs.readFileSync(file, "utf8"));
const arms = ["no-tools", "qni-assisted"];
const deadlines = [300, 450];
const efforts = ["max", "high"];
const seed = "qni-harder-timelimit-v1";
const [command, destination, effort, count = "32"] = process.argv.slice(2);
assert(destination);
const root = assertDevDestination(destination);
assert.equal(
  path.dirname(root),
  path.join(os.homedir(), ".local/share/qni-evidence/dev-record-limit-v1")
);
const runtime = path.join(root, "runtime");
const planDir = path.join(root, "plan");
const {
  environmentPins,
  caps,
  systemSha256,
  toolFile,
  toolSha256,
  tasks: legacyTasks,
  cells: legacyCells,
} = read(path.join(V8_PLAN, "plan.json"));

function prepare() {
  verifyPins({ environmentPins }, { dist: path.join(runtime, "dist") });
  assert.equal(
    treeHash(path.join(runtime, "dist-check-v2")),
    "a5e4a78b06ee49c643aa1d51ace451d08f9caaff7095ca387283e8e397f720d5"
  );
  const bounded = "scripts/qni_dev_cell_bounded.js";
  assert.equal(
    sha(fs.readFileSync(path.join(runtime, bounded))),
    sha(fs.readFileSync(path.join(repo, bounded)))
  );
  const { loadBenchmarkTask } = require(
    path.join(runtime, "dist/evaluation_runner/benchmark_task")
  );
  const old = legacyTasks[0];
  const oldBody = fs
    .readFileSync(
      path.join(repo, "benchmarks/quantum-katas", old.taskId + ".md"),
      "utf8"
    )
    .replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, "")
    .trim();
  const template = fs.readFileSync(
    path.join(V8_PLAN, old.armUserFiles["no-tools"]),
    "utf8"
  );
  assert.equal(
    sha(renderUser(template, oldBody, old.availableGates, oldBody)),
    old.userSha256ByArm["no-tools"]
  );
  fs.mkdirSync(planDir, { mode: 0o700 });
  for (const [name, expected] of [
    ["system.txt", systemSha256],
    [toolFile, toolSha256],
  ]) {
    const bytes = fs.readFileSync(path.join(V8_PLAN, name));
    assert.equal(sha(bytes), expected);
    fs.writeFileSync(path.join(planDir, name), bytes, { flag: "wx" });
  }
  const decisions = read(path.join(__dirname, "decisions.json"));
  assert.equal(decisions.length, 30);
  assert.equal(new Set(decisions.map((row) => row.id)).size, decisions.length);
  const tasks = decisions
    .filter(({ verdict }) => verdict === "accept")
    .map((row) => {
      const { id, gradingSha256, bodySha256 } = row;
      assert.match(id, /^timelimit-pilot\/[a-z]+\/[a-z-]+\/0[1-8]$/);
      const dir = path.join(
        __dirname,
        "tasks",
        id.slice("timelimit-pilot/".length)
      );
      const grading = fs.readFileSync(path.join(dir, "task.md"));
      const body = fs.readFileSync(path.join(dir, "prompt.md"), "utf8");
      assert.equal(sha(grading), gradingSha256);
      assert.equal(sha(body), bodySha256);
      const target = path.join(runtime, "benchmarks/quantum-katas", id + ".md");
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, grading, { flag: "wx" });
      const { id: taskId, availableGates } = loadBenchmarkTask(target);
      assert.equal(taskId, id);
      const user = renderUser(template, oldBody, availableGates, body);
      const userFile = "prompts/" + id + ".txt";
      const prompt = path.join(planDir, userFile);
      fs.mkdirSync(path.dirname(prompt), { recursive: true });
      fs.writeFileSync(prompt, user, { flag: "wx" });
      return {
        taskId,
        availableGates,
        systemFile: "system.txt",
        taskFileSha256: gradingSha256,
        armUserFiles: { "no-tools": userFile },
        userSha256ByArm: { "no-tools": sha(user) },
      };
    });
  assert(tasks.length >= 24, "fewer than 24 audited tasks");
  const cells = arms.map((arm) => {
    const { provider, model, declaredTools } = legacyCells.find(
      (cell) => cell.arm === arm
    );
    return { arm, provider, model, declaredTools };
  });
  const order = (list) => list.sort((a, b) => a.key.localeCompare(b.key));
  const schedule = efforts.flatMap((effort) =>
    order(
      tasks.map(({ taskId }) => {
        const key = sha([seed, effort, taskId].join("\n"));
        const cells = order(
          arms.flatMap((arm) =>
            deadlines.map((seconds) => ({
              arm,
              seconds,
              outerSeconds: seconds + 30,
              key: sha([key, arm, seconds].join("\n")),
            }))
          )
        );
        return { key, effort, taskId, cells };
      })
    )
  );
  writeNewJson(path.join(planDir, "plan.json"), {
    environmentPins,
    caps,
    systemSha256,
    tasks,
    cells,
  });
  writeNewJson(path.join(planDir, "schedule.json"), schedule);
  console.log(
    JSON.stringify({
      seed,
      tasks: tasks.length,
      cellsPerEffort: tasks.length * 4,
    })
  );
}

function runCell({ taskId, effort }, { arm, seconds, outerSeconds }) {
  assert(deadlines.includes(seconds) && outerSeconds === seconds + 30);
  const slug = taskId.replaceAll("/", "__");
  const variant =
    arm === "qni-assisted" ? "two-stage-check-required-v2" : "baseline";
  const evidence = path.join(root, "data", "s" + seconds);
  const name = `${arm}-${effort}-${slug}`;
  const dir = path.join(evidence, variant, "rep0", "cells", name);
  const resultFile = path.join(dir, "result.json");
  if (fs.existsSync(resultFile)) return Promise.resolve(false);
  if (fs.existsSync(dir))
    fs.renameSync(dir, dir + ".interrupted-" + Date.now());
  const options = JSON.stringify({
    taskId,
    effort,
    arm,
    rep: 0,
    variant,
    outRoot: evidence,
    planDir,
    limits: { wallMs: seconds * 1000 },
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
    environmentPins.nodeBinary,
    path.join(runtime, "scripts/qni_dev_cell_bounded.js"),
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
          PATH: path.dirname(environmentPins.nodeBinary) + ":/usr/bin:/bin",
        },
      },
      (error) => {
        try {
          const row = {
            taskId,
            effort,
            arm,
            seconds,
            outerSeconds,
            started,
            elapsedMs: Date.now() - started,
            exitCode: error?.code ?? 0,
            signal: error?.signal ?? null,
            saved: fs.existsSync(resultFile),
          };
          writeNewJson(
            path.join(root, "launches", `${seconds}-${name}-${started}.json`),
            row
          );
          console.log(JSON.stringify(row));
          const result = row.saved ? read(resultFile) : null;
          resolve(
            !result ||
              (!result.answerKind &&
                [
                  "auth_error",
                  "identity_error",
                  "quota_error",
                  "transport_error",
                  "unexpected_recovery",
                  "ledger_error",
                  "tool_unavailable",
                ].includes(result.kind))
          );
        } catch (failure) {
          reject(failure);
        }
      }
    );
  });
}

async function run() {
  assert(efforts.includes(effort));
  const parallel = Number(count);
  assert(Number.isInteger(parallel) && parallel >= 4 && parallel % 4 === 0);
  assert.equal(process.execPath, environmentPins.nodeBinary);
  fs.mkdirSync(path.join(root, "launches"), { recursive: true, mode: 0o700 });
  const lock = path.join(root, "running");
  fs.writeFileSync(lock, String(process.pid), { flag: "wx", mode: 0o600 });
  try {
    const schedule = read(path.join(planDir, "schedule.json")).filter(
      (row) => row.effort === effort
    );
    let next = 0;
    let failures = 0;
    let stopped = false;
    async function work() {
      while (next < schedule.length && !stopped) {
        const block = schedule[next++];
        const errors = await Promise.all(
          block.cells.map((cell) => runCell(block, cell))
        );
        failures = errors.every(Boolean) ? failures + 1 : 0;
        stopped ||= failures >= 2;
      }
    }
    await Promise.all(Array.from({ length: parallel / 4 }, work));
    assert(
      !stopped,
      "two complete task blocks failed to start or were unavailable"
    );
  } finally {
    fs.unlinkSync(lock);
  }
}

process.umask(0o077);
if (command === "prepare") prepare();
else if (command === "run")
  run().catch(() => {
    console.error(
      "Time limit pilot stopped. Check structured dispatch records."
    );
    process.exitCode = 1;
  });
else throw new Error("use prepare or run");
