// One fixed schedule slot per foreground invocation. Import and finish never open auth.
const fs = require("node:fs"),
  path = require("node:path"),
  crypto = require("node:crypto"),
  assert = require("node:assert/strict"),
  { spawnSync } = require("node:child_process");
const pairedExtension = require("./qni_paired_extension"),
  { createController } = pairedExtension,
  { knownUsage, safeMessage } = require("./qni_native_cell"),
  {
    continuation,
    gradeKind,
    checkPlan,
  } = require("./prepare_qni_paired_pilot"),
  { cellEnvironment, validateBindings } = require("./qni_pilot_environment"),
  { boundedProcess } = require("./qni_pilot_tool");
const ROOT = path.resolve(__dirname, ".."),
  HOME = "/home/yasuhito",
  BASE = HOME + "/.local/share/qni-evidence/model-effort-matrix-20261104",
  PLAN = BASE + "/paired-policy-review-private/candidate-plan-01",
  OUTPUT = BASE + "/pilot-paired-24-private/cells",
  WORKSPACE = PLAN + "/active-workspace",
  PLAN_SHA = "398960948728fae750cf3ca75c66ee16db1c505971d1e1eb7441b399d41d4b3b",
  TOOL_SHA = "5239463c45952812cec3a50dbae46227a85444ffbeeed4d12e4a07f1d295d199",
  SDK =
    HOME +
    "/.pi/agent/install/releases/1.5.0/node_modules/@earendil-works/pi-coding-agent/dist/index.js";
const sha = (data) => crypto.createHash("sha256").update(data).digest("hex"),
  shaFile = (file) => sha(fs.readFileSync(file)),
  sourceSha = () => shaFile(__filename),
  read = (file) => JSON.parse(fs.readFileSync(file, "utf8"));
