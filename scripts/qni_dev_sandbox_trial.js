// One-cell Vercel Sandbox prototype. The guest runs the existing driver unchanged.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");
const { execFileSync } = require("node:child_process");

const root = path.resolve(__dirname, "..");
const fixedHome = "/home/yasuhito";
const guestRepo = fixedHome + "/qni";
const guestTemp = "/tmp/qni-dev-trial";
const authRelative = ".pi/agent/auth.json";
const trialName = "dev-loop-sandbox-trial";
const image = "vercel/sandbox/arch:latest";
const cellName = "qni-assisted-medium-preparing-states__all-bell-states-2";
const opts = (rep) => ({
  arm: "qni-assisted",
  effort: "medium",
  taskId: "preparing-states/all-bell-states-2",
  rep,
  variant: "baseline",
});
const cellRoute = (rep) => "baseline/rep" + rep + "/cells/" + cellName;
const timeout = ["/usr/bin/timeout", "--signal=KILL", "330s"];
const pidMount = [
  "--mount",
  "--pid",
  "--fork",
  "--mount-proc",
  "--kill-child=SIGKILL",
];
const namespaces = [
  "/usr/bin/unshare",
  "--user",
  "--map-current-user",
  ...pidMount,
];
const dropAmbient = [
  "/usr/bin/setpriv",
  "--ambient-caps=-all",
  "--inh-caps=-all",
  "--",
];

function namespaceError(stderr) {
  return (
    [
      "Operation not permitted",
      "Permission denied",
      "No such file or directory",
      "Invalid argument",
      "Unexpected capabilities",
    ].find((text) => stderr.includes(text)) ?? null
  );
}

function checkedLocal(cmd, args, options = {}) {
  return execFileSync(cmd, args, { stdio: "pipe", cwd: root, ...options });
}

function prepare(
  staging,
  rep,
  { allTasks = false, checkDist, checkV2Dist, sourceTree = "HEAD" } = {}
) {
  const { DEV_ROOT, V8_PLAN } = require("./qni_dev_cell");
  const { verifyPins } = require("./qni_dev_preflight");
  const { treeHash } = require("./qni_assistance_pilot");
  const { SDK } = require("./qni_paired_cell");
  const plan = JSON.parse(fs.readFileSync(path.join(V8_PLAN, "plan.json")));
  const pins = plan.environmentPins;
  const dist = path.resolve(process.env.QNI_TRIAL_DIST ?? root + "/dist");
  assert(
    fs.existsSync(dist) && treeHash(dist) === pins.compiledTreeSha256,
    "QNI_TRIAL_DIST must point to an existing dist with the v8 pinned hash"
  );
  verifyPins(plan, { dist });
  const repo = staging + "/qni";
  fs.mkdirSync(repo);
  const archive = staging + "/repo.tar";
  assert(/^(?:HEAD|[a-f0-9]{40})$/.test(sourceTree), "invalid archive tree");
  checkedLocal("git", ["archive", "-o", archive, sourceTree]);
  checkedLocal("tar", ["-xf", archive, "-C", repo]);
  fs.unlinkSync(archive);
  fs.copyFileSync(__filename, repo + "/scripts/" + path.basename(__filename));

  const copy = (source, destination) => {
    fs.mkdirSync(path.dirname(destination), { recursive: true });
    checkedLocal("cp", ["-a", "--reflink=auto", "--", source, destination]);
  };
  const copyPinned = (source) => {
    assert(source.startsWith(fixedHome + "/"));
    copy(source, staging + source.slice(fixedHome.length));
  };
  copy(dist, repo + "/dist");
  if (checkDist) copy(checkDist, repo + "/dist-check");
  if (checkV2Dist) copy(checkV2Dist, repo + "/dist-check-v2");
  copy(root + "/node_modules", repo + "/node_modules");
  const symbolic = process.env.QNI_TRIAL_SYMBOLIC ?? root + "/.python-symbolic";
  const symbolicPackages = "lib/python3.14/site-packages";
  for (const file of [
    "pyvenv.cfg",
    symbolicPackages + "/mpmath",
    symbolicPackages + "/sympy",
  ])
    copy(path.join(symbolic, file), repo + "/.python-symbolic/" + file);
  copyPinned(pins.nodeBinary);
  copyPinned(pins.bridgePackage);
  copyPinned(pins.bridgeDependencyRoot);
  copyPinned(SDK.slice(0, SDK.indexOf("/node_modules/")) + "/node_modules");
  const task = plan.tasks.find((entry) => entry.taskId === opts(rep).taskId);
  assert(task, "trial task missing from plan");
  const planFiles = new Set(["plan.json", "qni-tool.json"]);
  for (const entry of allTasks ? plan.tasks : [task]) {
    planFiles.add(entry.systemFile);
    for (const arm of allTasks
      ? Object.keys(entry.armUserFiles)
      : [opts(rep).arm])
      planFiles.add(entry.armUserFiles[arm]);
  }
  for (const file of planFiles) copyPinned(path.join(V8_PLAN, file));

  return {
    node: pins.nodeBinary,
    remoteCell: path.join(DEV_ROOT, cellRoute(rep)),
  };
}

