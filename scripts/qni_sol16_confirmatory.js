const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const { createHash } = require("node:crypto");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { writeNewJson } = require("./qni_durable_json");
const { assertDevDestination } = require("./qni_dev_preflight");
const { runDevCell } = require("./qni_dev_cell_16");

const variants = {
  "no-tools": "baseline",
  "qni-assisted": "two-stage-check-required-v2",
};
const limits = Object.freeze({
  wallMs: 2_400_000,
  modelRequests: 192,
  toolAttempts: 256,
});
const outerSeconds = 2430;
const model = "gpt-6.2-sol";
const domains = [
  "../research/qni-harder-tasks-pilot6/submission-domain.cjs",
  "../research/qni-harder-tasks-pilot5/submission-domain.cjs",
];
const shaFile = (file) =>
  createHash("sha256").update(fs.readFileSync(file)).digest("hex");
const readJson = (file) => JSON.parse(fs.readFileSync(file, "utf8"));
const modelLimits = new Set([
  "wall_timeout",
  "turn_limit",
  "tool_budget",
  "output_limit",
  "tool_output_cap",
]);
const stopLaunches = new Set([
  "auth_error",
  "identity_error",
  "quota_error",
  "ledger_error",
]);

function cellOptions({ planDir, taskId, arm, outRoot }) {
  assert.match(taskId, /^[a-z0-9-]+(?:\/[a-z0-9-]+)*$/u);
  assert(Object.hasOwn(variants, arm), "unknown evaluation arm");
  planDir = path.resolve(planDir);
  const plan = readJson(path.join(planDir, "plan.json"));
  const task = plan.tasks.find((item) => item.taskId === taskId);
  assert(task && [10, 12, 14, 16].includes(task.qubits));
  for (const [name, tools] of [
    ["no-tools", []],
    ["qni-assisted", ["qni"]],
  ]) {
    const template = plan.cells.find((item) => item.arm === name);
    assert.equal(template?.model, model);
    assert.equal(template.provider, "openai-codex");
    assert.deepEqual(template.declaredTools, tools);
  }
  assert.match(plan.systemSha256, /^[a-f0-9]{64}$/u);
  const taskFile = path.join(planDir, "tasks", taskId + ".md");
  assert.equal(shaFile(taskFile), task.taskFileSha256);
  const source = fs.readFileSync(taskFile, "utf8");
  const header = require("yaml").parse(
    /^---\r?\n([\s\S]*?)\r?\n---\r?\n/u.exec(source)[1]
  );
  assert.equal(header.id, taskId);
  assert.equal(header.qubits, task.qubits);
  assert.deepEqual(header.available_gates, task.availableGates);
  return {
    planDir,
    taskId,
    arm,
    variant: variants[arm],
    outRoot: assertDevDestination(outRoot),
    effort: "low",
    rep: 0,
    limits,
    sharedPromptWorkspace: true,
    observeTransport: true,
    modelCatalogSha256: shaFile(path.join(planDir, "sol-model.json")),
    confirmatory: {
      taskFile,
      submissionDomainSha256: Object.fromEntries(
        domains.map((id) => [id, shaFile(require.resolve(id))])
      ),
    },
  };
}

function classify(result, launch, attempt) {
  const answer = result?.answerKind;
  const fault = result?.initialFailure ?? result?.failure ?? result?.kind;
  const scored = ["correct", "incorrect", "invalid_submission"].includes(
    answer
  );
  const graderFailed =
    result?.failure === "grader_error" || answer === "grader_error";
  const withinModelLimits = !graderFailed && modelLimits.has(fault);
  const missing = !scored && !withinModelLimits;
  const temporaryStartFailure = ["EAGAIN", "ENOMEM"].includes(launch.error);
  const supervisorEnded = launch.signal || [124, 137].includes(launch.status);
  const reason =
    (graderFailed ? "grader_error" : fault) ??
    (supervisorEnded ? "supervisor_terminated" : "no_result");
  const processCompliant =
    result?.arm === "qni-assisted" && scored
      ? result.verification?.compliant === true &&
        result.stages?.selected === 2 &&
        result.checks.some(
          (check) =>
            check.kind === "tool_success" &&
            ["match", "mismatch"].includes(check.status) &&
            check.observed === true &&
            check.candidateMatches === true
        )
      : null;
  return {
    score: scored ? Number(answer === "correct") : missing ? null : 0,
    processCompliant,
    reason,
    retryEligible:
      attempt === 0 &&
      missing &&
      !graderFailed &&
      !supervisorEnded &&
      (result?.initialFailure === "transport_error" || temporaryStartFailure),
    stopLaunches: stopLaunches.has(fault),
  };
}