// Selection is deliberately a name, never a caller-supplied routing object.
const optionalProfile = Object.freeze({
  name: "optional",
  planDir: PLAN,
  output: OUTPUT,
  workspace: WORKSPACE,
  planSha: PLAN_SHA,
  toolSha: TOOL_SHA,
  inputSourceHead: "afd9ed1ac987dfc18911bf5ea0ddb2594894cc76",
  humanMessages: [34, 35],
  requiredVerification: false,
});
function resolveProfile(profileName) {
  if (profileName === undefined) return optionalProfile;
  if (profileName === "native-verification-luna-remaining-v8")
    return Object.freeze(require("./qni_native_luna_remaining_v8_profile"));
  if (profileName === "native-verification-luna-remaining-v7")
    return Object.freeze(require("./qni_native_luna_remaining_v7_profile"));
  if (profileName === "native-verification-luna-remaining-v6")
    return Object.freeze(require("./qni_native_luna_remaining_v6_profile"));
  if (profileName === "native-verification-luna-remaining-v5")
    return Object.freeze(require("./qni_native_luna_remaining_v5_profile"));
  if (profileName === "native-verification-luna-remaining-v4")
    return Object.freeze(require("./qni_native_luna_remaining_v4_profile"));
  if (profileName === "native-verification-luna-remaining-v3")
    return Object.freeze(require("./qni_native_luna_remaining_v3_profile"));
  if (profileName === "native-verification-luna-remaining-v2")
    return Object.freeze(require("./qni_native_luna_remaining_v2_profile"));
  if (profileName === "native-verification-luna-remaining-v1")
    return Object.freeze(require("./qni_native_luna_remaining_profile"));
  if (profileName === "native-verification-full-remaining-v1")
    return Object.freeze(require("./qni_native_remaining_profile"));
  if (profileName === "native-verification-full-continuation-v1")
    return Object.freeze(require("./qni_native_continuation_profile"));
  if (profileName === "native-verification-full-v1")
    return Object.freeze(require("./qni_native_full_profile"));
  if (profileName === "native-verification-v2")
    return Object.freeze(require("./qni_native_verification_profile"));
  assert.equal(
    profileName,
    "required-verification-v1",
    "unknown fixed profile"
  );
  return Object.freeze(require("./qni_required_profile"));
}
function continuationPreparation(profile) {
  if (profile.lunaV8) return require("./prepare_qni_native_luna_remaining_v8");
  if (profile.lunaV7) return require("./prepare_qni_native_luna_remaining_v7");
  if (profile.lunaV6) return require("./prepare_qni_native_luna_remaining_v6");
  if (profile.lunaV5) return require("./prepare_qni_native_luna_remaining_v5");
  if (profile.lunaV4) return require("./prepare_qni_native_luna_remaining_v4");
  if (profile.lunaV3) return require("./prepare_qni_native_luna_remaining_v3");
  if (profile.lunaAfter024)
    return require("./prepare_qni_native_luna_remaining_v2");
  if (profile.lunaRemaining)
    return require("./prepare_qni_native_luna_remaining");
  return profile.remainingAfter0086
    ? require("./prepare_qni_native_remaining")
    : require("./prepare_qni_native_continuation");
}
function providerModuleRoot(profile) {
  return profile.moduleRoot ?? HOME + "/.pi/agent/npm/node_modules";
}
function profileContinuation(kind, cleaned, profileName) {
  const profile = resolveProfile(profileName);
  if (profile.nativeAssistance && kind === "tool_unavailable") return "pause";
  if (profile.requiredVerification && kind === "protocol_noncompliance")
    return cleaned === true ? "continue-unstarted" : "pause";
  return continuation(kind, cleaned);
}
const write = require("./qni_durable_json").writeNewJson;
function sampleHostLoad() {
  const raw = fs.readFileSync("/proc/loadavg", "utf8").trim();
  return {
    at: new Date().toISOString(),
    raw,
    averages: raw.split(/\s+/).slice(0, 3).map(Number),
  };
}
function assertContinuationFixturePaths(output, workspace) {
  for (const name of [
    "native-verification-full-v1",
    "native-verification-full-continuation-v1",
    "native-verification-full-remaining-v1",
    "native-verification-luna-remaining-v1",
    "native-verification-luna-remaining-v2",
    "native-verification-luna-remaining-v3",
    "native-verification-luna-remaining-v4",
    "native-verification-luna-remaining-v5",
    "native-verification-luna-remaining-v6",
    "native-verification-luna-remaining-v7",
    "native-verification-luna-remaining-v8",
  ]) {
    const p = resolveProfile(name),
      root = path.dirname(p.output);
    for (const [kind, value] of [
      ["output", output],
      ["workspace", workspace],
    ]) {
      const target = path.resolve(value);
      assert(
        target !== root &&
          !target.startsWith(root + path.sep) &&
          !root.startsWith(target + path.sep),
        (name === "native-verification-full-v1"
          ? "full study "
          : "continuation ") +
          kind +
          " forbidden in validation"
      );
    }
  }
  // Protect the entire evidence store, including future series and aliases.
  const evidence = HOME + "/.local/share/qni-evidence";
  for (const [kind, value] of [
    ["output", output],
    ["workspace", workspace],
  ]) {
    const target = path.resolve(value);
    assert(
      target !== evidence &&
        !target.startsWith(evidence + path.sep) &&
        !evidence.startsWith(target + path.sep),
      kind + " forbidden in validation: private evidence base"
    );
  }
  assertWritablePaths(output, workspace);
}
// Missing suffixes are allowed, but every existing ancestor must be link-free.
// Check both paths before reading fixtures or creating even the first directory.
function assertWritablePaths(output, workspace) {
  for (const file of [output, workspace]) {
    assert.equal(file, path.resolve(file), "noncanonical destination denied");
    for (let p = path.resolve(file); ; p = path.dirname(p)) {
      try {
        assert(!fs.lstatSync(p).isSymbolicLink(), "symlink denied");
      } catch (e) {
        if (e.code !== "ENOENT") throw e;
      }
      if (p === path.dirname(p)) break;
    }
  }
}
function noSymlinks(file) {
  for (let p = path.resolve(file); p !== path.dirname(p); p = path.dirname(p))
    assert(!fs.lstatSync(p).isSymbolicLink(), "symlink denied");
}
function identity(file) {
  noSymlinks(file);
  const s = fs.lstatSync(file);
  assert(s.isDirectory() && s.uid === process.getuid(), "workspace identity");
  return { dev: s.dev, ino: s.ino };
}
function validateExecution({
  checkedSourceSha,
  pid = process.pid,
  output,
  workspace,
  modelRuntime,
  profileName,
}) {
  const profile = resolveProfile(profileName);
  assert.equal(
    checkedSourceSha,
    sourceSha(),
    "checked caller source required before auth"
  );
  if (profile.lunaRemaining)
    continuationPreparation(profile).assertProductionWorktree();
  assert.equal(pid, 1, "external bounded PID namespace required");
  assert.equal(output, profile.output);
  assert.equal(workspace, profile.workspace);
  assert.equal(modelRuntime, undefined, "live runtime substitution forbidden");
  assert(
    !fs.existsSync("/etc/claude-code"),
    "managed Claude configuration requires separate review"
  );
}
function loadCandidate(planDir, profileName) {
  const profile = resolveProfile(profileName);
  planDir ??= profile.planDir;
  assert.equal(
    shaFile(planDir + "/plan.json"),
    profile.planSha,
    "immutable candidate changed"
  );
  if (profile.continuationOfFullStudy)
    continuationPreparation(profile).checkContinuationPlan(planDir);
  else if (profile.fullStudy)
    require("./prepare_qni_native_full_study").checkFullPlan(planDir);
  else if (profile.nativeAssistance)
    require("./prepare_qni_native_verification_pilot").checkNativePlan(planDir);
  else if (profile.requiredVerification)
    require("./prepare_qni_required_pilot").checkRequiredPlan(planDir);
  else checkPlan(planDir);
  const plan = read(planDir + "/plan.json");
  assert.equal(plan.sourceHead, profile.inputSourceHead);
  if (profile.requiredVerification) {
    assert.equal(
      plan.schema,
      profile.continuationOfFullStudy
        ? (profile.planSchema ?? "qni-native-full-continuation-plan-v1")
        : profile.fullStudy
          ? "qni-native-full-study-plan-v1"
          : profile.nativeAssistance
            ? "qni-native-verification-plan-v2"
            : "qni-required-verification-plan-v1"
    );
    assert.equal(plan.conditionName, profile.name);
  }
  for (const pin of plan.sourcePins)
    assert.equal(shaFile(pin.file), pin.sha256, "source pin drift");
  assert.equal(shaFile(planDir + "/qni-tool.json"), profile.toolSha);
  return plan;
}
// Public readonly bind identities, not arbitrary caller-selected dependency paths.
function nativeFreezeBindings() {
  return require("./qni_native_tool")
    .symbolicDependencies()
    .map(({ source, destination }) => {
      const realSource = fs.realpathSync(source);
      return {
        source,
        destination,
        realSource,
        directory: fs.statSync(realSource).isDirectory(),
      };
    });
}
// These paths, plus every transitive dependency, must be in the supervisor freeze.
function requiredFreezeFiles(plan, profileName) {
  const profile = resolveProfile(profileName);
  return [
    ...new Set([
      __filename,
      ...(profile.lunaV8
        ? [
            "qni_native_luna_remaining_v8_profile.js",
            "prepare_qni_native_luna_remaining_v8.js",
            "qni_luna_v7_prefix.js",
            "qni_external_lifetime_owner_v8.js",
          ].map((f) => path.join(__dirname, f))
        : []),
      ...(profile.lunaV7
        ? [
            path.join(__dirname, "qni_native_luna_remaining_v7_profile.js"),
            path.join(__dirname, "prepare_qni_native_luna_remaining_v7.js"),
            path.join(__dirname, "qni_luna_v6_prefix.js"),
            path.join(__dirname, "qni_external_lifetime_owner.js"),
          ]
        : []),
      ...(profile.lunaV6
        ? [
            path.join(__dirname, "qni_native_luna_remaining_v6_profile.js"),
            path.join(__dirname, "prepare_qni_native_luna_remaining_v6.js"),
            path.join(__dirname, "qni_luna_v5_prefix.js"),
          ]
        : []),
      ...(profile.lunaV5
        ? [
            path.join(__dirname, "qni_native_luna_remaining_v5_profile.js"),
            path.join(__dirname, "prepare_qni_native_luna_remaining_v5.js"),
            path.join(__dirname, "qni_luna_v4_prefix.js"),
          ]
        : []),
      ...(profile.lunaV4
        ? [
            path.join(__dirname, "qni_native_luna_remaining_v4_profile.js"),
            path.join(__dirname, "prepare_qni_native_luna_remaining_v4.js"),
            path.join(__dirname, "qni_luna_v3_prefix.js"),
          ]
        : []),
      path.join(__dirname, "qni_durable_json.js"),
      path.join(__dirname, "qni_finish_journal.js"),
      ...(profile.continuationOfFullStudy
        ? [
            path.join(__dirname, "qni_native_continuation_profile.js"),
            path.join(__dirname, "prepare_qni_native_continuation.js"),
            path.join(__dirname, "qni_verify_snapshot.js"),
            ...(profile.remainingAfter0086
              ? [
                  path.join(__dirname, "qni_native_remaining_profile.js"),
                  path.join(__dirname, "prepare_qni_native_remaining.js"),
                  path.join(__dirname, "qni_remaining_prefix.js"),
                  path.join(__dirname, "qni_native_luna_remaining_profile.js"),
                  path.join(__dirname, "prepare_qni_native_luna_remaining.js"),
                  ...(profile.lunaAfter024
                    ? [
                        path.join(
                          __dirname,
                          "qni_native_luna_remaining_v2_profile.js"
                        ),
                        path.join(
                          __dirname,
                          "prepare_qni_native_luna_remaining_v2.js"
                        ),
                        path.join(__dirname, "qni_luna_prefix.js"),
                        ...(profile.lunaV3
                          ? [
                              path.join(
                                __dirname,
                                "qni_native_luna_remaining_v3_profile.js"
                              ),
                              path.join(
                                __dirname,
                                "prepare_qni_native_luna_remaining_v3.js"
                              ),
                            ]
                          : []),
                      ]
                    : []),
                ]
              : []),
            ...continuationPreparation(profile).originalPrefixFiles(),
          ]
        : []),
      ...(profile.requiredVerification
        ? [
            profile.entrypoint,
            path.join(__dirname, "qni_required_profile.js"),
            path.join(__dirname, "qni_required_verification.js"),
            path.join(__dirname, "prepare_qni_required_pilot.js"),
          ]
        : []),
      ...(profile.nativeAssistance
        ? [
            path.join(__dirname, "qni_native_verification_profile.js"),
            path.join(__dirname, "qni_native_verification.js"),
            path.join(__dirname, "prepare_qni_native_verification_pilot.js"),
            path.join(__dirname, "qni_native_tool.js"),
            path.join(ROOT, "package.json"),
            "/usr/bin/bwrap",
            "/usr/bin/unshare",
            "/usr/bin/lsof",
            ...nativeFreezeBindings()
              .filter((x) => !x.directory)
              .map((x) => x.realSource),
          ]
        : []),
      ...(profile.fullStudy
        ? [
            path.join(__dirname, "qni_native_full_profile.js"),
            path.join(__dirname, "prepare_qni_native_full_study.js"),
            path.join(__dirname, "qni_full_dependency_manifest.js"),
            process.execPath,
            "/usr/bin/timeout",
            "/usr/bin/git",
          ]
        : []),
      path.join(__dirname, "qni_paired_extension.js"),
      path.join(__dirname, "qni_native_cell.js"),
      path.join(__dirname, "qni_pilot_environment.js"),
      path.join(__dirname, "qni_assistance_pilot.js"),
      path.join(__dirname, "qni_pilot_tool.js"),
      path.join(ROOT, "dist/research_solver.js"),
      SDK,
      plan.environmentPins.bridgeSource,
      ...plan.sourcePins.map((p) => p.file),
    ]),
  ];
}
function requiredFreezeTrees(plan, profileName) {
  const profile = resolveProfile(profileName);
  return [
    ...new Set([
      ROOT + "/dist",
      ROOT + "/node_modules",
      path.resolve(path.dirname(SDK), "../../.."),
      providerModuleRoot(profile),
      path.resolve(path.dirname(plan.environmentPins.bridgeSource), ".."),
      ...(profile.fullStudy
        ? [
            path.resolve(
              path.dirname(plan.environmentPins.bridgeSource),
              "../.."
            ),
            profile.bridgeDependencyRoot,
          ]
        : []),
      ...(profile.nativeAssistance
        ? nativeFreezeBindings()
            .filter((x) => x.directory)
            .map((x) => x.realSource)
        : []),
    ]),
  ];
}
function assertTreeLinkClosure(trees, files = {}) {
  const roots = [...Object.keys(trees), ...Object.keys(files)].map((p) =>
    path.resolve(p)
  );
  function walk(dir) {
    for (const name of fs.readdirSync(dir)) {
      const file = path.join(dir, name),
        s = fs.lstatSync(file);
      if (s.isSymbolicLink()) {
        const direct = path.resolve(path.dirname(file), fs.readlinkSync(file));
        assert(
          roots.some(
            (root) => direct === root || direct.startsWith(root + path.sep)
          ),
          "unfrozen intermediate symlink target"
        );
        const real = fs.realpathSync(file);
        assert(
          roots.some(
            (root) => real === root || real.startsWith(root + path.sep)
          ),
          "unfrozen transitive symlink target"
        );
      } else if (s.isDirectory()) walk(file);
    }
  }
  for (const root of Object.keys(trees)) walk(root);
}
// Full-study authority is separate from every historical pilot GO.
function checkFullAuthority(
  auth,
  freeze,
  protocol,
  commands,
  plan,
  currentHead,
  profileName = "native-verification-full-v1"
) {
  const profile = resolveProfile(profileName);
  assert.equal(
    auth.conditionName,
    profile.name,
    "full authority scope mismatch"
  );
  assert.equal(
    auth.plannedAnswers,
    profile.plannedAnswers ?? profile.slotCount,
    "full authority slot count mismatch"
  );
  assert.equal(auth.seed, plan.seed, "full authority seed mismatch");
  assert.equal(
    auth.taskTree,
    "c8ed36f52b2ad3d27cc9477696d64d1d333f0594",
    "full authority task tree mismatch"
  );
  assert.equal(currentHead, freeze.head, "full runtime HEAD mismatch");
  for (const item of [protocol, commands]) {
    assert.equal(item.head, freeze.head, "full bundle HEAD mismatch");
    assert.equal(item.planSha256, profile.planSha, "full bundle plan mismatch");
    assert.equal(
      item.freezeSha256,
      auth.freezeSha256,
      "full bundle freeze mismatch"
    );
  }
  assert.equal(
    protocol.conditionName,
    profile.name,
    "full protocol scope mismatch"
  );
  assert.equal(protocol.seed, plan.seed, "full protocol seed mismatch");
  assert.deepEqual(protocol.caps, plan.caps, "full protocol caps mismatch");
  if (profile.lunaV5) {
    const originalCaps = require("./prepare_qni_native_full_study").CAPS;
    assert.deepEqual(
      plan.caps,
      {
        ...originalCaps,
        finishMs: profile.finishMs,
        aggregateAnswerAndFinishMs:
          originalCaps.plannedAnswers *
          (originalCaps.cellOsMs + profile.finishMs),
      },
      "v5 explicit caps override mismatch"
    );
    assert.equal(protocol.externalFinish.wallMs, profile.finishMs);
    for (const row of commands.commands)
      assert.deepEqual(
        row.finish,
        [
          "/usr/bin/timeout",
          "--signal=KILL",
          profile.finishTimeout,
          process.execPath,
          profile.entrypoint,
          "--finish",
          row.id,
        ],
        "v5 finish argv mismatch"
      );
  }
  if (profile.lunaV8 || profile.lunaV7) {
    for (const row of commands.commands)
      assert.deepEqual(
        row.run,
        [process.execPath, profile.owner, row.id, sourceSha()],
        "v7 owner argv mismatch"
      );
  }
  assert.equal(
    commands.protocolSha256,
    auth.protocolSha256,
    "full commands protocol mismatch"
  );
  assert.equal(
    commands.commands.length,
    profile.plannedAnswers ?? profile.slotCount,
    "full commands slot count mismatch"
  );
  if (profile.continuationOfFullStudy) {
    const scope = profile.continuationScope ?? {
      firstSlot: profile.firstSlot,
      lastSlot: profile.slotCount - 1,
      originalExecutionSealSha256: profile.originalExecutionSealSha256,
      prefix0033: "unadjudicated",
    };
    for (const item of [auth, protocol, commands])
      assert.deepEqual(
        item.continuation,
        scope,
        "continuation authority mismatch"
      );
    assert.deepEqual(
      commands.commands.map((c) => c.id),
      Array.from({ length: profile.plannedAnswers }, (_, i) =>
        String(i + profile.firstSlot).padStart(profile.idWidth, "0")
      ),

      "continuation command order mismatch"
    );
  }
}
// Readonly verification seam; live callers always supply their closed profile's
// module root. Nothing here grants authority or retains data between calls.
function verifyContinuationFrozenDependencies(freeze, e, moduleRoot) {
  const files = { ...freeze.files },
    trees = { ...freeze.trees },
    piRoot = path.resolve(path.dirname(SDK), ".."),
    claudeRoot = moduleRoot + "/@anthropic-ai/";
  const entries = {
    [process.execPath]: e.nodeSha256,
    [e.bridgeSource]: e.bridgeSourceSha256,
    [piRoot + "/dist/core/system-prompt.js"]: e.piSystemPromptSourceSha256,
    [piRoot + "/dist/core/model-runtime.js"]: e.piModelRuntimeSourceSha256,
    [claudeRoot + "claude-agent-sdk/sdk.mjs"]: e.sdkEntrySha256,
    [claudeRoot + "claude-agent-sdk-linux-x64/claude"]: e.nativeCliSha256,
  };
  for (const [file, digest] of Object.entries(entries)) {
    if (Object.hasOwn(files, file))
      assert.equal(files[file], digest, "runtime/freeze entry mismatch");
    files[file] = digest;
  }
  if (Object.hasOwn(trees, ROOT + "/dist"))
    assert.equal(
      trees[ROOT + "/dist"],
      e.compiledTreeSha256,
      "runtime/freeze tree mismatch"
    );
  trees[ROOT + "/dist"] = e.compiledTreeSha256;
  return require("./qni_verify_snapshot").verifyFrozenSnapshot(trees, files);
}
// This is a local operator attestation, not verification of a chat service.
// The real approval reference is recorded only after the frozen bundle is approved.
function checkLunaApproval(auth, freeze) {
  assert.equal(typeof auth.approvalProvenance, "string");
  assert(
    auth.approvalProvenance.trim().length > 0,
    "fresh Luna approval reference required"
  );
  assert(/^[a-f0-9]{40}$/.test(auth.head), "Luna approval HEAD required");
  assert.equal(auth.head, freeze.head, "Luna approval HEAD mismatch");
  assert.equal(
    auth.planSha256,
    freeze.planSha256,
    "Luna approval plan mismatch"
  );
  for (const key of [
    "planSha256",
    "freezeSha256",
    "protocolSha256",
    "checkedCommandsSha256",
    "dependencyManifestSha256",
  ])
    assert(
      /^[a-f0-9]{64}$/.test(auth[key]),
      "Luna approval bundle binding required: " + key
    );
  assert.equal(
    auth.dependencyManifestSha256,
    freeze.dependencyManifest.sha256,
    "Luna approval manifest mismatch"
  );
}
function validateAuthorization(plan, profileName) {
  const profile = resolveProfile(profileName);
  if (profile.lunaRemaining)
    continuationPreparation(profile).assertProductionWorktree();
  const dir = path.dirname(profile.output),
    authFile = dir + "/authorization.json",
    freezeFile = dir + "/freeze.json";
  noSymlinks(authFile);
  noSymlinks(freezeFile);
  for (const f of [authFile, freezeFile]) {
    const s = fs.statSync(f);
    assert(
      s.isFile() && s.uid === process.getuid() && (s.mode & 0o777) === 0o600
    );
  }
  const auth = read(authFile),
    freeze = read(freezeFile);
  assert.equal(auth.finalGo, true, "supervisor final GO absent");
  if (profile.lunaRemaining) checkLunaApproval(auth, freeze);
  else assert.deepEqual(auth.humanMessages, profile.humanMessages);
  assert.equal(auth.planSha256, profile.planSha);
  assert.equal(auth.freezeSha256, shaFile(freezeFile));
  assert.equal(auth.normalOwnerEffectsApproved, true);
  assert.equal(auth.externalLifetimeMs, 300000);
  assert.equal(freeze.planSha256, profile.planSha);
  if (profile.nativeAssistance) {
    assert.equal(auth.head, freeze.head, "native authority head mismatch");
    noSymlinks(dir + "/protocol.json");
    noSymlinks(dir + "/checked-commands.json");
    assert.equal(
      auth.protocolSha256,
      shaFile(dir + "/protocol.json"),
      "native authority protocol mismatch"
    );
    assert.equal(
      auth.checkedCommandsSha256,
      shaFile(dir + "/checked-commands.json"),
      "native authority commands mismatch"
    );
    assert.equal(
      auth.approvedProposalSha256,
      plan.approvedProposalSha256,
      "native authority proposal mismatch"
    );
  }
  if (profile.fullStudy) {
    for (const file of [
      dir + "/protocol.json",
      dir + "/checked-commands.json",
    ]) {
      const s = fs.lstatSync(file);
      assert(
        s.isFile() && s.uid === process.getuid() && (s.mode & 0o777) === 0o600
      );
    }
    const git = spawnSync("/usr/bin/git", ["-C", ROOT, "rev-parse", "HEAD"], {
      encoding: "utf8",
      timeout: 5000,
      env: {
        PATH: "/usr/bin:/bin",
        HOME,
        GIT_CONFIG_NOSYSTEM: "1",
        GIT_CONFIG_GLOBAL: "/dev/null",
      },
    });
    assert.equal(git.status, 0, "full runtime HEAD unavailable");
    checkFullAuthority(
      auth,
      freeze,
      read(dir + "/protocol.json"),
      read(dir + "/checked-commands.json"),
      plan,
      git.stdout.trim(),
      profileName
    );
    const file = dir + "/dependency-manifest.json";
    assert.equal(
      freeze.dependencyManifest.path,
      file,
      "full dependency manifest path mismatch"
    );
    noSymlinks(file);
    const s = fs.lstatSync(file);
    assert(
      s.isFile() && s.uid === process.getuid() && (s.mode & 0o777) === 0o600
    );
    assert.equal(
      shaFile(file),
      freeze.dependencyManifest.sha256,
      "full dependency manifest hash mismatch"
    );
    require("./qni_full_dependency_manifest").check(
      read(file),
      freeze.trees,
      freeze.files
    );
    assert.equal(
      freeze.trees[profile.globalNpmRoot],
      profile.globalNpmTreeSha256,
      "full approved npm tree mismatch"
    );
    assert.equal(
      freeze.trees[profile.bridgePackage],
      profile.bridgeTreeSha256,
      "full approved Bridge tree mismatch"
    );
    assert.equal(
      freeze.trees[profile.bridgeDependencyRoot],
      profile.bridgeDependencyTreeSha256,
      "full restored Bridge dependency tree mismatch"
    );
  }
  for (const file of requiredFreezeFiles(plan, profileName))
    assert(Object.hasOwn(freeze.files, file), "dependency freeze missing");
  for (const [file, hash] of Object.entries(freeze.files)) {
    noSymlinks(file);
    if (!profile.continuationOfFullStudy)
      assert.equal(shaFile(file), hash, "frozen dependency drift");
  }
  const { treeHash } = require("./qni_assistance_pilot");
  if (profile.nativeAssistance)
    assert.deepEqual(
      freeze.nativeBindings,
      nativeFreezeBindings(),
      "native dependency bind drift"
    );
  assertTreeLinkClosure(
    freeze.trees,
    profile.nativeAssistance ? freeze.files : {}
  );
  const neededTrees = requiredFreezeTrees(plan, profileName);
  for (const dir of neededTrees)
    assert(Object.hasOwn(freeze.trees, dir), "dependency tree freeze missing");
  const e = plan.environmentPins,
    piRoot = path.resolve(path.dirname(SDK), ".."),
    claudeRoot = providerModuleRoot(profile) + "/@anthropic-ai/";
  let snapshot;
  if (profile.continuationOfFullStudy) {
    snapshot = verifyContinuationFrozenDependencies(
      freeze,
      e,
      providerModuleRoot(profile)
    );
  } else {
    for (const dir of profile.fullStudy
      ? Object.keys(freeze.trees)
      : neededTrees)
      assert.equal(
        treeHash(dir),
        freeze.trees[dir],
        "frozen dependency tree drift"
      );
  }
  const observedSha = snapshot ? (file) => snapshot.files[file] : shaFile;
  assert.equal(e.approvedForLive, false); // historical candidate, never rewrite it
  assert.equal(e.versionDrift, false);
  assert.equal(e.sdkVersion, "0.3.308");
  assert.equal(e.nativeCliVersion, "2.1.308");
  assert.equal(e.piVersion, "1.5.0");
  assert.equal(e.bridgeVersion, "0.9.3");
  assert.equal(process.version, e.nodeVersion);
  assert.equal(observedSha(process.execPath), e.nodeSha256);
  assert.equal(observedSha(e.bridgeSource), e.bridgeSourceSha256);
  assert.equal(
    observedSha(piRoot + "/dist/core/system-prompt.js"),
    e.piSystemPromptSourceSha256
  );
  assert.equal(
    observedSha(piRoot + "/dist/core/model-runtime.js"),
    e.piModelRuntimeSourceSha256
  );
  assert.equal(
    observedSha(claudeRoot + "claude-agent-sdk/sdk.mjs"),
    e.sdkEntrySha256
  );
  assert.equal(
    observedSha(claudeRoot + "claude-agent-sdk-linux-x64/claude"),
    e.nativeCliSha256
  );
  assert.equal(
    snapshot ? snapshot.trees[ROOT + "/dist"] : treeHash(ROOT + "/dist"),
    e.compiledTreeSha256
  );
  return {
    humanMessages: auth.humanMessages,
    finalGo: true,
    freezeSha256: auth.freezeSha256,
  };
}
function assertSlot(id, profile) {
  const width = profile.idWidth ?? 2,
    count = profile.slotCount ?? 24;
  assert(
    typeof id === "string" &&
      new RegExp(`^\\d{${width}}$`).test(id) &&
      Number(id) >= (profile.firstSlot ?? 0) &&
      Number(id) < count,
    "unknown slot"
  );
}
function assertEligible(id, output, profileName) {
  const profile = resolveProfile(profileName);
  assertSlot(id, profile);
  assert(
    !fs.existsSync(path.join(output, "pause.json")),
    "pilot paused; no reset supported"
  );
  if (profile.continuationOfFullStudy && output === profile.output)
    continuationPreparation(profile).checkOriginalPrefix();
  for (let i = profile.firstSlot ?? 0; i < Number(id); i++) {
    const f = read(
      path.join(
        output,
        String(i).padStart(profile.idWidth ?? 2, "0"),
        "finish.json"
      )
    );
    if (profile.fullStudy) {
      assert.equal(
        f.id,
        String(i).padStart(profile.idWidth, "0"),
        "prior full slot identity mismatch"
      );
      assert.equal(
        f.conditionName,
        profile.name,
        "prior full profile mismatch"
      );
      assert.equal(f.planSha256, profile.planSha, "prior full plan mismatch");
      if (output === profile.output) {
        assert.equal(
          f.validationOnly,
          false,
          "synthetic predecessor forbidden live"
        );
        assert.notEqual(
          f.syntheticPredecessorOnly,
          true,
          "synthetic predecessor forbidden live"
        );
      }
    }
    assert.equal(
      profileContinuation(
        f.kind,
        f.workspaceConsumersConfirmedEnded,
        profileName
      ),
      "continue-unstarted",
      "prior slot not eligible"
    );
  }
  assert(!fs.existsSync(path.join(output, id)), "slot already claimed");
}
function createLedger(artifacts, stop, maxBytes = 20 * 1024 * 1024) {
  let bytes = 0,
    stopped = false;
  return (event) => {
    if (stopped) return;
    const line = JSON.stringify(event) + "\n",
      size = Buffer.byteLength(line);
    if (bytes + size > maxBytes) {
      stopped = true;
      write(artifacts + "/ledger-stop.json", { kind: "ledger_error", bytes });
      stop("ledger_error");
      return;
    }
    try {
      const fd = fs.openSync(artifacts + "/events.jsonl", "a", 0o600);
      try {
        fs.writeFileSync(fd, line);
        fs.fsyncSync(fd);
      } finally {
        fs.closeSync(fd);
      }
      bytes += size;
    } catch {
      stopped = true;
      stop("ledger_error");
    }
  };
}
function recoverEvents(artifacts) {
  if (!fs.existsSync(artifacts + "/events.jsonl")) return [];
  const lines = fs
      .readFileSync(artifacts + "/events.jsonl", "utf8")
      .split("\n"),
    events = [];
  for (let i = 0; i < lines.length; i++) {
    if (!lines[i]) continue;
    try {
      events.push(JSON.parse(lines[i]));
    } catch {
      assert(i === lines.length - 1, "corrupt durable ledger");
    }
  }
  return events;
}
function accounting(events) {
  // One admitted request has one canonical final, never a sum of snapshots.
  // SDK failures before prepareRequest returns are separate, unmetered events.
  const finalized = new Map(),
    partial = new Map(),
    observed = new Map(),
    failureEvents = [],
    failureKeys = new Set();
  const recordFailure = (e, provenance) => {
    const key = JSON.stringify([e.turn, provenance, e.message]);
    if (!failureKeys.has(key)) {
      failureKeys.add(key);
      failureEvents.push({ turn: e.turn, provenance, message: e.message });
    }
  };
  for (const e of events) {
    if (
      e.message?.role !== "assistant" ||
      !["message_start", "message_end", "message_update"].includes(e.type)
    )
      continue;
    if (e.requestAdmitted === false) {
      if (e.type === "message_end")
        recordFailure(e, "before-request-admission");
      continue;
    }
    if (finalized.has(e.turn)) {
      if (
        e.type === "message_end" &&
        JSON.stringify(finalized.get(e.turn)) !== JSON.stringify(e.message)
      )
        recordFailure(e, "additional-terminal-event");
      continue;
    }
    if (knownUsage(e.message))
      observed.set(e.turn, {
        turn: e.turn,
        source: e.type,
        usage: e.message.usage,
      });
    if (e.type === "message_end") {
      finalized.set(e.turn, e.message);
      partial.delete(e.turn);
    } else partial.set(e.turn, e.message);
  }
  const turns = [...finalized.values()],
    messages = [...turns, ...partial.values()];
  const totals = { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 };
  for (const snapshot of observed.values())
    for (const key of Object.keys(totals)) totals[key] += snapshot.usage[key];
  return {
    visibleTurns: turns,
    partialTurns: [...partial.values()],
    observedReportedTotals: observed.size ? totals : null,
    observedUsageByTurn: [...observed.values()],
    failureEvents,
    usageIncomplete:
      !messages.length ||
      failureEvents.length > 0 ||
      partial.size > 0 ||
      messages.some((m) => !knownUsage(m)),
    allUpstreamUsage: null,
  };
}
function checkModel(model, cell, validationOnly, expectedBaseUrl) {
  assert(
    model && model.provider === cell.provider && model.id === cell.model,
    "model identity drift"
  );
  assert(!model.headers, "model header override");
  assert.equal(
    model.api,
    cell.provider === "claude-bridge"
      ? "claude-bridge"
      : "openai-codex-responses"
  );
  if (validationOnly) {
    const u = new URL(expectedBaseUrl);
    assert(
      u.protocol === "http:" &&
        u.hostname === "127.0.0.1" &&
        u.port &&
        !u.username &&
        !u.password
    );
    // The actual Bridge retains its sentinel baseUrl; its test query must be loopback-only.
    assert.equal(
      model.baseUrl,
      cell.provider === "claude-bridge" ? "claude-bridge" : expectedBaseUrl
    );
  } else
    assert.equal(
      model.baseUrl,
      cell.provider === "claude-bridge"
        ? "claude-bridge"
        : "https://chatgpt.com/backend-api"
    );
}
function runtimeFailureKind(message) {
  const status = message?.statusCode ?? message?.error?.status;
  const text = String(message?.errorMessage ?? "");
  if (
    status === 401 ||
    status === 403 ||
    /\b(?:401|403|authentication_error|invalid_api_key)\b|not logged in|token expired/i.test(
      text
    )
  )
    return "auth_error";
  if (status === 429 || /\b429\b|rate_limit|quota exceeded/i.test(text))
    return "quota_error";
  return "transport_error";
}
function bindBounds(session, controller, cell, onAdmission = () => {}) {
  const prepare = session.agent.prepareRequest;
  session.agent.prepareRequest = async (...args) => {
    onAdmission(false);
    controller.beforeRequest(); // Throws before transport, including the seventh request.
    const update = await prepare?.apply(session.agent, args);
    const model = update?.model ?? args[0].model;
    if (
      model.provider !== cell.provider ||
      model.id !== cell.model ||
      session.thinkingLevel !== cell.effort ||
      sha(session.systemPrompt) !== cell.effectivePiSystemSha256 ||
      JSON.stringify(session.getActiveToolNames()) !==
        JSON.stringify(cell.declaredTools)
    ) {
      controller.fail("identity_error");
      throw new Error("request identity drift");
    }
    onAdmission(true);
    return update;
  };
  return session.agent.subscribe((e) => {
    if (e.type === "message_end" && e.message?.role === "assistant")
      controller.observeAssistant(e.message);
  });
}
async function runCell(options = {}) {
  const profile = resolveProfile(options.profileName);
  const {
    profileName,
    id,
    checkedSourceSha,
    validationOnly = false,
    modelRuntime: injected,
    output = profile.output,
    workspace = profile.workspace,
    planDir = profile.planDir,
    expectedBaseUrl,
    bridgeExtension,
    sdk: injectedSdk,
    toolExecute,
  } = options;
  process.umask(0o077);
  const started = Date.now();
  const hostLoadStart = profile.continuationOfFullStudy
    ? sampleHostLoad()
    : undefined;
  if (options.fixturePlan !== undefined) {
    assert(validationOnly && injectedSdk, "fixture plan requires injected SDK");
    assert.equal(options.fixturePlan.fixtureOnly, true);
  }

  if (!validationOnly) {
    validateExecution({
      checkedSourceSha,
      profileName,
      output,
      workspace,
      modelRuntime: injected,
    });
    assert.equal(planDir, profile.planDir);
    for (const key of [
      "fixturePlan",
      "expectedBaseUrl",
      "bridgeExtension",
      "sdk",
      "toolExecute",
      "verifyRequired",
      "ledgerBytes",
      "setupMs",
      "wallMs",
    ])
      assert.equal(
        options[key],
        undefined,
        "validation injection forbidden live"
      );
  } else {
    assertContinuationFixturePaths(output, workspace);
    assert(injected, "fake auth runtime required");
    const url = new URL(expectedBaseUrl);
    assert(
      url.protocol === "http:" &&
        url.hostname === "127.0.0.1" &&
        url.port &&
        !url.username &&
        !url.password
    );
    assert.notEqual(path.resolve(output), OUTPUT);
    assert.notEqual(path.resolve(workspace), WORKSPACE);
    assert.notEqual(
      path.resolve(output),
      resolveProfile("required-verification-v1").output
    );
    assert.notEqual(
      path.resolve(workspace),
      resolveProfile("required-verification-v1").workspace
    );
    assert.notEqual(
      path.resolve(output),
      resolveProfile("native-verification-v2").output
    );
    assert.notEqual(
      path.resolve(workspace),
      resolveProfile("native-verification-v2").workspace
    );
    assert.notEqual(
      path.resolve(output),
      resolveProfile("native-verification-full-v1").output,
      "full study output forbidden in validation"
    );
    assert.notEqual(
      path.resolve(workspace),
      resolveProfile("native-verification-full-v1").workspace,
      "full study workspace forbidden in validation"
    );
  }
  assertWritablePaths(output, workspace);
  const plan = options.fixturePlan ?? loadCandidate(planDir, profileName),
    cell = plan.cells.find((c) => c.id === id);
  assert(cell, "unknown slot");
  const authorization = validationOnly
    ? null
    : validateAuthorization(plan, profileName);
  if (!validationOnly) assert.equal(cell.workspace, workspace);
  assertEligible(id, output, profileName);
  fs.mkdirSync(output, { recursive: true, mode: 0o700 });
  noSymlinks(output);
  const artifacts = path.join(output, id);
  fs.mkdirSync(artifacts, { mode: 0o700 }); // exclusive, never reclaim a slot
  let session,
    requestAdmitted = false,
    failure = null;
  const resourceKinds = [
    "wall_timeout",
    "output_limit",
    "turn_limit",
    "tool_budget",
  ];
  const stop = (kind) => {
    if (
      !failure ||
      (resourceKinds.includes(failure) && !resourceKinds.includes(kind))
    )
      failure = kind;
    if (
      !resourceKinds.includes(kind) &&
      !fs.existsSync(artifacts + "/terminal-stop.json")
    )
      write(artifacts + "/terminal-stop.json", { kind });
    if (!fs.existsSync(artifacts + "/stop.json"))
      write(artifacts + "/stop.json", { kind: failure });
    if (!fs.existsSync(output + "/pause.json"))
      write(output + "/pause.json", {
        id,
        kind: failure,
        pendingCleanup: true,
      });
    void session?.abort();
  };
  const ledgerBytes = validationOnly
    ? (options.ledgerBytes ?? plan.caps.ledgerBytes)
    : plan.caps.ledgerBytes;
  assert(
    Number.isInteger(ledgerBytes) &&
      ledgerBytes > 0 &&
      ledgerBytes <= plan.caps.ledgerBytes
  );
  const save = createLedger(artifacts, stop, ledgerBytes);
  const controller = createController({
    arm: cell.arm,
    save,
    stop,
    nativeAssistance: profile.nativeAssistance,
  });
  const task = plan.tasks.find((t) => t.taskId === cell.taskId),
    system = fs.readFileSync(planDir + "/" + task.systemFile, "utf8"),
    user = fs.readFileSync(
      planDir + "/" + (cell.userFile ?? task.userFile),
      "utf8"
    ),
    runtime = {
      compiled: options.fixturePlan?.compiled ?? ROOT + "/dist",
      modules: ROOT + "/node_modules",
      package: ROOT + "/package.json",
    };
  // Test workspaces must never touch the real pending workspace. Render the same
  // approved common prompt for that test cwd, rather than comparing its path hash.
  if (validationOnly && !options.fixturePlan) {
    const { buildSystemPrompt } = await import(
      path.join(path.dirname(SDK), "core/system-prompt.js")
    );
    cell.effectivePiSystemSha256 = sha(
      buildSystemPrompt({
        customPrompt: system,
        cwd: workspace,
        selectedTools: cell.declaredTools,
      })
    );
  }
  let setup = true,
    ownedIdentity;
  const setupMs = validationOnly ? (options.setupMs ?? 30000) : 30000,
    wallMs = validationOnly ? (options.wallMs ?? 300000) : 300000;
  assert(setupMs > 0 && setupMs <= 30000 && wallMs > 0 && wallMs <= 300000);
  const setupTimer = setTimeout(
      () => stop("wall_timeout"),
      Math.max(1, setupMs - (Date.now() - started))
    ),
    wallTimer = setTimeout(
      () => stop("wall_timeout"),
      Math.max(1, wallMs - (Date.now() - started))
    );
  const previousCwd = process.cwd(),
    previousEnv = { ...process.env };
  try {
    if (!fs.existsSync(workspace)) fs.mkdirSync(workspace, { mode: 0o700 });
    ownedIdentity = identity(workspace);
    assert.equal(
      fs.readdirSync(workspace).length,
      0,
      "fresh workspace required"
    );
    write(artifacts + "/claim.json", {
      id,
      cell,
      validationOnly,
      started,
      workspace,
      ownedIdentity,
      sourceSha256: sourceSha(),
      planSha256: profile.planSha,
      ...(profile.requiredVerification
        ? { conditionName: profile.name, basePlanSha256: PLAN_SHA }
        : {}),
      authorization,
      caps: plan.caps,
      ...(hostLoadStart ? { hostLoadStart } : {}),
    });
    assert.equal(sha(system), cell.systemSha256);
    assert.equal(sha(user), cell.userSha256);
    assert.equal(
      shaFile(ROOT + "/benchmarks/quantum-katas/" + task.taskId + ".md"),
      task.taskFileSha256
    );
    const { PI_TASK_SETTINGS, CLAUDE_BRIDGE_PROCESS_ENV } = require(
      runtime.compiled + "/research_solver.js"
    );
    if (Date.now() - started >= setupMs) {
      stop("wall_timeout");
      throw new Error("setup expired before auth");
    }
    if (!validationOnly) {
      // Metadata only. No manual token read, hash, or copy.
      try {
        validateBindings(
          cell.provider === "claude-bridge"
            ? {
                pi: HOME + "/.pi/agent/auth.json",
                claude: HOME + "/.claude/.credentials.json",
              }
            : { pi: HOME + "/.pi/agent/auth.json" }
        );
        if (cell.provider === "claude-bridge")
          validateBindings({ claude: HOME + "/.claude.json" });
      } catch {
        stop("auth_error");
        throw new Error("auth metadata refused");
      }
      write(artifacts + "/auth-metadata.json", {
        ownerModeAndNoSymlinksConfirmed: true,
        valuesRead: false,
      });
      const closed = cellEnvironment(
        HOME,
        CLAUDE_BRIDGE_PROCESS_ENV,
        process.env
      );
      for (const key of Object.keys(process.env)) delete process.env[key];
      Object.assign(process.env, closed);
    }
    // Native 2.1.308 otherwise adds DeferredToolPlaceholder beside MCP tools.
    // Disable discovery in both arms; only the declared qni may reach the model.
    Object.assign(process.env, CLAUDE_BRIDGE_PROCESS_ENV);
    process.env.ENABLE_TOOL_SEARCH = "false";
    fs.mkdirSync(workspace + "/.pi", { mode: 0o700 });
    write(workspace + "/.pi/claude-bridge.json", {
      askClaude: { enabled: false },
      provider: {
        settingSources: [],
        strictMcpConfig: true,
        autoMemoryEnabled: false,
        pathToClaudeCodeExecutable:
          providerModuleRoot(profile) +
          "/@anthropic-ai/claude-agent-sdk-linux-x64/claude",
        plan: "pro",
        longContextExtraUsage: false,
        forceTwoHundredK: ["claude-sonnet-5-5", "claude-opus-5-5"],
      },
    });
    process.chdir(workspace);
    const sdk = injectedSdk ?? (await import(SDK));
    if (failure || Date.now() - started >= setupMs) {
      stop("wall_timeout");
      throw new Error("setup expired before runtime");
    }
    let modelRuntime = injected;
    if (!modelRuntime) {
      try {
        modelRuntime = await sdk.ModelRuntime.create({
          authPath: HOME + "/.pi/agent/auth.json",
          modelsPath: null,
          allowModelNetwork: false,
          refreshOnCreate: false,
        });
      } catch {
        stop("auth_error");
        throw new Error("native runtime refused");
      }
    }
    const settingsManager = sdk.SettingsManager.inMemory(PI_TASK_SETTINGS),
      agentDir = artifacts + "/sdk-state";
    const resourceLoader = new sdk.DefaultResourceLoader({
      cwd: workspace,
      agentDir,
      settingsManager,
      noExtensions: true,
      additionalExtensionPaths:
        cell.provider === "claude-bridge"
          ? [
              validationOnly
                ? (bridgeExtension ?? plan.environmentPins.bridgeSource)
                : plan.environmentPins.bridgeSource,
            ]
          : [],
      extensionFactories: [
        (pi) =>
          pairedExtension(pi, {
            config: {
              arm: cell.arm,
              requiredVerification: profile.requiredVerification,
              nativeAssistance: profile.nativeAssistance,
              deadlineMs: started + wallMs,
              tool: read(planDir + "/qni-tool.json"),
              runtime,
              workspace,
            },
            controller,
            save,
            ...(validationOnly && toolExecute ? { execute: toolExecute } : {}),
          }),
      ],
      noSkills: true,
      noPromptTemplates: true,
      noThemes: true,
      noContextFiles: true,
      systemPrompt: system,
      appendSystemPromptOverride: () => [],
    });
    await resourceLoader.reload();
    const ext = resourceLoader.getExtensions();
    assert.equal(ext.errors.length, 0);
    assert.equal(
      ext.extensions.length,
      cell.provider === "claude-bridge" ? 2 : 1
    );
    assert.equal(
      resourceLoader.getSkills().skills.length +
        resourceLoader.getPrompts().prompts.length +
        resourceLoader.getAgentsFiles().agentsFiles.length,
      0
    );
    const pending = ext.runtime.pendingProviderRegistrations;
    if (cell.provider === "claude-bridge") {
      assert.equal(pending.length, 1);
      const registration = pending[0];
      assert.equal(registration.name, "claude-bridge");
      assert.equal(registration.config.api, "claude-bridge");
      assert.equal(registration.config.baseUrl, "claude-bridge");
      assert.equal(typeof registration.config.streamSimple, "function");
      // Legitimate existing registration seam; no stream/fetch substitution.
      modelRuntime.registerProvider(registration.name, registration.config);
    } else assert.equal(pending.length, 0);
    const model = modelRuntime.getModel(cell.provider, cell.model);
    checkModel(model, cell, validationOnly, expectedBaseUrl);
    ({ session } = await sdk.createAgentSession({
      cwd: workspace,
      agentDir,
      modelRuntime,
      model,
      thinkingLevel: cell.effort,
      settingsManager,
      sessionManager: sdk.SessionManager.inMemory(workspace),
      resourceLoader,
      tools: cell.declaredTools,
    }));
    session.subscribe((e) => {
      const record = {
        type: e.type,
        at: Date.now(),
        turn: controller.requests,
        requestAdmitted,
      };
      if (e.message) {
        record.message = safeMessage(e.message);
        if (e.message.role === "toolResult") {
          for (const key of ["toolCallId", "toolName", "isError"])
            if (e.message[key] !== undefined)
              record.message[key] = e.message[key];
        }
      }
      if (e.assistantMessageEvent)
        record.deltaType = e.assistantMessageEvent.type;
      // Native error objects/strings and arbitrary transport payloads never enter the ledger.
      for (const key of [
        "toolName",
        "toolCallId",
        "isError",
        "turnIndex",
        "aborted",
        "willRetry",
      ])
        if (e[key] !== undefined) record[key] = e[key];
      save(record);
      if (/retry|compact|summary/.test(e.type)) stop("unexpected_recovery");
      if (
        e.type === "message_end" &&
        e.message?.role === "assistant" &&
        e.message.stopReason === "error"
      )
        stop(runtimeFailureKind(e.message));
      if (
        e.type === "message_end" &&
        e.message?.role === "assistant" &&
        (e.message.provider !== cell.provider || e.message.model !== cell.model)
      )
        stop("identity_error");
    });
    await session.bindExtensions({
      mode: "rpc",
      abortHandler: () => {
        void session.abort();
      },
      onError: () => stop("tool_internal_error"),
    });
    bindBounds(session, controller, cell, (admitted) => {
      requestAdmitted = admitted;
    });
    assert.deepEqual(session.getActiveToolNames(), cell.declaredTools);
    assert.equal(session.thinkingLevel, cell.effort);
    checkModel(session.model, cell, validationOnly, expectedBaseUrl);
    assert.equal(sha(session.systemPrompt), cell.effectivePiSystemSha256);
    write(artifacts + "/startup.json", {
      ...(profile.requiredVerification
        ? {
            conditionName: profile.name,
            planSha256: profile.planSha,
            basePlanSha256: PLAN_SHA,
          }
        : {}),
      provider: model.provider,
      model: model.id,
      api: model.api,
      baseUrl: model.baseUrl,
      effort: cell.effort,
      tools: session.getActiveToolNames(),
      settings: PI_TASK_SETTINGS,
      systemSha256: sha(system),
      userSha256: sha(user),
      effectiveSystemSha256: sha(session.systemPrompt),
    });
    if (failure || Date.now() - started >= setupMs) {
      stop("wall_timeout");
      throw new Error("setup expired before prompt");
    }
    setup = false;
    clearTimeout(setupTimer);
    await session.prompt(user, { expandPromptTemplates: false });
    failure ??= controller.terminal;
    const last = accounting(recoverEvents(artifacts)).visibleTurns.at(-1);
    if (last?.stopReason === "length") failure ??= "output_limit";
    else if (!last || last.stopReason !== "stop") failure ??= "transport_error";
  } catch {
    failure ??= setup ? "identity_error" : "transport_error";
  } finally {
    clearTimeout(setupTimer);
    clearTimeout(wallTimer);
    session?.dispose();
    process.chdir(previousCwd);
    for (const key of Object.keys(process.env)) delete process.env[key];
    Object.assign(process.env, previousEnv);
  }
  const accounts = accounting(recoverEvents(artifacts)),
    last = accounts.visibleTurns.at(-1);
  const result = {
    ...(profile.requiredVerification
      ? {
          conditionName: profile.name,
          planSha256: profile.planSha,
          basePlanSha256: PLAN_SHA,
        }
      : {}),
    id,
    validationOnly,
    failure,
    ...accounts,
    usageIncomplete: Boolean(failure || accounts.usageIncomplete),
    finalText: (last?.content ?? [])
      .filter((c) => c.type === "text")
      .map((c) => c.text)
      .join(""),
    elapsedMs: Date.now() - started,
    toolAttempts: controller.calls,
    ...(profile.nativeAssistance
      ? {
          toolAdmittedAttempts: Math.min(controller.calls, 128),
          toolBudgetRejections: Math.max(0, controller.calls - 128),
        }
      : {}),
    modelRequests: controller.requests,
    upstreamBillingStopGuaranteed: false,
  };
  if (failure && !fs.existsSync(output + "/pause.json"))
    write(output + "/pause.json", { id, kind: failure, pendingCleanup: true });
  if (!fs.existsSync(artifacts + "/claim.json"))
    write(artifacts + "/claim.json", {
      id,
      cell,
      validationOnly,
      started,
      workspace,
      ownedIdentity: null,
      sourceSha256: sourceSha(),
      planSha256: profile.planSha,
      ...(profile.requiredVerification
        ? { conditionName: profile.name, basePlanSha256: PLAN_SHA }
        : {}),
      authorization,
      caps: plan.caps,
      ...(hostLoadStart ? { hostLoadStart } : {}),
    });
  write(artifacts + "/result.json", result);
  return result;
}
function finishBudgetMs(profileName) {
  return resolveProfile(profileName).finishMs ?? 30000;
}
async function finishCell(id, options = {}) {
  const finishDeadline = Date.now() + finishBudgetMs(options.profileName);
  process.umask(0o077);
  const profile = resolveProfile(options.profileName);
  const {
    profileName,
    validationOnly = false,
    output = profile.output,
    workspace = profile.workspace,
  } = options;
  if (!validationOnly) {
    assert.equal(output, profile.output);
    assert.equal(workspace, profile.workspace);
    assert.equal(options.consumersEnded, undefined);
    assert.equal(options.grade, undefined);
    assert.equal(
      options.verifyRequired,
      undefined,
      "validation injection forbidden live"
    );
    assert.equal(options.planDir, undefined, "live candidate path is fixed");
    assert.equal(
      options.fixturePlan,
      undefined,
      "validation injection forbidden live"
    );
  } else {
    assertContinuationFixturePaths(output, workspace);
    assert.notEqual(path.resolve(output), OUTPUT);
    assert.notEqual(path.resolve(workspace), WORKSPACE);
    assert.notEqual(
      path.resolve(output),
      resolveProfile("required-verification-v1").output
    );
    assert.notEqual(
      path.resolve(workspace),
      resolveProfile("required-verification-v1").workspace
    );
    assert.notEqual(
      path.resolve(output),
      resolveProfile("native-verification-v2").output
    );
    assert.notEqual(
      path.resolve(workspace),
      resolveProfile("native-verification-v2").workspace
    );
    assert.notEqual(
      path.resolve(output),
      resolveProfile("native-verification-full-v1").output,
      "full study output forbidden in validation"
    );
    assert.notEqual(
      path.resolve(workspace),
      resolveProfile("native-verification-full-v1").workspace,
      "full study workspace forbidden in validation"
    );
  }
  if (!validationOnly && profile.lunaRemaining)
    continuationPreparation(profile).assertProductionWorktree();
  assertWritablePaths(output, workspace);
  if (options.fixturePlan !== undefined) {
    assert(
      validationOnly && options.grade,
      "fixture plan requires injected grade"
    );
    assert.equal(options.fixturePlan.fixtureOnly, true);
  }
  if (options.verifyRequired !== undefined)
    assert(
      validationOnly && options.fixturePlan && options.grade,
      "fixture verifier requires fixture plan and injected grade"
    );
  assertSlot(id, profile);
  const artifacts = path.join(output, id),
    claim = read(artifacts + "/claim.json");
  assert.equal(claim.id, id);
  assert.equal(claim.workspace, workspace);
  assert.equal(claim.validationOnly, validationOnly);
  if (profile.requiredVerification) {
    assert.equal(claim.conditionName, profile.name);
    assert.equal(claim.planSha256, profile.planSha);
  } else assert.equal(claim.conditionName, undefined);
  assert(!fs.existsSync(artifacts + "/finish.json"), "already finished");
  const journal = require("./qni_finish_journal").createFinishJournal(
    artifacts,
    finishDeadline
  );
  journal.mark("finish.begin");
  let result = fs.existsSync(artifacts + "/result.json")
    ? read(artifacts + "/result.json")
    : {
        id,
        validationOnly,
        ...accounting(recoverEvents(artifacts)),
        usageIncomplete: true,
        failure: fs.existsSync(artifacts + "/terminal-stop.json")
          ? read(artifacts + "/terminal-stop.json").kind
          : fs.existsSync(artifacts + "/stop.json")
            ? read(artifacts + "/stop.json").kind
            : "transport_error",
        finalText: "",
        upstreamBillingStopGuaranteed: false,
      };
  if (profile.fullStudy)
    assert.equal(result.id, id, "full result slot mismatch");
  // External lifetime evidence is produced by the external owner, never inferred from elapsed time.
  if (
    !fs.existsSync(artifacts + "/result.json") &&
    result.failure === "transport_error" &&
    fs.existsSync(artifacts + "/external-lifetime.json")
  ) {
    const lifetime = read(artifacts + "/external-lifetime.json");
    if (
      lifetime.id === id &&
      lifetime.claimSha256 === shaFile(artifacts + "/claim.json") &&
      lifetime.confirmedWallTimeout === true &&
      lifetime.ownedPidNamespaceEnded === true &&
      lifetime.limitMs === 300000
    )
      result.failure = "wall_timeout";
  }
  if (profile.requiredVerification) {
    result.conditionName = profile.name;
    result.planSha256 = profile.planSha;
    result.basePlanSha256 = PLAN_SHA;
  }
  result.initialFailure = result.failure ?? null;
  let consumersEnded = false,
    archived = false;
  try {
    journal.sync("ownership.before", () =>
      assert.deepEqual(identity(workspace), claim.ownedIdentity)
    );
    const check = journal.sync("consumers", () =>
      validationOnly && options.consumersEnded
        ? options.consumersEnded(workspace)
        : spawnSync("/usr/bin/lsof", ["-t", "+D", workspace], {
            env: { PATH: "/usr/bin:/bin", LANG: "C" },
            encoding: "utf8",
            timeout: 5000,
          })
    );
    assert(
      !check.error && check.status === 1 && !check.stdout && !check.stderr,
      "consumers not ended"
    );
    consumersEnded = true;
    if (!result.failure) {
      assert.equal(
        claim.sourceSha256,
        sourceSha(),
        "caller changed after claim"
      );
      if (!validationOnly) {
        const candidate = journal.sync("candidate.authority", () =>
          loadCandidate(undefined, profileName)
        );
        journal.sync("authorization", () =>
          validateAuthorization(candidate, profileName)
        );
      }
      const plan = journal.sync(
          "candidate.grade",
          () =>
            options.fixturePlan ??
            loadCandidate(options.planDir ?? profile.planDir, profileName)
        ),
        task = plan.tasks.find((t) => t.taskId === claim.cell.taskId);
      const { convertNeutralCircuitJsonToQniSubmission } = require(
        (options.fixturePlan?.compiled ?? ROOT + "/dist") +
          "/evaluation_runner/neutral_circuit_json_submission.js"
      );
      let submission;
      try {
        submission = convertNeutralCircuitJsonToQniSubmission({
          availableGates: task.availableGates,
          submissionText: result.finalText,
        });
      } catch {
        submission = "qni __invalid-neutral-circuit-json-submission__\n";
      }
      fs.writeFileSync(artifacts + "/submission.qni", submission, {
        flag: "wx",
        mode: 0o600,
      });
      const gradeMs = profile.fullStudy
        ? Math.min(10000, finishDeadline - Date.now())
        : 10000;
      assert(gradeMs > 0, "finish expired before grading");
      const grade = await journal.async("grading", async () =>
        validationOnly && options.grade
          ? await options.grade(task, submission)
          : await boundedProcess(
              process.execPath,
              [
                ROOT + "/dist/bin/qni.js",
                "benchmark",
                "run",
                ROOT + "/benchmarks/quantum-katas/" + task.taskId + ".md",
                artifacts + "/submission.qni",
                "--json",
              ],
              { cwd: ROOT, timeoutMs: gradeMs, maxBytes: 1048576 }
            )
      );
      journal.sync("grade-output.write", () =>
        write(artifacts + "/grade-output.json", grade)
      );
      if (grade.reason || grade.signal) result.failure = "grader_error";
      else {
        try {
          const parsed = JSON.parse(grade.stdout);
          assert.equal(parsed.taskId, task.taskId);
          // Native benchmark uses exit 2 for disallowed submissions. It is a
          // valid observation, not a grader crash or a counterpart gate.
          result.kind =
            parsed.status === "disallowed" &&
            parsed.exitCode === 2 &&
            grade.code === 2
              ? "invalid_submission"
              : gradeKind(parsed, grade.code);
          result.grading = parsed;
          if (result.kind === "grader_error") result.failure = "grader_error";
        } catch {
          result.failure = "grader_error";
        }
      }
    }
    if (profile.requiredVerification && !result.failure) {
      result.answerKind = result.kind;
      result.verification = {
        required: false,
        status: "not-applicable",
        compliant: null,
      };
      if (claim.cell.arm === "qni-assisted") {
        try {
          const plan = journal.sync(
            "candidate.verification",
            () => options.fixturePlan ?? loadCandidate(undefined, profileName)
          );
          const task = plan.tasks.find((t) => t.taskId === claim.cell.taskId);
          const verify =
            options.verifyRequired ??
            require(
              profile.nativeAssistance
                ? "./qni_native_verification"
                : "./qni_required_verification"
            ).verifyRequired;
          result.verification = await journal.async("verification", () =>
            verify({
              events: recoverEvents(artifacts),
              finalText: result.finalText,
              availableGates: task.availableGates,
              compiled: options.fixturePlan?.compiled ?? ROOT + "/dist",
              artifacts,
            })
          );
          assert.equal(typeof result.verification.compliant, "boolean");
          result.verification.required = true;
          if (!result.verification.compliant)
            result.kind = "protocol_noncompliance";
        } catch {
          result.failure = "tool_internal_error";
        }
      }
    }
    journal.sync("archive", () => {
      assert.deepEqual(identity(workspace), claim.ownedIdentity);
      fs.renameSync(workspace, artifacts + "/workspace");
      archived = true;
    });
  } catch {
    result.failure = consumersEnded ? "grader_error" : "cleanup_error";
  }
  result.kind =
    result.initialFailure ?? result.failure ?? result.kind ?? "grader_error";
  if (!archived) result.kind = result.initialFailure ?? "cleanup_error";
  result.failureKinds = [
    ...new Set([result.initialFailure, result.failure].filter(Boolean)),
  ];
  result.workspaceConsumersConfirmedEnded = consumersEnded && archived;
  result.continuation = profileContinuation(
    result.kind,
    result.workspaceConsumersConfirmedEnded,
    profileName
  );
  if (result.continuation === "pause" && !fs.existsSync(output + "/pause.json"))
    write(output + "/pause.json", { id, kind: result.kind });
  // Resource stops may be cleared only by this verified finish, never an operator reset.
  if (
    result.continuation === "continue-unstarted" &&
    fs.existsSync(output + "/pause.json")
  ) {
    const pause = read(output + "/pause.json");
    if (
      pause.id === id &&
      pause.pendingCleanup &&
      ["wall_timeout", "output_limit", "turn_limit", "tool_budget"].includes(
        pause.kind
      )
    )
      fs.renameSync(
        output + "/pause.json",
        artifacts + "/resource-stop-cleaned.json"
      );
  }
  if (profile.continuationOfFullStudy)
    result.hostLoadEnd = journal.sync("host-load.end", sampleHostLoad);
  journal.sync("finish-record.write", () =>
    write(artifacts + "/finish.json", result)
  );
  return result;
}
if (require.main === module)
  (async () => {
    const [mode, id, hash, ...extra] = process.argv.slice(2);
    assert.equal(extra.length, 0);
    let result;
    if (mode === "--run")
      result = await runCell({ id, checkedSourceSha: hash });
    else {
      assert.equal(mode, "--finish");
      assert.equal(hash, undefined);
      result = await finishCell(id);
    }
    console.log(
      JSON.stringify({
        id,
        kind: result.kind ?? null,
        failure: result.failure ?? null,
      })
    );
    if (result.failure) process.exitCode = 1;
  })().catch(() => {
    console.error(
      "Paired cell refused or stopped; sensitive error text omitted."
    );
    process.exitCode = 1;
  });
module.exports = {
  checkLunaApproval,
  verifyContinuationFrozenDependencies,
  checkFullAuthority,
  finishBudgetMs,
  resolveProfile,
  profileContinuation,
  runCell,
  finishCell,
  sourceSha,
  validateExecution,
  loadCandidate,
  validateAuthorization,
  requiredFreezeFiles,
  requiredFreezeTrees,
  nativeFreezeBindings,
  assertTreeLinkClosure,
  assertEligible,
  createLedger,
  recoverEvents,
  accounting,
  checkModel,
  bindBounds,
  runtimeFailureKind,
  PLAN,
  PLAN_SHA,
  OUTPUT,
  WORKSPACE,
  SDK,
};
