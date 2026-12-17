const assert = require("node:assert/strict");
const { spawn } = require("node:child_process");
const { createHash } = require("node:crypto");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { writeNewJson } = require("./qni_durable_json");
const { assertDevDestination, verifyPins } = require("./qni_dev_preflight");
const { classify } = require("./qni_sol16_confirmatory");

const evidence = path.join(
  os.homedir(),
  ".local/share/qni-evidence/dev-record-limit-v1"
);
const pilot = path.join(evidence, "harder-pilot7-20261216-v1");
const planDir = path.join(pilot, "plan");
const planSha256 =
  "3ace1f2d2f8ec517803e182bf9df3fc7f43e102dc571296589cdb800652ada61";
const modelCatalogSha256 =
  "b1be8639bd4be50fe896242ff3e335102905e5c201bd91acc0c7d4f819abe2d8";
const sha = (data) => createHash("sha256").update(data).digest("hex");
const digest = (file) => sha(fs.readFileSync(file));
const read = (file) => JSON.parse(fs.readFileSync(file, "utf8"));

async function launch(root, options, attempt) {
  const { taskId, arm, rep } = options;
  const tag = taskId.replaceAll("/", "__");
  const outRoot = path.join(
    root,
    "cells",
    `rep${rep}`,
    tag,
    arm,
    String(attempt)
  );
  assert.equal(assertDevDestination(outRoot), outRoot);
  fs.mkdirSync(path.dirname(outRoot), { recursive: true });
  fs.mkdirSync(outRoot);
  const started = Date.now();
  const child = await new Promise((resolve) => {
    const env = {
      HOME: os.homedir(),
      PATH: path.dirname(process.execPath) + ":/usr/bin:/bin",
      LANG: "C.UTF-8",
    };
    const proc = spawn(
      "/usr/bin/timeout",
      [
        "--signal=KILL",
        "2430s",
        "/usr/bin/unshare",
        "--user",
        "--map-current-user",
        "--mount",
        "--pid",
        "--fork",
        "--mount-proc",
        "--kill-child=SIGKILL",
        process.execPath,
        require.resolve("./qni_autocheck_v2_cell"),
        JSON.stringify({ ...options, outRoot }),
      ],
      { stdio: "ignore", env }
    );
    proc.on("error", (error) => resolve({ error: error.code }));
    proc.on("close", (status, signal) => resolve({ status, signal }));
  });
  const variant = arm === "no-tools" ? "baseline" : "auto-check-v2";
  const file = path.join(
    outRoot,
    variant,
    `rep${rep}/cells/${arm}-low-${tag}/result.json`
  );
  const result = fs.existsSync(file) ? read(file) : null;
  const classification = classify(result, child, attempt);
  if (result?.initialFailure === "auto_check_error") {
    classification.score = null;
    classification.stopLaunches = true;
  }
  const record = {
    taskId,
    arm,
    rep,
    attempt,
    started,
    elapsedMs: Date.now() - started,
    ...child,
    ...classification,
    checks: result?.autoChecks ?? [],
    initialAnswer: result?.stages?.first?.answerKind ?? null,
    requests: result?.modelRequests ?? null,
  };
  writeNewJson(path.join(outRoot, "launch.json"), record);
  process.stdout.write(JSON.stringify(record) + "\n");
  return record;
}

async function run(name) {
  assert.match(name, /^[a-z0-9][a-z0-9-]*$/u);
  process.umask(0o077);
  const root = path.join(evidence, "auto-check-v2", name);
  assert.equal(assertDevDestination(root), root);
  assert.equal(digest(path.join(planDir, "plan.json")), planSha256);
  assert.equal(
    digest(path.join(planDir, "sol-model.json")),
    modelCatalogSha256
  );
  const plan = read(path.join(planDir, "plan.json"));
  verifyPins(plan);
  const domains = [
    "../research/qni-harder-tasks-pilot6/submission-domain.cjs",
    "../research/qni-harder-tasks-pilot5/submission-domain.cjs",
  ];
  const submissionDomainSha256 = Object.fromEntries(
    domains.map((id) => [id, digest(require.resolve(id))])
  );
  const targetHashes = {};
  const { validateProbes } = require("./qni_autocheck_v2_check");
  const pairs = plan.tasks
    .flatMap((task) => {
      const { taskId } = task;
      assert.match(taskId, /^harder-pilot7\/[a-z-]+\/A\d{2}\/0[1-4]$/u);
      const taskFile = path.join(
        pilot,
        "runtime/benchmarks/quantum-katas",
        taskId + ".md"
      );
      assert.equal(digest(taskFile), task.taskFileSha256);
      const targetFile = path.join(root, "targets", taskId + ".json");
      const target = read(targetFile);
      assert.equal(target.promptSha256, task.userSha256ByArm["no-tools"]);
      validateProbes(target.probes, task.qubits);
      targetHashes[taskId] = digest(targetFile);
      return [0, 1].map((rep) => ({
        planDir,
        taskId,
        rep,
        targetFile,
        modelCatalogSha256,
        confirmatory: { taskFile, submissionDomainSha256 },
      }));
    })
    .sort((a, b) =>
      sha(`${a.taskId}:${a.rep}`).localeCompare(sha(`${b.taskId}:${b.rep}`))
    );
  assert.equal(pairs.length, 80);
  const cells = pairs.flatMap((pair, i) =>
    (i % 2 ? ["qni-assisted", "no-tools"] : ["no-tools", "qni-assisted"]).map(
      (arm) => ({ ...pair, arm })
    )
  );
  const started = Date.now();
  writeNewJson(path.join(root, "run.json"), {
    started,
    planSha256,
    modelCatalogSha256,
    targetHashes,
    sourceSha256: Object.fromEntries(
      [
        __filename,
        require.resolve("./qni_autocheck_v2_cell"),
        require.resolve("./qni_autocheck_v2_check"),
        path.join(__dirname, "qni_autocheck_v2_targets.py"),
      ].map((file) => [path.basename(file), digest(file)])
    ),
    planned: cells.length,
    model: "gpt-6.2-sol",
    effort: "low",
    concurrency: 8,
  });
  const records = [];
  let stop = false;
  async function batch(queue, attempt) {
    let next = 0;
    await Promise.all(
      Array.from({ length: 8 }, async () => {
        while (!stop && next < queue.length) {
          const options = queue[next++];
          const record = await launch(root, options, attempt);
          records.push(record);
          if (
            record.stopLaunches ||
            (record.score === null &&
              record.reason === "no_result" &&
              !record.retryEligible)
          )
            stop = true;
        }
      })
    );
  }
  await batch(cells, 0);
  const retries = new Set(
    records
      .filter(({ retryEligible }) => retryEligible)
      .map(({ taskId, rep, arm }) => `${taskId}:${rep}:${arm}`)
  );
  await batch(
    cells.filter(({ taskId, rep, arm }) =>
      retries.has(`${taskId}:${rep}:${arm}`)
    ),
    1
  );
  writeNewJson(path.join(root, "closeout.json"), {
    started,
    elapsedMs: Date.now() - started,
    stop,
    records,
  });
  if (stop) process.exitCode = 1;
}

if (require.main === module) {
  run(process.argv[2]).catch((error) => {
    console.error("Auto-check development run stopped:", error.message);
    process.exitCode = 1;
  });
}
