// Offline only. Never call original checkFullPlan: its global SDK has drifted.
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const assert = require("node:assert/strict");
const profile = require("./qni_native_continuation_profile");
const { safeRead } = require("./prepare_qni_native_full_study");
const hash = (bytes) => crypto.createHash("sha256").update(bytes).digest("hex");
const ORIGINAL = "full-native-verification-v1-private/";

// Pure fixture seam. Production always supplies the exact hard-coded seal pin.
function validateOriginalPrefix({ sealBytes, read, exists, cellNames }, pins) {
  assert.equal(
    hash(sealBytes),
    pins.sealSha256,
    "original execution seal drift"
  );
  const seal = JSON.parse(sealBytes);
  assert.equal(seal.schema, "qni-full-study-paused-execution-evidence-v1");
  assert.equal(seal.head, pins.head);
  assert.equal(seal.stopId, "0033");
  assert.equal(seal.attempted, 34);
  assert.equal(seal.finished, 33);
  assert.equal(seal.unstarted, 2612);
  assert.equal(seal.entries.length, 595);
  const seen = new Set();
  for (const e of seal.entries) {
    assert.equal(typeof e.path, "string");
    const parts = e.path.split("/");
    assert(parts.every((p) => p && p !== "." && p !== ".."));
    assert(
      !parts.some((p) => /home|workspace|required-final-candidate/i.test(p)),
      "private traversal refused"
    );
    assert(
      e.path.startsWith(ORIGINAL) ||
        e.path === "full-study-plan-private/FINAL.md"
    );
    assert(!seen.has(e.path), "duplicate seal entry");
    seen.add(e.path);
    assert(Number.isSafeInteger(e.bytes) && e.bytes >= 0);
    assert(/^[a-f0-9]{64}$/.test(e.sha256));
    const bytes = read(e.path);
    assert.equal(bytes.length, e.bytes, "original length drift: " + e.path);
    assert.equal(hash(bytes), e.sha256, "original bytes drift: " + e.path);
  }
  assert.deepEqual(
    [...cellNames].sort(),
    [
      ...Array.from({ length: 34 }, (_, i) => String(i).padStart(4, "0")),
      "pause.json",
    ].sort()
  );
  for (let i = 0; i < 34; i++) {
    const dir = ORIGINAL + "cells/" + String(i).padStart(4, "0") + "/";
    assert(seen.has(dir + "claim.json"));
    if (i < 33) assert(seen.has(dir + "finish.json"));
  }
  assert(
    !exists(ORIGINAL + "cells/0033/finish.json"),
    "0033 remains unadjudicated"
  );
  assert(seen.has(ORIGINAL + "cells/pause.json"));
  assert(seen.has(ORIGINAL + "pause.json"));
  const grade = ORIGINAL + "cells/0033/grade-output.json";
  assert(seen.has(grade));
  assert.equal(read(grade).length, 0);
  const planFile = ORIGINAL + "candidate-plan-03/plan.json";
  assert(seen.has(planFile));
  assert.equal(hash(read(planFile)), pins.planSha);
  return true;
}
function checkOriginalPrefix() {
  const root = path.dirname(profile.originalRoot);
  // No recursive traversal, and no HOME/workspace reads, even for symlink entries.
  safeRead(profile.originalRoot, "cells/pause.json");
  return validateOriginalPrefix(
    {
      sealBytes: safeRead(
        profile.originalRoot,
        "execution-evidence-manifest-0033.json"
      ),
      read: (relative) => safeRead(root, relative),
      exists: (relative) => {
        try {
          fs.lstatSync(path.join(root, relative));
          return true;
        } catch (e) {
          if (e.code === "ENOENT") return false;
          throw e;
        }
      },
      cellNames: fs.readdirSync(profile.originalRoot + "/cells"),
    },
    {
      sealSha256: profile.originalExecutionSealSha256,
      head: profile.originalHead,
      planSha: profile.originalPlanSha,
    }
  );
}
function originalPrefixFiles() {
  checkOriginalPrefix();
  const seal = JSON.parse(
    safeRead(profile.originalRoot, "execution-evidence-manifest-0033.json")
  );
  return [
    profile.originalRoot + "/execution-evidence-manifest-0033.json",
    ...seal.entries.map((entry) =>
      path.join(path.dirname(profile.originalRoot), entry.path)
    ),
  ];
}
function loadInputs() {
  checkOriginalPrefix();
  const dir = profile.originalRoot + "/candidate-plan-03";
  const bytes = safeRead(dir, "plan.json");
  assert.equal(hash(bytes), profile.originalPlanSha);
  const original = JSON.parse(bytes);
  assert.equal(original.cells.length, 2646);
  const files = {};
  const add = (file, sha) => {
    const b = safeRead(dir, file);
    assert.equal(hash(b), sha, "original prompt/tool drift");
    files[file] = b;
  };
  add("system.txt", original.systemSha256);
  add(original.toolFile, original.toolSha256);
  for (const t of original.tasks)
    for (const [arm, file] of Object.entries(t.armUserFiles))
      add(file, t.userSha256ByArm[arm]);
  return { original, files };
}
function runtimeMetadata(original) {
  const e = { ...original.environmentPins };
  // Historical approval/restoration does not approve this new private closure.
  delete e.dependencyRestoration;
  Object.assign(e, {
    bridgePackage: profile.bridgePackage,
    bridgeSource: profile.bridgeSource,
    bridgeDependencyRoot: profile.bridgeDependencyRoot,
    bridgeDependencyTreeSha256: profile.bridgeDependencyTreeSha256,
    moduleRoot: profile.moduleRoot,
    moduleTreeSha256: profile.moduleTreeSha256,
    globalNpmRoot: profile.moduleRoot,
    globalNpmTreeSha256: profile.moduleTreeSha256,
    approvedForLive: false,
    preparationInstruction: 56,
  });
  return e;
}
function buildPlan({ original }, effective) {
  assert.equal(original.cells.length, 2646);
  const p = structuredClone(original);
  Object.assign(p, {
    schema: "qni-native-full-continuation-plan-v1",
    conditionName: profile.name,
    workspace: profile.workspace,
    preparationOnly: true,
    liveAuthorized: false,
    continuationOfFullStudy: true,
    firstSlot: 34,
    slotCount: 2646,
    plannedAnswers: 2612,
    originalPlannedAnswers: 2646,
    humanMessages: [...profile.humanMessages],
    effectivePiSystemSha256: hash(effective),
    environmentPins: runtimeMetadata(original),
    runtimeApproval: {
      instruction: 56,
      implementationAndPreparationOnly: true,
      liveExecuteGranted: false,
      originalRuntimeHead: profile.originalHead,
      privateRuntimeRequiresFreeze: true,
    },
    lineage: {
      originalPlan: profile.originalRoot + "/candidate-plan-03/plan.json",
      originalPlanSha256: profile.originalPlanSha,
      originalExecutionSealSha256: profile.originalExecutionSealSha256,
      originalHead: profile.originalHead,
      prefix0033: "unadjudicated; never finished or regraded",
    },
    history: {
      oldPilotsFrozen: true,
      originalPrefixFrozen: true,
      oldAnswersReused: false,
    },
    policy: {
      ...original.policy,
      plannedDenominator:
        "2612 continuation answers; original denominator 2646; prefix 0033 unadjudicated",
    },
    systemChangeDisclosure:
      "User prompt bytes unchanged; effective system CWD changes to the fresh continuation workspace.",
  });
  // CAPS are the original per-answer/finish and full-study bounds, not an expanded budget.
  p.cells = original.cells.slice(34).map((c, i) => {
    assert.equal(c.id, String(i + 34).padStart(4, "0"));
    return {
      ...c,
      conditionName: profile.name,
      workspace: profile.workspace,
      effectivePiSystemSha256: p.effectivePiSystemSha256,
      recordId: "full-continuation-v1/" + c.id,
    };
  });
  return p;
}
function checkPlanData(plan, expected) {
  assert.deepEqual(plan, expected);
  return true;
}
function renderSystem(system, workspace = profile.workspace) {
  const file =
    "/home/yasuhito/.pi/agent/install/releases/1.5.0/node_modules/@earendil-works/pi-coding-agent/dist/core/system-prompt.js";
  assert.equal(
    hash(safeRead(path.dirname(file), path.basename(file))),
    "5f68e89c31ba3d4d1af8ad2bfd0c7c548879d47ee6ab4aabee50a826100da32c"
  );
  const { buildSystemPrompt } = require(file);
  const render = (selectedTools) =>
    buildSystemPrompt({
      customPrompt: system.toString("utf8"),
      cwd: workspace,
      selectedTools,
    });
  const effective = render([]);
  assert.equal(effective, render(["qni"]));
  return effective;
}
function assertReadyPins(includePlan = true) {
  for (const key of [
    ...(includePlan ? ["planSha"] : []),
    "moduleTreeSha256",
    "bridgeDependencyTreeSha256",
  ])
    assert(/^[a-f0-9]{64}$/.test(profile[key]), "unready pin: " + key);
}
function checkPrivateSdkEntries(observed) {
  const expected = {
    sdkVersion: "0.3.308",
    nativePackageVersion: "0.3.308",
    sdkEntrySha256:
      "2134165c8a55a57099360e5f970a60586a8efc278d33404b6e50bdad43d7fdd3",
    nativeCliSha256:
      "356733f185fa988e6bf3aa9a555269fdd167982a2e2a80d3c8a78037bb92ad58",
  };
  for (const [key, value] of Object.entries(expected))
    assert.equal(observed[key], value, "private SDK entry drift: " + key);
  return true;
}
function verifyAcceptedRuntime(e) {
  assertReadyPins(false);
  assert.deepEqual(e, runtimeMetadata({ environmentPins: e }));
  assert.equal(process.execPath, profile.nodeBinary);
  assert.equal(process.version, "v26.12.1");
  assert.equal(e.nodeVersion, "v26.12.1");
  assert.equal(e.piVersion, "1.5.0");
  assert.equal(e.sdkVersion, "0.3.308");
  assert.equal(e.nativeCliVersion, "2.1.308");
  // One content capture per path, but every original tree and entry digest
  // remains independently checked. No capture survives this invocation.
  const pi =
    "/home/yasuhito/.pi/agent/install/releases/1.5.0/node_modules/@earendil-works/pi-coding-agent";
  const sdkEntry =
      profile.moduleRoot + "/@anthropic-ai/claude-agent-sdk/sdk.mjs",
    nativeCli =
      profile.moduleRoot + "/@anthropic-ai/claude-agent-sdk-linux-x64/claude";
  const snapshot = require("./qni_verify_snapshot").verifyFrozenSnapshot(
    {
      [profile.moduleRoot]: profile.moduleTreeSha256,
      [profile.bridgeDependencyRoot]: profile.bridgeDependencyTreeSha256,
      [profile.bridgePackage]: profile.bridgeTreeSha256,
    },
    {
      [profile.nodeBinary]: e.nodeSha256,
      [profile.bridgeSource]: profile.bridgeSourceSha256,
      [sdkEntry]: e.sdkEntrySha256,
      [nativeCli]: e.nativeCliSha256,
      [pi + "/dist/core/system-prompt.js"]: e.piSystemPromptSourceSha256,
      [pi + "/dist/core/model-runtime.js"]: e.piModelRuntimeSourceSha256,
    }
  );
  assert.equal(JSON.parse(safeRead(pi, "package.json")).version, "1.5.0");
  checkPrivateSdkEntries({
    sdkVersion: JSON.parse(
      safeRead(
        profile.moduleRoot,
        "@anthropic-ai/claude-agent-sdk/package.json"
      )
    ).version,
    nativePackageVersion: JSON.parse(
      safeRead(
        profile.moduleRoot,
        "@anthropic-ai/claude-agent-sdk-linux-x64/package.json"
      )
    ).version,
    sdkEntrySha256: snapshot.files[sdkEntry],
    nativeCliSha256: snapshot.files[nativeCli],
  });
  assert.equal(
    JSON.parse(safeRead(profile.bridgePackage, "package.json")).version,
    "0.9.3"
  );
  return true;
}
function checkContinuationPlan(output = profile.planDir) {
  assert.equal(output, profile.planDir);
  assertReadyPins();
  const inputs = loadInputs();
  const effective = renderSystem(inputs.files["system.txt"]);
  assert.equal(
    safeRead(output, "effective-system.txt").toString("utf8"),
    effective
  );
  const bytes = safeRead(output, "plan.json");
  assert.equal(hash(bytes), profile.planSha);
  const plan = JSON.parse(bytes);
  checkPlanData(plan, buildPlan(inputs, effective));
  verifyAcceptedRuntime(plan.environmentPins);
  for (const [file, bytes] of Object.entries(inputs.files))
    assert.deepEqual(safeRead(output, file), bytes);
  return true;
}
async function prepare(output = profile.planDir) {
  assert.equal(output, profile.planDir);
  assert(!fs.existsSync(output), "new candidate required");
  const inputs = loadInputs();
  const effective = renderSystem(inputs.files["system.txt"]);
  const plan = buildPlan(inputs, effective);
  verifyAcceptedRuntime(plan.environmentPins);
  let parent = path.dirname(output);
  while (!fs.existsSync(parent)) parent = path.dirname(parent);
  assert.equal(fs.realpathSync(parent), parent, "symlink output ancestor");
  process.umask(0o077);
  fs.mkdirSync(output, { recursive: true, mode: 0o700 });
  const write = (file, bytes) => {
    const f = path.join(output, file);
    fs.mkdirSync(path.dirname(f), { recursive: true, mode: 0o700 });
    fs.writeFileSync(f, bytes, { flag: "wx", mode: 0o600 });
  };
  for (const [file, bytes] of Object.entries(inputs.files)) write(file, bytes);
  write("effective-system.txt", effective);
  write("plan.json", JSON.stringify(plan, null, 2) + "\n");
  return {
    planSha: hash(safeRead(output, "plan.json")),
    readiness:
      "PREPARED; final HEAD, freeze, review and supervisor EXECUTE still required",
    liveAuthorized: false,
  };
}
if (require.main === module)
  (async () => {
    const [mode, ...extra] = process.argv.slice(2);
    assert.equal(extra.length, 0);
    if (mode === "--prepare") console.log(JSON.stringify(await prepare()));
    else {
      assert.equal(mode, "--check");
      checkContinuationPlan();
      console.log("Continuation verified; no model requests");
    }
  })().catch(() => {
    console.error("Continuation preparation/check refused; no model dispatch.");
    process.exitCode = 1;
  });
module.exports = {
  loadInputs,
  renderSystem,
  prepare,
  checkContinuationPlan,
  checkOriginalPrefix,
  originalPrefixFiles,
  validateOriginalPrefix,
  buildPlan,
  checkPlanData,
  runtimeMetadata,
  assertReadyPins,
  verifyAcceptedRuntime,
  checkPrivateSdkEntries,
  hash,
};
