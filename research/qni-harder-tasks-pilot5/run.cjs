const assert = require("node:assert/strict");
const { execFile, execFileSync } = require("node:child_process");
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
const { measureOperationBudget } = require("./operation-budget.cjs");
const { inSubmissionDomain } = require("./submission-domain.cjs");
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
assert.match(path.basename(root), /^harder-pilot5-[0-9]{8}-v1$/);
const previous = path.join(evidenceParent, "harder-pilot4-20261215-v1");
const runtime = path.join(root, "runtime");
const planDir = path.join(root, "plan");
const evidence = path.join(root, "data/s2400");
const runner = "scripts/qni_dev_cell_bounded.js";
const wallSeconds = 2400;
const modelRequests = 192;
const toolAttempts = 256;
const outerSeconds = wallSeconds + 30;
const seed = "qni-harder-pilot5-v1";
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
  const { convertNeutralCircuitJsonToQniSubmission } = require(
    path.join(runtime, "dist/evaluation_runner/neutral_circuit_json_submission")
  );
  const angleSource = path.join(runtime, "dist/angle_expression.js");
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
  const budgets = {};
  const widths = {};
  const tasks = decisions
    .filter(({ verdict }) => verdict === "accept")
    .map((row) => {
      const { id: taskId, gradingSha256, bodySha256 } = row;
      assert.match(taskId, /^harder-pilot5\/[a-z-]+\/[a-z-]+\/A(?:0[1-9]|10)\/0[1-4]$/);
      const source = path.join(
        __dirname,
        "tasks",
        taskId.slice("harder-pilot5/".length)
      );
      const taskFile = path.join(
        runtime,
        "benchmarks/quantum-katas",
        taskId + ".md"
      );
      copyVerified(path.join(source, "task.md"), taskFile, gradingSha256);
      const task = loadBenchmarkTask(taskFile);
      assert.equal(task.id, taskId);
      const { parse } = require(path.join(runtime, "node_modules/yaml"));
      const header = /^---\r?\n([\s\S]*?)\r?\n---\r?\n/.exec(fs.readFileSync(taskFile, "utf8"));
      assert(header, taskId);
      const { qubits } = parse(header[1]);
      assert(Number.isSafeInteger(qubits) && qubits >= 4 && qubits <= 8, taskId);
      widths[taskId] = qubits;
      const reference = fs.readFileSync(path.join(source, "reference.json"), "utf8");
      assert(inSubmissionDomain(reference, angleSource, qubits), taskId);
      if (taskId.startsWith("harder-pilot5/bounded-decomposition/")) {
        const budgetPath = path.join(source, "resource.json");
        const content = fs.readFileSync(budgetPath);
        assert.equal(sha(content), row.resourceSha256);
        const { maxOperations } = JSON.parse(content);
        assert.equal(maxOperations, row.resource.maxOperations);
        assert(Number.isSafeInteger(maxOperations) && maxOperations > 0);
        for (const [example, compliant] of [
          ["reference.json", true],
          ["wrong/over-budget.json", false],
        ]) {
          const submissionText = fs.readFileSync(path.join(source, example), "utf8");
          const commands = convertNeutralCircuitJsonToQniSubmission({
            submissionText,
            availableGates: task.availableGates,
          });
          const measured = measureOperationBudget(commands, maxOperations);
          assert.equal(measured.operations, JSON.parse(submissionText).operations.length);
          assert.equal(measured.compliant, compliant);
        }
        budgets[taskId] = maxOperations;
      }
      const body = fs.readFileSync(path.join(source, "prompt.md"), "utf8");
      assert.equal(sha(body), bodySha256);
      const user = renderUser(template, oldBody, task.availableGates, body) +
        "\n\n本試作の共通の提出条件として、angle の式は数値と中間結果の絶対値を100万以下とし、非零の中間結果は絶対値が10^-9以上、計算した角度は絶対値が32π以下としてください。安定に計算できる等価な表記を使えます。量子ビット番号は課題の指定範囲を守り、JSONに空のキー名は使えません。\n";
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
  assert.equal(strata.size, 10);
  assert([...strata.values()].every((n) => n >= 3), "stratum underfilled");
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
  const checker = "operation-budget.cjs";
  const budgetChecker = path.join(__dirname, checker);
  const checkerHash = sha(fs.readFileSync(budgetChecker));
  copyVerified(budgetChecker, path.join(runtime, "scripts", checker), checkerHash);
  const domain = "submission-domain.cjs";
  const domainPath = path.join(__dirname, domain);
  const domainHash = sha(fs.readFileSync(domainPath));
  copyVerified(domainPath, path.join(runtime, "scripts", domain), domainHash);
  writeNewJson(path.join(planDir, "submission-rules.json"), { budgets, widths });
  const ruleHash = sha(fs.readFileSync(path.join(planDir, "submission-rules.json")));
  const anchor = "  const recording = {";
  const catalog = "modelsPath: null,";
  const gradeReturn =
    'return { kind, failure: kind === "grader_error" ? "grader_error" : null };';
  const submissionStart = "function submissionFor(task, submissionText) {";
  const submissionCheck = `
  if (!require("./submission-domain.cjs").inSubmissionDomain(
      submissionText, ROOT + "/dist/angle_expression.js",
      PILOT5_RULES.widths[task.taskId]))
    return null;`;
  const budgetGrade = `
    const maxOperations = PILOT5_RULES.budgets[task.taskId];
    if (maxOperations !== undefined) {
      const measurement = require("./operation-budget.cjs")
        .measureOperationBudget(submission, maxOperations);
      if (measurement) {
        writeNewJson(artifacts + "/resource-grade.json", measurement);
        if (kind === "correct" && !measurement.compliant)
          return { kind: "incorrect", failure: null };
      }
    }
    ${gradeReturn}`;
  const extension = `
  const catalog = ${JSON.stringify(catalog)};
  const modelFile = path.join(options.planDir, "sol-model.json");
  assert.equal(sha256(fs.readFileSync(modelFile)), ${JSON.stringify(modelDigest)});
  const rules = fs.readFileSync(path.join(options.planDir, "submission-rules.json"));
  assert.equal(sha256(rules), ${JSON.stringify(ruleHash)});
  assert.equal(sha256(fs.readFileSync(path.join(__dirname, "operation-budget.cjs"))),
    ${JSON.stringify(checkerHash)});
  assert.equal(sha256(fs.readFileSync(path.join(__dirname, "submission-domain.cjs"))),
    ${JSON.stringify(domainHash)});
  const gradeReturn = ${JSON.stringify(gradeReturn)};
  const submissionStart = ${JSON.stringify(submissionStart)};
  assert.equal(source.split(catalog).length, 2);
  assert.equal(source.split(gradeReturn).length, 2);
  assert.equal(source.split(submissionStart).length, 2);
  evaluationSource = "const PILOT5_RULES = " + JSON.stringify(JSON.parse(rules)) + ";\\n" +
    evaluationSource
      .replace(catalog, "modelsPath: " + JSON.stringify(modelFile) + ",")
      .replace(submissionStart, submissionStart + ${JSON.stringify(submissionCheck)})
      .replace(gradeReturn, ${JSON.stringify(budgetGrade)});
`;
  assert.equal(originalRunner.split(anchor).length, 2);
  fs.writeFileSync(runnerFile, originalRunner.replace(anchor, extension + anchor));
  execFileSync(process.execPath, ["--check", runnerFile]);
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
    console.error("Harder pilot 5 stopped. Inspect structured launch metadata.");
    process.exitCode = 1;
  });
else throw new Error("use prepare or run");