function resultFile(options) {
  return path.join(
    options.outRoot,
    options.variant,
    "rep0/cells",
    `${options.arm}-low-${options.taskId.replaceAll("/", "__")}`,
    "result.json"
  );
}

function launchCell(planDir, run, taskId, arm, attempt) {
  assert.match(run, /^[a-z0-9-]+$/u);
  assert([0, 1].includes(attempt));
  const root = path.join(
    os.homedir(),
    ".local/share/qni-evidence/dev-record-limit-v1/sol16-confirmatory"
  );
  assert.match(taskId, /^[a-z0-9-]+(?:\/[a-z0-9-]+)*$/u);
  assert(Object.hasOwn(variants, arm));
  const parent = path.join(root, run, taskId.replaceAll("/", "__"), arm);
  const options = cellOptions({
    planDir,
    taskId,
    arm,
    outRoot: path.join(parent, String(attempt)),
  });
  assert.equal(options.outRoot, path.join(parent, String(attempt)));
  const planSha256 = shaFile(path.join(options.planDir, "plan.json"));
  if (attempt === 1) {
    const first = readJson(path.join(parent, "0", "launch.json"));
    assert(first.retryEligible, "first attempt is not eligible for retry");
    assert.equal(first.planDir, options.planDir);
    assert.equal(first.planSha256, planSha256);
    assert.equal(first.modelCatalogSha256, options.modelCatalogSha256);
    assert.deepEqual(
      first.submissionDomainSha256,
      options.confirmatory.submissionDomainSha256
    );
  }
  process.umask(0o077);
  fs.mkdirSync(parent, { recursive: true, mode: 0o700 });
  fs.mkdirSync(options.outRoot, { mode: 0o700 });
  const started = Date.now();
  const child = spawnSync(
    "/usr/bin/timeout",
    [
      "--signal=KILL",
      `${outerSeconds}s`,
      "/usr/bin/unshare",
      "--user",
      "--map-current-user",
      "--mount",
      "--pid",
      "--fork",
      "--mount-proc",
      "--kill-child=SIGKILL",
      process.execPath,
      require.resolve("./qni_dev_cell_16"),
      JSON.stringify(options),
    ],
    {
      cwd: path.resolve(__dirname, ".."),
      stdio: "ignore",
      env: {
        HOME: os.homedir(),
        LANG: "C.UTF-8",
        PATH: path.dirname(process.execPath) + ":/usr/bin:/bin",
      },
    }
  );
  const launch = {
    status: child.status,
    signal: child.signal,
    error: child.error?.code ?? null,
  };
  const file = resultFile(options);
  const result = fs.existsSync(file) ? readJson(file) : null;
  const summary = {
    ...launch,
    ...classify(result, launch, attempt),
    started,
    elapsedMs: Date.now() - started,
    planDir: options.planDir,
    planSha256,
    modelCatalogSha256: options.modelCatalogSha256,
    submissionDomainSha256: options.confirmatory.submissionDomainSha256,
  };
  writeNewJson(path.join(options.outRoot, "launch.json"), summary);
  return summary;
}

if (require.main === module) {
  const [planDir, run, taskId, arm, attempt = "0"] = process.argv.slice(2);
  try {
    assert(planDir && run && taskId && arm && /^[01]$/u.test(attempt));
    const summary = launchCell(planDir, run, taskId, arm, Number(attempt));
    console.log(JSON.stringify(summary));
    if (summary.stopLaunches) process.exitCode = 1;
  } catch {
    console.error("16-qubit confirmatory launch refused.");
    process.exitCode = 1;
  }
}

async function mockCell(input, fake) {
  assert(fake?.sdk && fake?.modelRuntime, "mock model required");
  const options = cellOptions(input);
  const result = await runDevCell({ ...options, fake });
  return classify(result, {}, 0);
}

module.exports = { classify, mockCell };
