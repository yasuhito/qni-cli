const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");
const { randomUUID } = require("node:crypto");
const { spawnSync } = require("node:child_process");
const { parse: parseLocal, plan } = require("./qni_dev_run");
const { DEV_ROOT } = require("./qni_dev_cell");
const { resolvedDestination } = require("./qni_dev_preflight");
const { validateBindings } = require("./qni_pilot_environment");
const { writeNewJson } = require("./qni_durable_json");
const {
  authRelative,
  fixedHome,
  guestCommand,
  guestRepo,
  privilegedOuter,
  recover,
} = require("./qni_dev_sandbox_trial");
const {
  cellTimeout,
  checkEvidenceRoot,
  evidenceRoot,
  getVercelSdk,
  imageFile,
  restoreImage,
  verifyImage,
} = require("./qni_dev_sandbox_image");

const remoteAuth = path.join(fixedHome, authRelative);
const driver = path.join(guestRepo, "scripts/qni_dev_cell.js");
const trial = path.join(guestRepo, "scripts/qni_dev_sandbox_trial.js");
const infra = new Set([
  "auth_error",
  "identity_error",
  "transport_error",
  "quota_error",
  "unexpected_recovery",
]);
const cellName = ({ arm, effort, taskId }) =>
  arm + "-" + effort + "-" + taskId.replace(/\//g, "__");
const readJson = (file) => JSON.parse(fs.readFileSync(file, "utf8"));
const save = (dir, file, value) => writeNewJson(path.join(dir, file), value);
const has = (dir, file) => fs.existsSync(path.join(dir, file));

function parse(argv) {
  const at = argv.indexOf("--parallel");
  assert(
    at === argv.lastIndexOf("--parallel"),
    "--parallel は1回だけ指定してください"
  );
  const localArgs = [...argv];
  const parallel = at === -1 ? 2 : Number(localArgs.splice(at, 2)[1]);
  const options = parseLocal(localArgs);
  assert(Number.isSafeInteger(options.rep), "--rep が大きすぎます");
  assert(
    Number.isInteger(parallel) && parallel >= 1 && parallel <= 10,
    "--parallel は1〜10を指定してください"
  );
  assert(
    /^[a-z0-9][a-z0-9-]*$/.test(options.variant) &&
      has(
        path.join(__dirname, "qni_dev_variants", options.variant),
        "variant.json"
      ),
    "未知の変種です"
  );
  assert(
    options.arms.every((x) => ["qni-assisted", "no-tools"].includes(x)) &&
      new Set(options.arms).size === options.arms.length,
    "--arms を確認してください"
  );
  assert(
    options.efforts.every((x) =>
      ["off", "minimal", "low", "medium", "high", "xhigh"].includes(x)
    ) && new Set(options.efforts).size === options.efforts.length,
    "--efforts を確認してください"
  );
  assert(
    options.max === undefined ||
      (Number.isSafeInteger(options.max) && options.max > 0),
    "--max は正の整数を指定してください"
  );
  assert(
    options.split !== "test" || options.finalTest,
    "test 分割には --final-test が必要です"
  );
  return { ...options, parallel };
}

function safeDirectory(directory) {
  assert.equal(
    resolvedDestination(directory),
    path.join(
      resolvedDestination(evidenceRoot),
      path.relative(evidenceRoot, directory)
    ),
    "証跡の保存先が別の場所を指しています"
  );
  fs.mkdirSync(directory, { recursive: true, mode: 0o700 });
  // Persist the directory entry before an attempt can admit model requests.
  const fd = fs.openSync(path.dirname(directory), "r");
  try {
    fs.fsyncSync(fd);
  } finally {
    fs.closeSync(fd);
  }
}

function holdLock(root) {
  const lockPath = path.join(root, "runner.lock");
  const fd = fs.openSync(
    lockPath,
    fs.constants.O_CREAT | fs.constants.O_RDWR | fs.constants.O_NOFOLLOW,
    0o600
  );
  // flock on an inherited descriptor is held until the Node process closes it.
  const result = spawnSync("/usr/bin/flock", ["--nonblock", "3"], {
    stdio: ["ignore", "ignore", "ignore", fd],
  });
  if (result.status !== 0) {
    fs.closeSync(fd);
    throw new Error("別の Sandbox ランナーが実行中か、flock が使えません");
  }
  return fd;
}

async function cleanSession(session) {
  if (["stopped", "failed", "aborted"].includes(session.status))
    return { sessionStopped: true, authRemoved: null };
  let authRemoved = false;
  try {
    const command = await session.runCommand("/usr/bin/rm", ["-f", remoteAuth]);
    authRemoved = command.exitCode === 0;
  } catch {}
  for (let retry = 0; retry < 3; retry++) {
    try {
      await session.stop();
      return { sessionStopped: true, authRemoved };
    } catch {}
  }
  return { sessionStopped: false, authRemoved };
}

function priorAttempts(attempts) {
  return fs
    .readdirSync(attempts, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => path.join(attempts, entry.name))
    .filter((dir) => has(dir, "vm.json"))
    .map((dir) => ({ dir, ...readJson(path.join(dir, "vm.json")) }));
}

function publishRecovered(attempt, cellDir) {
  const evidence = path.join(attempt, "evidence");
  if (!has(evidence, "result.json") || fs.existsSync(cellDir)) return false;
  fs.renameSync(evidence, cellDir);
  return true;
}

async function recoverAttempt(session, node, request, dir) {
  const evidence = path.join(dir, "evidence");
  if (fs.existsSync(evidence)) return evidence;
  const remoteCell = path.join(
    DEV_ROOT,
    request.variant,
    "rep" + request.rep,
    "cells",
    cellName(request)
  );
  await recover(session, remoteCell, evidence, node, trial);
  return evidence;
}

async function reapPrevious(attempt, node) {
  if (has(attempt.dir, "cleanup.json")) return;
  const { sdk, credentials } = getVercelSdk(60000);
  let cleaned;
  try {
    const sandbox = await sdk.Sandbox.get({
      ...credentials,
      name: attempt.sandboxName,
      resume: false,
    });
    const session = sandbox.currentSession();
    if (session.status === "running" && has(attempt.dir, "launched.json")) {
      const request = readJson(path.join(attempt.dir, "launched.json"));
      await recoverAttempt(session, node, request, attempt.dir).catch(() => {});
    }
    cleaned = await cleanSession(session);
  } catch (error) {
    if ((error.statusCode ?? error.response?.status) !== 404) throw error;
    cleaned = { sessionStopped: true, authRemoved: null };
  }
  assert(cleaned.sessionStopped, "前回の Sandbox の停止を確認できませんでした");
  save(attempt.dir, "cleanup.json", cleaned);
}

function resumeState(attempts, cellDir) {
  if (has(cellDir, "result.json")) return "completed";
  for (const { dir } of attempts) {
    if (publishRecovered(dir, cellDir)) return "completed";
    if (has(dir, "launched.json")) return "delivery-unknown";
  }
  return "pending";
}

async function runCell({
  c,
  options,
  manifest,
  attempts,
  cells,
  authFile,
  stopped,
}) {
  const name = cellName(c);
  const suffix = randomUUID();
  const dir = path.join(attempts, name + ".interrupted-" + suffix);
  safeDirectory(dir);
  const record = {
    cell: name,
    sandboxName: "qni-dev-" + suffix,
    snapshotId: manifest.snapshotId,
  };
  save(dir, "vm.json", record);
  const start = performance.now();
  const timings = {};
  let session;
  let cleaned;
  let failure = null;
  let result;
  let request;
  try {
    const sandbox = await restoreImage(manifest, record.sandboxName);
    session = sandbox.currentSession();
    timings.startupMs = Math.round(performance.now() - start);
    const preparation = performance.now();
    await verifyImage(session, manifest);
    if (!stopped()) {
      await session.update({
        networkPolicy: { allow: ["chatgpt.com", "auth.openai.com"] },
      });
      const auth = fs.readFileSync(authFile);
      try {
        await session.writeFiles([
          { path: remoteAuth, content: auth, mode: 0o600 },
        ]);
      } finally {
        auth.fill(0);
      }
    }
    timings.preparationMs = Math.round(performance.now() - preparation);
    if (!stopped()) {
      const execution = performance.now();
      request = { ...c, variant: options.variant, rep: options.rep };
      // Once this record exists, a crash or an ambiguous response cannot cause a new dispatch.
      save(dir, "launched.json", { ...request, at: new Date().toISOString() });
      const command = await session.runCommand(
        guestCommand(manifest.node, privilegedOuter, driver, [
          JSON.stringify(request),
        ])
      );
      timings.executionMs = Math.round(performance.now() - execution);
      const recovery = performance.now();
      const evidence = await recoverAttempt(
        session,
        manifest.node,
        request,
        dir
      );
      timings.recoveryMs = Math.round(performance.now() - recovery);
      if (has(evidence, "result.json")) {
        const {
          kind,
          answerKind,
          failure,
          modelRequests,
          observedReportedTotals,
        } = readJson(path.join(evidence, "result.json"));
        result = {
          kind,
          answerKind,
          failure,
          modelRequests,
          observedReportedTotals,
        };
      } else failure = "transport_error";
      record.commandExit = command.exitCode;
    }
  } catch (error) {
    failure =
      (error.statusCode ?? error.response?.status) === 401
        ? "auth_error"
        : "transport_error";
    if (session && request)
      await recoverAttempt(session, manifest.node, request, dir).catch(
        () => {}
      );
  } finally {
    if (session) {
      cleaned = await cleanSession(session);
      if (cleaned.sessionStopped) save(dir, "cleanup.json", cleaned);
    } else {
      await reapPrevious({ ...record, dir }, manifest.node).catch(() => {});
      if (has(dir, "cleanup.json"))
        cleaned = readJson(path.join(dir, "cleanup.json"));
    }
    if (cleaned?.sessionStopped) publishRecovered(dir, path.join(cells, name));
    const outcome = {
      ...record,
      timings,
      ...(result ?? {}),
      failure: failure ?? result?.failure ?? null,
      cleaned,
      sessionDurationMs: session?.duration,
    };
    save(dir, "outcome.json", outcome);
  }
  return {
    failure: failure ?? result?.failure,
    kind: result?.kind,
    cleanupNeeded: !cleaned?.sessionStopped,
    name,
    timings,
  };
}

const studyConditions = [
  { variant: "two-stage-check-v1", arm: "qni-assisted" },
  { variant: "two-stage-v1", arm: "qni-assisted" },
  { variant: "baseline", arm: "no-tools" },
];
const studyOrders = [
  [0, 1, 2],
  [0, 2, 1],
  [1, 0, 2],
  [1, 2, 0],
  [2, 0, 1],
  [2, 1, 0],
];
function checkStudy(
  options,
  candidate = studyConditions[0].variant,
  control = studyConditions[1].variant
) {
  assert.equal(options.split, "dev");
  assert.deepEqual(options.efforts, ["off", "low", "medium"]);
  assert.deepEqual(options.arms, ["no-tools"]);
  assert.equal(options.variant, "baseline");
  assert.equal(options.parallel, 2);
  assert.equal(options.max, undefined);
  assert([0, 1].includes(options.rep));
  const indices = new Map();
  return plan(options).map((cell) => {
    const index = indices.get(cell.effort) ?? 0;
    indices.set(cell.effort, index + 1);
    return studyOrders[index % studyOrders.length].map((condition) => {
      const { variant, arm } = studyConditions[condition];
      return {
        c: { ...cell, arm },
        options: {
          ...options,
          variant: [candidate, control, variant][condition],
          arms: [arm],
        },
      };
    });
  });
}

async function prepareSelection(options, manifest) {
  const variant = path.join(evidenceRoot, options.variant);
  const rep = path.join(variant, "rep" + options.rep);
  const attempts = path.join(rep, "attempts");
  const cells = path.join(rep, "cells");
  for (const dir of [variant, rep, attempts, cells]) safeDirectory(dir);
  if (options.split === "test") {
    const marker = path.join(variant, "final-test.json");
    if (!fs.existsSync(marker)) writeNewJson(marker, { rep: options.rep });
    assert.equal(
      readJson(marker).rep,
      options.rep,
      "この変種の test 分割は別の反復で使用済みです"
    );
  }
  if (!has(rep, "run.json"))
    save(rep, "run.json", {
      split: options.split,
      imageSha256: manifest.sha256,
    });
  const run = readJson(path.join(rep, "run.json"));
  assert.equal(options.split, run.split, "同じ反復番号で分割を変更できません");
  assert.equal(
    manifest.sha256,
    run.imageSha256,
    "同じ反復番号で固定イメージを変更できません"
  );
  const previous = priorAttempts(attempts);
  for (const entry of previous) await reapPrevious(entry, manifest.node);
  return { attempts, cells, previous };
}

async function main(argv) {
  const studyModes = {
    "--check-study": ["dev-loop-sandbox-20261126-check"],
    "--check-required-study": [
      "dev-loop-sandbox-20261126-check-required",
      "two-stage-check-required-v1",
    ],
    "--check-required-v2-study": [
      "dev-loop-sandbox-20261127-check-required-v2",
      "two-stage-check-required-v2",
      "two-stage-check-required-v1",
    ],
  };
  const study = Object.hasOwn(studyModes, argv[0]) ? studyModes[argv[0]] : null;
  const options = parse(
    study
      ? ["--variant", "baseline", "--arms", "no-tools", ...argv.slice(1)]
      : argv
  );
  const groups = study
    ? checkStudy(options, study[1], study[2])
    : plan(options)
        .slice(0, options.max)
        .map((c) => [{ c, options }]);
  const studyOrder =
    study &&
    groups.map((group) =>
      group.map(({ c, options: o }) => ({ ...c, variant: o.variant }))
    );
  if (options.dryRun) {
    if (study) console.log(JSON.stringify(studyOrder));
    else for (const [{ c }] of groups) console.log(cellName(c));
    console.log("cells: " + groups.flat().length);
    return;
  }
  if (study) assert.equal(path.basename(evidenceRoot), study[0]);
  checkEvidenceRoot();
  getVercelSdk(cellTimeout + 60000);
  const manifest = readJson(imageFile);
  assert(
    manifest.snapshotId &&
      /^[a-f0-9]{64}$/.test(manifest.sha256) &&
      Date.parse(manifest.expiresAt) > Date.now(),
    "固定イメージの記録が無効か期限切れです"
  );
  const authFile = path.join(os.homedir(), authRelative);
  validateBindings({ pi: authFile });
  process.umask(0o077);
  fs.mkdirSync(evidenceRoot, { recursive: true, mode: 0o700 });
  const lock = holdLock(evidenceRoot);
  let signal = null;
  const interrupt = () => {
    signal ??= 130;
  };
  const terminate = () => {
    signal ??= 143;
  };
  process.on("SIGINT", interrupt);
  process.on("SIGTERM", terminate);
  try {
    if (study) {
      assert.match(manifest.checkDistSha256 ?? "", /^[a-f0-9]{64}$/);
      if (study[2])
        assert.match(manifest.checkV2DistSha256 ?? "", /^[a-f0-9]{64}$/);
      const orderFile = "check-study-rep" + options.rep + "-order.json";
      if (!has(evidenceRoot, orderFile))
        save(evidenceRoot, orderFile, studyOrder);
      assert.deepEqual(
        readJson(path.join(evidenceRoot, orderFile)),
        studyOrder
      );
    }
    const histories = new Map();
    for (const group of groups) {
      for (const entry of group) {
        const variant = entry.options.variant;
        if (!histories.has(variant))
          histories.set(
            variant,
            await prepareSelection(entry.options, manifest)
          );
      }
    }
    const waiting = [];
    for (const group of groups) {
      const pending = [];
      for (const entry of group) {
        const { c, options } = entry;
        const { previous, attempts, cells } = histories.get(options.variant);
        const name = cellName(c);
        const state = resumeState(
          previous.filter((item) => item.cell === name),
          path.join(cells, name)
        );
        if (state === "pending") pending.push({ ...entry, attempts, cells });
        else
          console.log(
            JSON.stringify({
              variant: options.variant,
              cell: name,
              skipped: state,
            })
          );
      }
      if (pending.length) waiting.push(pending);
    }
    let consecutive = 0;
    let stoppedForErrors = false;
    const stopped = () => Boolean(signal || stoppedForErrors);
    async function worker() {
      while (waiting.length && !stopped()) {
        // Each worker takes a whole matched group, preserving its runtime order.
        for (const entry of waiting.shift()) {
          if (stopped()) break;
          getVercelSdk(cellTimeout + 60000);
          const outcome = await runCell({
            ...entry,
            manifest,
            authFile,
            stopped,
          });
          console.log(
            JSON.stringify({ variant: entry.options.variant, ...outcome })
          );
          consecutive =
            infra.has(outcome.failure) || infra.has(outcome.kind)
              ? consecutive + 1
              : 0;
          if (consecutive >= 3 || outcome.cleanupNeeded)
            stoppedForErrors = true;
        }
      }
    }
    // Wait for every in-flight worker to recover its evidence and stop its VM on interruption.
    const workers = await Promise.allSettled(
      Array.from({ length: options.parallel }, async () => {
        try {
          await worker();
        } catch (error) {
          stoppedForErrors = true;
          throw error;
        }
      })
    );
    const rejected = workers.find((entry) => entry.status === "rejected");
    if (rejected) throw rejected.reason;
    if (signal) {
      console.log("中断を受け付け、実行中の評価単位の回収と後始末を待ちました");
      process.exitCode = signal;
    } else if (stoppedForErrors) {
      console.error(
        "インフラ障害が連続したか Sandbox の停止を確認できないため配布を停止しました"
      );
      process.exitCode = 2;
    }
  } finally {
    process.off("SIGINT", interrupt);
    process.off("SIGTERM", terminate);
    fs.closeSync(lock);
  }
}

if (require.main === module)
  main(process.argv.slice(2)).catch((error) => {
    console.error(
      error instanceof assert.AssertionError
        ? error.message
        : "Sandbox ランナーを停止しました。実行記録を確認してください。"
    );
    process.exitCode = 1;
  });

module.exports = { holdLock, parse, resumeState, checkStudy };