async function runRemote(session, cmd, args, options) {
  return session.runCommand({ cmd, args, ...options });
}

async function requireRemote(session, label, cmd, args, options) {
  const result = await runRemote(session, cmd, args, options);
  if (result.exitCode !== 0) {
    const error = new Error("guest command failed");
    error.guestFailure = { label, exitCode: result.exitCode };
    if (label === "runtime pins and inner Bubblewrap probe") {
      const code = (await result.stderr()).match(
        /^QNI_TRIAL_PROBE ([-\w ]+)$/m
      )?.[1];
      if (code) error.guestFailure.probe = code;
    }
    throw error;
  }
}

async function upload(session, bundle) {
  const chunkSize = 8 * 1024 * 1024;
  const file = fs.openSync(bundle, "r");
  const parts = [];
  try {
    for (let pos = 0; pos < fs.fstatSync(file).size; pos += chunkSize) {
      const buffer = Buffer.alloc(chunkSize);
      const size = fs.readSync(file, buffer, 0, chunkSize, pos);
      assert(size > 0, "bundle ended early");
      const part = guestTemp + "/bundle-" + parts.length;
      await session.writeFiles([
        { path: part, content: buffer.subarray(0, size), mode: 0o600 },
      ]);
      parts.push(part);
    }
  } finally {
    fs.closeSync(file);
  }
  await requireRemote(session, "bundle extraction", "/usr/bin/bash", [
    "-o",
    "pipefail",
    "-c",
    'cat -- "$@" | tar -xzf - --no-same-owner -C /home/yasuhito && rm -- "$@"',
    "qni-trial",
    ...parts,
  ]);
}

async function installRuntime(session, bundle) {
  await requireRemote(session, "guest directories", "/usr/bin/bash", [
    "-euc",
    'test "$(uname -m)" = x86_64 && sudo install -d -m 700 -o "$(id -u)" -g "$(id -g)" /home/yasuhito && install -d -m 700 "$1"',
    "qni-trial",
    guestTemp,
  ]);
  await requireRemote(
    session,
    "Arch packages",
    "/usr/bin/bash",
    [
      "-euc",
      "echo 'Server = https://geo.mirror.pkgbuild.com/$repo/os/$arch' > /etc/pacman.d/mirrorlist && pacman -Syu --noconfirm --needed bubblewrap python libatomic brotli bzip2 expat libffi gcc-libs gdbm xz mpdecimal ncurses readline sqlite openssl util-linux-libs zlib zstd",
    ],
    { sudo: true }
  );
  await upload(session, bundle);
}

function guestCommand(node, prefix, file, args) {
  const [cmd, ...limit] = timeout;
  return {
    cmd,
    args: [
      ...limit,
      ...prefix,
      "/usr/bin/env",
      "-i",
      "PATH=" + path.dirname(node) + ":/usr/bin:/bin",
      "HOME=" + fixedHome,
      "LANG=C.UTF-8",
      node,
      file,
      ...args,
    ],
    cwd: guestRepo,
  };
}

async function recover(session, remoteCell, localCell, node, guestScript) {
  const manifest = await runRemote(session, node, [
    guestScript,
    "--guest-list",
    remoteCell,
  ]);
  if (manifest.exitCode === 4) return false;
  assert.equal(manifest.exitCode, 0, "cannot enumerate cell evidence");
  const entries = JSON.parse(await manifest.stdout());
  assert(
    Array.isArray(entries) && entries.length <= 4096,
    "invalid evidence manifest"
  );
  fs.mkdirSync(localCell, { mode: 0o700 });
  for (const { name, directory } of entries) {
    assert(
      typeof name === "string" &&
        name
          .split("/")
          .every(
            (part) =>
              /^[a-zA-Z0-9_.-]+$/.test(part) && ![".", ".."].includes(part)
          ) &&
        typeof directory === "boolean",
      "unsafe item in evidence manifest"
    );
    const destination = path.join(localCell, name);
    if (directory) fs.mkdirSync(destination, { mode: 0o700 });
    else {
      // Stage each file beneath the private cell directory before publishing it.
      const temporary = destination + ".download";
      assert(
        await session.downloadFile(
          { path: path.join(remoteCell, name) },
          { path: temporary }
        ),
        "missing remote evidence"
      );
      fs.chmodSync(temporary, 0o600);
      fs.renameSync(temporary, destination);
    }
  }
  return true;
}

