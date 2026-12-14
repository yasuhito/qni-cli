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
const dispatchFailures = new Set([
  "auth_error",
  "identity_error",
  "quota_error",
  "tool_unavailable",
  "transport_error",
  "unexpected_recovery",
  "ledger_error",
]);
const [command, destination, count = "8"] = process.argv.slice(2);
assert(destination, "evidence directory required");
const root = assertDevDestination(destination);
const evidenceParent = path.join(
  os.homedir(),
  ".local/share/qni-evidence/dev-record-limit-v1"
);
assert.equal(path.dirname(root), evidenceParent);
const runtime = path.join(root, "runtime");
const planDir = path.join(root, "plan");
const original = read(path.join(V8_PLAN, "plan.json"));
const { environmentPins, caps, systemSha256, toolFile, toolSha256 } = original;

function prepare() {
  verifyPins(original, { dist: path.join(runtime, "dist") });
  assert.equal(
    treeHash(path.join(runtime, "dist-check-v2")),
    "a5e4a78b06ee49c643aa1d51ace451d08f9caaff7095ca387283e8e397f720d5"
  );
  const { loadBenchmarkTask } = require(
    path.join(runtime, "dist/evaluation_runner/benchmark_task")
  );
  const old = original.tasks[0];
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
  assert.equal(decisions.length, 48);
  assert.equal(new Set(decisions.map(({ id }) => id)).size, decisions.length);
  const schedule = [];
  const tasks = decisions
    .filter(({ verdict }) => verdict === "accept")
    .map((decision) => {
      const { id, gradingSha256, bodySha256 } = decision;
      assert.match(id, /^harder-pilot\/[a-z]+\/[a-z-]+\/0[1-8]$/);
      const candidate = path.join(
        __dirname,
        "tasks",
        id.slice("harder-pilot/".length)
      );
      const grading = fs.readFileSync(path.join(candidate, "task.md"));
      const body = fs.readFileSync(path.join(candidate, "prompt.md"), "utf8");
      assert.equal(sha(grading), gradingSha256);
      assert.equal(sha(body), bodySha256);
      const gradingFile = path.join(
        runtime,
        "benchmarks/quantum-katas",
        id + ".md"
      );
      fs.mkdirSync(path.dirname(gradingFile), { recursive: true });
      fs.writeFileSync(gradingFile, grading, { flag: "wx" });
      const { id: taskId, availableGates } = loadBenchmarkTask(gradingFile);
      assert.equal(taskId, id);
      const user = renderUser(template, oldBody, availableGates, body);
      const userFile = "prompts/" + id + ".txt";
      fs.mkdirSync(path.dirname(path.join(planDir, userFile)), {
        recursive: true,
      });
      fs.writeFileSync(path.join(planDir, userFile), user, { flag: "wx" });
      for (const effort of ["high", "max"]) {
        const key = sha(`qni-harder-pilot-v1\n${id}\n${effort}`);
        const arms = ["no-tools", "qni-assisted"];
        if (parseInt(key.slice(0, 2), 16) % 2) arms.reverse();
        schedule.push({ key, taskId, effort, arms });
      }
      return {
        taskId,
        availableGates,
        systemFile: "system.txt",
        taskFileSha256: gradingSha256,
        armUserFiles: { "no-tools": userFile },
        userSha256ByArm: { "no-tools": sha(user) },
      };
    });
  assert(tasks.length);
  const cells = ["no-tools", "qni-assisted"].map((arm) => {
    const { provider, model, declaredTools } = original.cells.find(
      (cell) => cell.arm === arm
    );
    return { arm, provider, model, declaredTools };
  });
  writeNewJson(path.join(planDir, "plan.json"), {
    environmentPins,
    caps,
    systemSha256,
    tasks,
    cells,
  });
  writeNewJson(
    path.join(planDir, "schedule.json"),
    schedule.sort((a, b) => a.key.localeCompare(b.key))
  );
  console.log(
    JSON.stringify({ tasks: tasks.length, plannedCells: 2 * schedule.length })
  );
}

function runCell(taskId, effort, arm) {
  const slug = taskId.replaceAll("/", "__");
  const variant =
    arm === "qni-assisted" ? "two-stage-check-required-v2" : "baseline";
  const cellDir = path.join(
    root,
    variant,
    "rep0",
    "cells",
    `${arm}-${effort}-${slug}`
  );
  const resultFile = path.join(cellDir, "result.json");
  if (fs.existsSync(resultFile)) return Promise.resolve(false);
  if (fs.existsSync(cellDir)) {
    fs.renameSync(cellDir, cellDir + ".interrupted-" + Date.now());
  }
  const options = JSON.stringify({
    taskId,
    effort,
    arm,
    rep: 0,
    variant,
    outRoot: root,
    planDir,
  });
  const argv = [
    "--signal=KILL",
    "330s",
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
  return new Promise((resolve) => {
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
        const row = {
          taskId,
          effort,
          arm,
          elapsedMs: Date.now() - started,
          exitCode: error?.code ?? 0,
          signal: error?.signal ?? null,
          saved: fs.existsSync(resultFile),
        };
        writeNewJson(
          path.join(
            root,
            "launches",
            `${arm}-${effort}-${slug}-${started}.json`
          ),
          row
        );
        console.log(JSON.stringify(row));
        const result = row.saved ? read(resultFile) : null;
        resolve(
          !result ||
            (!result.answerKind &&
              [result.failure, result.kind].some((kind) =>
                dispatchFailures.has(kind)
              ))
        );
      }
    );
  });
}

async function run() {
  const parallel = Number(count);
  assert(Number.isInteger(parallel) && parallel >= 2 && parallel % 2 === 0);
  assert.equal(process.execPath, environmentPins.nodeBinary);
  fs.mkdirSync(path.join(root, "launches"), { recursive: true, mode: 0o700 });
  const lock = path.join(root, "running");
  fs.writeFileSync(lock, String(process.pid), { flag: "wx", mode: 0o600 });
  try {
    const schedule = read(path.join(planDir, "schedule.json"));
    let next = 0;
    let consecutiveFailures = 0;
    let stopped = false;
    async function work() {
      while (next < schedule.length && !stopped) {
        const { taskId, effort, arms } = schedule[next++];
        const failures = await Promise.all(
          arms.map((arm) => runCell(taskId, effort, arm))
        );
        consecutiveFailures = failures.every(Boolean)
          ? consecutiveFailures + 1
          : 0;
        stopped ||= consecutiveFailures >= 2;
      }
    }
    await Promise.all(Array.from({ length: parallel / 2 }, work));
    assert(
      !stopped,
      "pilot paused after two pairs with infrastructure failures in both arms"
    );
  } finally {
    fs.unlinkSync(lock);
  }
}

process.umask(0o077);
if (command === "prepare") prepare();
else if (command === "run") {
  run().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
} else {
  throw new Error("use prepare or run");
}