function guestList(directory) {
  if (!fs.existsSync(directory)) {
    process.exitCode = 4;
    return;
  }
  const entries = [];
  function visit(prefix) {
    for (const entry of fs.readdirSync(path.join(directory, prefix), {
      withFileTypes: true,
    })) {
      const name = path.join(prefix, entry.name);
      assert(
        entry.isDirectory() || entry.isFile(),
        "unexpected evidence file type"
      );
      entries.push({ name, directory: entry.isDirectory() });
      if (entry.isDirectory()) visit(name);
    }
  }
  visit("");
  // Publish the completion marker only after the rest of the evidence.
  entries.sort(
    (a, b) =>
      Number(a.name === "result.json") - Number(b.name === "result.json")
  );
  process.stdout.write(JSON.stringify(entries));
}

async function guestCheck(checkState = false, checkV2 = false) {
  assert.equal(process.version, "v26.12.1");
  const { verifyPins } = require("./qni_dev_preflight");
  const { V8_PLAN } = require("./qni_dev_cell");
  try {
    verifyPins(JSON.parse(fs.readFileSync(path.join(V8_PLAN, "plan.json"))));
  } catch {
    process.stderr.write("QNI_TRIAL_PROBE pinned runtime mismatch\n");
    process.exitCode = 1;
    return;
  }
  const { classifyTool, runQni } = require("./qni_native_tool");
  const work = fs.mkdtempSync(path.join(os.tmpdir(), "qni-trial-workspace-"));
  try {
    const runtime = {
      compiled: root + "/dist",
      modules: root + "/node_modules",
      package: root + "/package.json",
    };
    for (const args of [
      ["add", "H", "--qubit", "0", "--step", "0"],
      ["run", "--symbolic"],
    ]) {
      const result = await runQni(runtime, work, args);
      if (result.code !== 0 || !result.ownedPidNamespaceEnded) {
        const reason = namespaceError(result.stderr) ?? "no known OS error";
        process.stderr.write(
          "QNI_TRIAL_PROBE " +
            args[0] +
            " " +
            classifyTool(result, null, args) +
            " " +
            reason +
            "\n"
        );
      }
      assert.equal(result.code, 0, "native qni probe failed");
      assert.equal(
        result.ownedPidNamespaceEnded,
        true,
        "native qni namespace cleanup unconfirmed"
      );
    }
    if (checkState) {
      const { runCheck } = require("./qni_dev_check_tool");
      const checkRuntime = { ...runtime, compiled: root + "/dist-check" };
      const args = ["check", "state", "--target", "|0>"];
      const bytes = fs.readFileSync(path.join(work, "circuit.json"));
      const result = await runCheck(checkRuntime, work, args);
      assert.equal(
        classifyTool(result, null, args),
        "tool_success",
        "check probe failed"
      );
      assert.equal(result.check.status, "mismatch");
      assert.deepEqual(fs.readFileSync(path.join(work, "circuit.json")), bytes);
      const rejected = await runCheck(checkRuntime, work, [
        "check",
        "state",
        "--target",
        "2|0>",
      ]);
      assert.equal(classifyTool(rejected, null, args), "ordinary_tool_error");
      assert.equal(rejected.check.code, "invalid_target_norm");
    }
    if (checkV2) {
      const { runCheck } = require("./qni_dev_check_tool");
      const args = ["check", "state", "--target", "1/√2|0⟩ + 1/√2|1⟩"];
      const bytes = fs.readFileSync(path.join(work, "circuit.json"));
      const v1 = await runCheck(
        { ...runtime, compiled: root + "/dist-check" },
        work,
        args
      );
      assert.equal(classifyTool(v1, null, args), "ordinary_tool_error");
      const v2 = await runCheck(
        { ...runtime, compiled: root + "/dist-check-v2" },
        work,
        args,
        undefined,
        { extended: true }
      );
      assert.equal(classifyTool(v2, null, args), "tool_success");
      assert.equal(v2.check.status, "match");
      assert.deepEqual(fs.readFileSync(path.join(work, "circuit.json")), bytes);
    }
  } finally {
    fs.rmSync(work, { recursive: true, force: true });
  }
}

async function main() {
  const [repArg, flag] = process.argv.slice(2);
  if (repArg === "--guest-check")
    return guestCheck(
      ["check-state", "check-state-v2"].includes(flag),
      flag === "check-state-v2"
    );
  if (repArg === "--guest-list") return guestList(flag);
  const rep = Number(repArg);
  assert(
    (process.argv.length === 3 ||
      (process.argv.length === 4 && flag === "--prepare-only")) &&
      /^\d+$/.test(repArg) &&
      Number.isSafeInteger(rep),
    "usage: node scripts/qni_dev_sandbox_trial.js REP [--prepare-only]"
  );
  const prepareOnly = flag === "--prepare-only";
  const home = os.homedir();
  const evidence = path.join(home, ".local/share/qni-evidence");
  const trial = path.join(evidence, trialName);
  const { resolvedDestination } = require("./qni_dev_preflight");
  assert.equal(
    resolvedDestination(trial),
    path.join(resolvedDestination(evidence), trialName),
    "unsafe trial destination"
  );
  const repDir = path.join(trial, "baseline", "rep" + rep);
  assert.equal(
    resolvedDestination(repDir),
    path.join(resolvedDestination(trial), "baseline", "rep" + rep),
    "unsafe repetition destination"
  );

  const scratch = fs.mkdtempSync(path.join(os.tmpdir(), "qni-dev-sandbox-"));
  const staging = scratch + "/home";
  fs.mkdirSync(staging);
  const timings = {};
  let session;
  let authUploadAttempted = false;
  let run;
  let stage = "local preparation";
  let failed = false;
  let start = performance.now();
  try {
    const { node, remoteCell } = prepare(staging, rep);
    const bundle = scratch + "/runtime.tar.gz";
    checkedLocal("tar", [
      "-czf",
      bundle,
      "-C",
      staging,
      ...fs.readdirSync(staging),
    ]);
    timings.localPreparationMs = Math.round(performance.now() - start);
    const bundleBytes = fs.statSync(bundle).size;
    if (prepareOnly) {
      console.log(JSON.stringify({ bundleBytes, timings }));
      return;
    }

    const piAuth = path.join(home, authRelative);
    require("./qni_pilot_environment").validateBindings({ pi: piAuth });
    const {
      VERCEL_TOKEN,
      VERCEL_PROJECT_ID,
      VERCEL_TEAM_ID,
      VERCEL_OIDC_TOKEN,
    } = process.env;
    const credentials =
      VERCEL_TOKEN && VERCEL_PROJECT_ID && VERCEL_TEAM_ID
        ? {
            token: VERCEL_TOKEN,
            projectId: VERCEL_PROJECT_ID,
            teamId: VERCEL_TEAM_ID,
          }
        : {};
    assert(
      credentials.token || VERCEL_OIDC_TOKEN,
      "Vercel credentials required"
    );
    // Prevent interactive device sign-in if the supplied OIDC token is invalid.
    process.env.CI = "1";
    const sdkPath = process.env.QNI_TRIAL_SANDBOX_SDK ?? "@vercel/sandbox";
    const { Sandbox } = require(sdkPath);
    fs.mkdirSync(path.dirname(repDir), { recursive: true, mode: 0o700 });
    fs.mkdirSync(repDir, { mode: 0o700 });
    run = { timings, image, bundleBytes, rep, vcpus: 1, region: "iad1" };
    stage = "startup";
    start = performance.now();
    const sandbox = await Sandbox.create({
      ...credentials,
      image,
      region: run.region,
      persistent: false,
      resources: { vcpus: run.vcpus },
      timeout: 15 * 60 * 1000,
      networkPolicy: {
        allow: {
          "chatgpt.com": [],
          "auth.openai.com": [],
          "geo.mirror.pkgbuild.com": [],
          "archlinux.org": [],
        },
      },
    });
    session = sandbox.currentSession();
    timings.startupMs = Math.round(performance.now() - start);
    run.sandboxName = sandbox.name;

    stage = "remote preparation";
    start = performance.now();
    await installRuntime(session, bundle);
    const guestScript = guestRepo + "/scripts/" + path.basename(__filename);
    const guestDriver = guestRepo + "/scripts/qni_dev_cell.js";
    const env = [
      "/usr/bin/env",
      "-i",
      "PATH=" + path.dirname(node) + ":/usr/bin:/bin",
      "HOME=" + fixedHome,
      "LANG=C.UTF-8",
    ];
    const launch = (prefix, file, argument) => [
      ...timeout,
      ...prefix,
      ...env,
      node,
      file,
      argument,
    ];
    const probe = await runRemote(session, timeout[0], [
      ...timeout.slice(1),
      ...namespaces,
      "/usr/bin/true",
    ]);
    run.unshareProbeExit = probe.exitCode;
    run.unshareProbeError = namespaceError(await probe.stderr());
    let prefix;
    run.innerProbes = [];
    const isolationOptions = [
      ...(probe.exitCode === 0 ? [["unshare", namespaces]] : []),
      ["pid-mount-unshare", ["/usr/bin/unshare", ...pidMount, ...dropAmbient]],
      ["dedicated-microvm", dropAmbient],
    ];
    for (const [isolation, args] of isolationOptions) {
      const [cmd, ...checkArgs] = launch(args, guestScript, "--guest-check");
      try {
        await requireRemote(
          session,
          "runtime pins and inner Bubblewrap probe",
          cmd,
          checkArgs,
          { cwd: guestRepo }
        );
        run.outerIsolation = isolation;
        prefix = args;
        break;
      } catch (error) {
        if (!error.guestFailure) throw error;
        run.innerProbes.push({ isolation, ...error.guestFailure });
      }
    }
    assert(prefix, "no launch mode preserved inner Bubblewrap");
    await session.update({
      networkPolicy: { allow: { "chatgpt.com": [], "auth.openai.com": [] } },
    });
    const auth = fs.readFileSync(piAuth);
    try {
      authUploadAttempted = true;
      await session.writeFiles([
        { path: fixedHome + "/" + authRelative, content: auth, mode: 0o600 },
      ]);
    } finally {
      auth.fill(0);
    }
    timings.remotePreparationMs = Math.round(performance.now() - start);

    stage = "cell execution";
    start = performance.now();
    const [cmd, ...args] = launch(
      prefix,
      guestDriver,
      JSON.stringify(opts(rep))
    );
    const cell = await runRemote(session, cmd, args, { cwd: guestRepo });
    timings.executionMs = Math.round(performance.now() - start);
    run.exitCode = cell.exitCode;

    stage = "evidence recovery";
    start = performance.now();
    const cells = path.join(repDir, "cells");
    fs.mkdirSync(cells, { mode: 0o700 });
    const localCell = path.join(cells, cellName);
    await recover(session, remoteCell, localCell, node, guestScript);
    timings.recoveryMs = Math.round(performance.now() - start);
    run.evidence = localCell;
    const resultFile = path.join(localCell, "result.json");
    assert(fs.existsSync(resultFile), "evaluation did not write result.json");
    const { failure, kind, answerKind, modelRequests, observedReportedTotals } =
      JSON.parse(fs.readFileSync(resultFile));
    Object.assign(run, {
      failure,
      kind,
      answerKind,
      modelRequests,
      observedReportedTotals,
    });
    assert(
      cell.exitCode === 0 && !failure && modelRequests > 0,
      "cell did not complete a live evaluation"
    );
  } catch (error) {
    failed = true;
    // API errors can embed request bodies or headers. Never print those errors.
    if (run) run.failedStage = stage;
    if (run && error.guestFailure) run.guestFailure = error.guestFailure;
    if (run && stage === "remote preparation")
      timings.remotePreparationMs = Math.round(performance.now() - start);
    if (!run) throw error;
  } finally {
    if (session) {
      if (authUploadAttempted) {
        try {
          const removal = await session.runCommand("/usr/bin/rm", [
            "-f",
            fixedHome + "/" + authRelative,
          ]);
          run.guestAuthRemoved = removal.exitCode === 0;
        } catch {
          run.guestAuthRemoved = false;
        }
      }
      try {
        await session.stop();
        run.sessionStopped = true;
        run.sessionDurationMs = session.duration;
      } catch {
        run.sessionStopped = false;
        failed = true;
      }
    }
    if (run) {
      fs.writeFileSync(
        path.join(repDir, "sandbox-trial.json"),
        JSON.stringify(run, null, 2) + "\n",
        { mode: 0o600, flag: "wx" }
      );
      console.log(JSON.stringify(run));
    }
    fs.rmSync(scratch, { recursive: true, force: true });
  }
  if (failed) process.exitCode = 1;
}

if (require.main === module)
  main().catch((error) => {
    console.error(
      error instanceof assert.AssertionError
        ? error.message
        : "Sandbox trial setup failed; sensitive error text omitted."
    );
    process.exitCode = 1;
  });

module.exports = {
  authRelative,
  checkedLocal,
  fixedHome,
  guestCommand,
  guestRepo,
  installRuntime,
  image,
  prepare,
  privilegedOuter: ["/usr/bin/unshare", ...pidMount, ...dropAmbient],
  recover,
};
