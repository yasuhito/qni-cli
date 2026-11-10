// Offline fixed preparation only: no auth, dispatch or authority minting.
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const assert = require("node:assert/strict");
const native = require("./prepare_qni_native_verification_pilot");
const profile = require("./qni_native_full_profile");
const ROOT = path.resolve(__dirname, "..");
const BASE =
  "/home/yasuhito/.local/share/qni-evidence/model-effort-matrix-20261104";
const SNAPSHOT = BASE + "/full-study-plan-private/proposal-v1";
const OUTPUT = profile.planDir;
const INPUT = BASE + "/paired-native-verification-v2-private/candidate-plan-02";
const INPUT_SHA =
  "a4d4952a879bcee9e0514470a78cfec8c857692063179934fbe44253f0801654";
const TREE = "c8ed36f52b2ad3d27cc9477696d64d1d333f0594";
const SEED = "qni-native-full-2646-v1";
const APPROVED = Object.freeze({
  "FINAL.md":
    "796920291dc49fc45b2908a5c47763e5405ca5e3450ea8a6cc40628a70a2122f",
  "PROPOSED-SCHEDULE.json":
    "8e3e6f4e64782c4583ac2bf5c0e0a08e5ebfac14232c6f72a94e5191a3fdbbc4",
  "PROPOSED-PROMPT-MANIFEST.json":
    "1056b86ec17a5001b948ff2ad436bea438781fe84f8455c27693268f23120a2c",
  "PROPOSED-PROTOCOL.json":
    "1b01aadc5cbe3cfce324531756280695f0f0584cfa9b47fd1747a06b938142e0",
});
const { perModelArmTasks: _pilotTaskCount, ...nativeCaps } = native.CAPS;
const CAPS = Object.freeze({
  ...nativeCaps,
  plannedAnswers: 2646,
  perSettingArmTasks: 63,
  aggregateAnswerOsMs: 793800000,
  aggregateAnswerAndFinishMs: 873180000,
});
const SETTINGS = Object.freeze(
  [
    [
      "openai-codex",
      "gpt-6-luna",
      ["off", "low", "medium", "high", "xhigh", "max"],
    ],
    ["openai-codex", "gpt-6.1-sol", ["low", "medium", "high", "xhigh", "max"]],
    [
      "claude-bridge",
      "claude-sonnet-5-5",
      ["low", "medium", "high", "xhigh", "max"],
    ],
    [
      "claude-bridge",
      "claude-opus-5-5",
      ["low", "medium", "high", "xhigh", "max"],
    ],
  ].flatMap(([provider, model, efforts]) =>
    efforts.map((effort) =>
      Object.freeze({
        provider,
        model,
        effort,
        effectiveEffort: effort === "off" ? "none" : effort,
      })
    )
  )
);
const hash = (x) => crypto.createHash("sha256").update(x).digest("hex");
// Check every lexical component, including ancestors of the supplied root.
function safeRead(root, relative) {
  assert(path.isAbsolute(root));
  assert.equal(path.normalize(root), root);
  assert.equal(typeof relative, "string");
  assert(!path.isAbsolute(relative));
  assert(relative.split("/").every((x) => x && x !== "." && x !== ".."));
  let f = path.parse(root).root;
  for (const bit of [
    ...root.slice(f.length).split("/"),
    ...relative.split("/"),
  ]) {
    f = path.join(f, bit);
    assert(!fs.lstatSync(f).isSymbolicLink(), "symlink refused");
  }
  assert(fs.lstatSync(f).isFile());
  return fs.readFileSync(f);
}
function validateSchedule(cells) {
  assert.equal(cells.length, 2646);
  const tuples = new Set(),
    tasks = new Set(),
    counts = new Map(),
    taskFirst = new Map();
  let noToolsFirst = 0;
  for (let i = 0; i < cells.length; i += 2) {
    const a = cells[i],
      b = cells[i + 1];
    for (const [j, c] of [a, b].entries()) {
      assert.equal(c.id, String(i + j).padStart(4, "0"));
      assert.equal(c.pairId, "pair-" + String(i / 2).padStart(4, "0"));
      const setting = SETTINGS.find(
        (s) =>
          s.provider === c.provider &&
          s.model === c.model &&
          s.effort === c.effort
      );
      assert(setting, "unapproved setting");
      assert.equal(c.effectiveEffort, setting.effectiveEffort);
      assert(["no-tools", "qni-assisted"].includes(c.arm));
      assert.equal(typeof c.taskId, "string");
      const key = JSON.stringify([
        c.provider,
        c.model,
        c.effort,
        c.taskId,
        c.arm,
      ]);
      assert(!tuples.has(key), "duplicate tuple");
      tuples.add(key);
      tasks.add(c.taskId);
    }
    for (const key of [
      "provider",
      "model",
      "effort",
      "effectiveEffort",
      "taskId",
    ])
      assert.equal(a[key], b[key]);
    assert.notEqual(a.arm, b.arm);
    const key = JSON.stringify([a.provider, a.model, a.effort]);
    const n = counts.get(key) || [0, 0];
    n[0]++;
    n[1] += Number(a.arm === "no-tools");
    counts.set(key, n);
    taskFirst.set(
      a.taskId,
      (taskFirst.get(a.taskId) || 0) + Number(a.arm === "no-tools")
    );
    noToolsFirst += Number(a.arm === "no-tools");
  }
  assert.equal(tasks.size, 63);
  assert.equal(counts.size, 21);
  assert.equal(noToolsFirst, 662);
  for (const [total, first] of counts.values()) {
    assert.equal(total, 63);
    assert([31, 32].includes(first));
  }
  for (const first of taskFirst.values()) assert([10, 11].includes(first));
  return true;
}
function loadInputs() {
  assert.equal(
    require("node:child_process")
      .execFileSync(
        "/usr/bin/git",
        ["rev-parse", "HEAD:benchmarks/quantum-katas"],
        {
          cwd: ROOT,
          encoding: "utf8",
        }
      )
      .trim(),
    TREE,
    "fixed task tree required"
  );
  const bytes = {};
  for (const [file, sha] of Object.entries(APPROVED)) {
    bytes[file] = safeRead(SNAPSHOT, file);
    assert.equal(hash(bytes[file]), sha, "approved proposal hash: " + file);
  }
  const schedule = JSON.parse(bytes["PROPOSED-SCHEDULE.json"]),
    manifest = JSON.parse(bytes["PROPOSED-PROMPT-MANIFEST.json"]),
    protocol = JSON.parse(bytes["PROPOSED-PROTOCOL.json"]);
  assert.equal(schedule.seed, SEED);
  assert.equal(schedule.taskTree, TREE);
  validateSchedule(schedule.cells);
  assert.equal(protocol.taskTree, TREE);
  assert.equal(protocol.baseRuntimeHead, profile.inputSourceHead);
  assert.equal(protocol.seed, SEED);
  assert.equal(protocol.plannedAnswers, 2646);
  assert.deepEqual(protocol.settings, SETTINGS);
  assert.deepEqual(protocol.caps, CAPS);
  assert.equal(protocol.scheduleSha256, APPROVED["PROPOSED-SCHEDULE.json"]);
  assert.equal(
    protocol.promptManifestSha256,
    APPROVED["PROPOSED-PROMPT-MANIFEST.json"]
  );
  assert.equal(manifest.methodVersion, "native-verification-v2");
  assert.equal(manifest.sourceHead, profile.inputSourceHead);
  assert.equal(manifest.taskTree, TREE);
  assert.equal(manifest.taskCount, 63);
  assert.equal(manifest.armPromptCount, 126);
  assert.equal(manifest.entries.length, 63);
  assert.deepEqual(
    [...new Set(manifest.entries.map((t) => t.taskId))].sort(),
    [...new Set(schedule.cells.map((c) => c.taskId))].sort()
  );
  const files = {
    "system.txt": safeRead(SNAPSHOT, "proposed-system.txt"),
    "qni-tool.json": safeRead(SNAPSHOT, "proposed-qni-tool.json"),
  };
  assert.equal(hash(files["system.txt"]), manifest.systemSha256);
  assert.equal(hash(files["qni-tool.json"]), profile.toolSha);
  assert.equal(manifest.toolSha256, profile.toolSha);
  for (const t of manifest.entries) {
    assert.equal(
      hash(safeRead(ROOT, "benchmarks/quantum-katas/" + t.taskId + ".md")),
      t.taskFileSha256
    );
    assert.deepEqual(Object.keys(t.arms).sort(), ["no-tools", "qni-assisted"]);
    for (const [arm, a] of Object.entries(t.arms)) {
      assert.equal(a.file, "proposed-prompts/" + t.taskId + "/" + arm + ".txt");
      const b = safeRead(SNAPSHOT, a.file);
      assert.equal(hash(b), a.sha256);
      assert.equal(b.length, a.utf8Bytes);
      files["prompts/" + t.taskId + "/" + arm + ".txt"] = b;
    }
  }
  const baseBytes = safeRead(INPUT, "plan.json");
  assert.equal(hash(baseBytes), INPUT_SHA);
  const base = JSON.parse(baseBytes);
  for (const pin of base.sourcePins)
    assert.equal(
      hash(safeRead(path.dirname(pin.file), path.basename(pin.file))),
      pin.sha256
    );
  return { base, schedule, manifest, files };
}
function dependencyRestoration() {
  return {
    root: profile.bridgeDependencyRoot,
    wholeTreeSha256: profile.bridgeDependencyTreeSha256,
    changeCase: {
      version: profile.changeCaseVersion,
      integrity: profile.changeCaseIntegrity,
      wholeTreeSha256: profile.changeCaseTreeSha256,
    },
    method:
      "only missing lockfile runtime dependency restored offline from approved cache; no transitive dependencies restored",
    noNpmInstall: true,
    noDownload: true,
    noLifecycleScripts: true,
    noGlobalChanges: true,
    noSdkDowngrade: true,
    sdkVersion: "0.3.308",
    piVersion: "1.5.0",
    priorAcceptanceHelper: {
      instruction: 52,
      defect: "earlier acceptance helper wrote wrong success flags on failure",
      retainedFailures: ["02", "03"],
      validAcceptance: false,
      correctedFutureHelper:
        "derive success flags from actual completed results",
    },
    evidenceRoot:
      BASE + "/full-study-plan-private/implementation-private/restoration-53",
    evidenceFiles: [
      "RESOLUTION.json",
      "RUNTIME-IMPORT-GRAPH.json",
      "OFFLINE-RESTORE.json",
    ],
  };
}
// Static named link identities: never execute Bridge or import its SDK graph.
function providedDependencyLinks() {
  const modules = profile.bridgeDependencyRoot + "/node_modules";
  const links = {
    [path.dirname(profile.bridgePackage) + "/node_modules"]: modules,
  };
  for (const name of [
    "@anthropic-ai/claude-agent-sdk",
    "@modelcontextprotocol/sdk",
    "cc-session-io",
    "typebox",
  ])
    links[modules + "/" + name] = profile.globalNpmRoot + "/" + name;
  for (const name of ["pi-ai", "pi-coding-agent", "pi-tui"])
    links[modules + "/@earendil-works/" + name] =
      "/home/yasuhito/.pi/agent/install/releases/1.5.0/node_modules/@earendil-works/" +
      name;
  return links;
}
function verifyProvidedDependencies(realpath = fs.realpathSync) {
  for (const [link, target] of Object.entries(providedDependencyLinks()))
    assert.equal(realpath(link), target, "provided dependency drift: " + link);
  return true;
}
// Historical candidate contributes method policy and source lineage, not runtime identity.
function runtimeApproval() {
  return {
    instruction: 53,
    bridgeApprovalInstruction: 52,
    dependencyRestoration: dependencyRestoration(),
    methodScopeProposalSha256: APPROVED["FINAL.md"],
    liveExecuteGranted: false,
    bridge: {
      package: profile.bridgePackage,
      source: profile.bridgeSource,
      sourceSha256: profile.bridgeSourceSha256,
      wholeTreeSha256: profile.bridgeTreeSha256,
      versionLabel: "0.9.3",
      construction:
        "upstream git archive 874fa7c2678456336f23b64e784e2057e608d83e plus byte-verified committed setting-sources patch",
      independentCopies: [
        {
          provenance: "raw-private archived 2026-11-04",
          wholeTreeSha256: profile.bridgeTreeSha256,
        },
        {
          provenance:
            "fresh upstream git archive plus byte-verified committed patch",
          wholeTreeSha256: profile.bridgeTreeSha256,
        },
      ],
      pilotWholeTreeSha256:
        "b5195a769ea0a0f392c6666934a59caf9be90bdac5cce35ff10d201ae281ba71",
      pilotWholeTreeIdentity: "DIFFERENT",
      oldNonarchivedEntry: "unidentified; unexplained",
    },
    globalNpm: {
      acceptanceHumanMessages: [49, 52],
      root: profile.globalNpmRoot,
      oldTreeSha256:
        "cd393fff56e3c908e573728c0a13e2f2ae85d8e0d80123c28e914e1e861f31b6",
      acceptedTreeSha256: profile.globalNpmTreeSha256,
      rationale:
        "human49 mtime-based: only global Bridge 0.11 and .package-lock mtimes newer; no elsewhere directory addition/removal evidence; NOT cryptographic proof",
      cryptographicHistoricalDiffProof: false,
      exactHistoricalFileDiff: null,
      globalBridgeChangedByPreparation: false,
    },
  };
}
function restoredEnvironment(base) {
  // Keep method-compatible entry pins, replacing all historical runtime locations.
  return {
    ...base.environmentPins,
    bridgeSource: profile.bridgeSource,
    bridgeSourceSha256: profile.bridgeSourceSha256,
    bridgeVersion: "0.9.3",
    bridgePackage: profile.bridgePackage,
    bridgeWholeTreeSha256: profile.bridgeTreeSha256,
    bridgeConstruction: "patched git archive 874fa7c",
    bridgeDependencyRoot: profile.bridgeDependencyRoot,
    bridgeDependencyTreeSha256: profile.bridgeDependencyTreeSha256,
    changeCaseVersion: profile.changeCaseVersion,
    changeCaseTreeSha256: profile.changeCaseTreeSha256,
    changeCaseIntegrity: profile.changeCaseIntegrity,
    dependencyRestoration: dependencyRestoration(),
    globalNpmRoot: profile.globalNpmRoot,
    globalNpmTreeSha256: profile.globalNpmTreeSha256,
    nodeBinary: profile.nodeBinary,
  };
}
// Read-only acceptance checks: no auth, executable dependency imports, lifecycle or installs.
function verifyAcceptedRuntime(environmentPins) {
  const e = environmentPins;
  for (const [key, value] of Object.entries({
    bridgeSource: profile.bridgeSource,
    bridgeSourceSha256: profile.bridgeSourceSha256,
    bridgePackage: profile.bridgePackage,
    bridgeWholeTreeSha256: profile.bridgeTreeSha256,
    globalNpmRoot: profile.globalNpmRoot,
    globalNpmTreeSha256: profile.globalNpmTreeSha256,
    nodeBinary: profile.nodeBinary,
    bridgeDependencyRoot: profile.bridgeDependencyRoot,
    bridgeDependencyTreeSha256: profile.bridgeDependencyTreeSha256,
    changeCaseVersion: profile.changeCaseVersion,
    changeCaseTreeSha256: profile.changeCaseTreeSha256,
    changeCaseIntegrity: profile.changeCaseIntegrity,
  }))
    assert.equal(e[key], value, "fixed runtime metadata drift: " + key);
  assert.equal(
    process.execPath,
    profile.nodeBinary,
    "fixed absolute Node required"
  );
  assert.equal(process.version, "v26.12.1");
  assert.equal(process.version, e.nodeVersion);
  assert.deepEqual(e.dependencyRestoration, dependencyRestoration());
  verifyProvidedDependencies();
  const modules = profile.bridgeDependencyRoot + "/node_modules";
  for (const [name, version] of Object.entries({
    "change-case": "5.4.4",
    "@anthropic-ai/claude-agent-sdk": "0.3.308",
    "@modelcontextprotocol/sdk": "1.32.1",
    "cc-session-io": "0.4.1",
    typebox: "1.3.30",
    "@earendil-works/pi-ai": "1.5.0",
    "@earendil-works/pi-coding-agent": "1.5.0",
    "@earendil-works/pi-tui": "1.5.0",
  })) {
    const root = fs.realpathSync(modules + "/" + name);
    assert.equal(JSON.parse(safeRead(root, "package.json")).version, version);
  }
  const check = (file, sha) =>
    assert.equal(
      hash(safeRead(path.dirname(file), path.basename(file))),
      sha,
      "accepted runtime entry drift: " + file
    );
  check(profile.nodeBinary, e.nodeSha256);
  check(profile.bridgeSource, profile.bridgeSourceSha256);
  const pi =
    "/home/yasuhito/.pi/agent/install/releases/1.5.0/node_modules/@earendil-works/pi-coding-agent/dist/core/";
  check(pi + "system-prompt.js", e.piSystemPromptSourceSha256);
  check(pi + "model-runtime.js", e.piModelRuntimeSourceSha256);
  const sdk = profile.globalNpmRoot + "/@anthropic-ai/";
  check(sdk + "claude-agent-sdk/sdk.mjs", e.sdkEntrySha256);
  check(sdk + "claude-agent-sdk-linux-x64/claude", e.nativeCliSha256);
  assert.equal(
    JSON.parse(safeRead(sdk + "claude-agent-sdk", "package.json")).version,
    "0.3.308"
  );
  assert.equal(
    JSON.parse(safeRead(profile.bridgePackage, "package.json")).version,
    "0.9.3"
  );
  assert(
    !fs.existsSync(profile.bridgePackage + "/node_modules"),
    "Bridge package must remain byte-exact without dependencies inside"
  );
  const { treeHash } = require("./qni_assistance_pilot");
  assert.equal(
    treeHash(profile.bridgePackage),
    profile.bridgeTreeSha256,
    "accepted Bridge tree drift"
  );
  assert.equal(
    treeHash(profile.globalNpmRoot),
    profile.globalNpmTreeSha256,
    "accepted global npm tree drift"
  );
  assert.equal(
    treeHash(profile.bridgeDependencyRoot),
    profile.bridgeDependencyTreeSha256,
    "accepted dependency tree drift"
  );
  assert.equal(
    treeHash(modules + "/change-case"),
    profile.changeCaseTreeSha256,
    "accepted change-case tree drift"
  );
  assert.equal(treeHash(ROOT + "/dist"), e.compiledTreeSha256);
  return true;
}
function buildPlan({ base, schedule, manifest }, effective) {
  const tasks = manifest.entries.map((t) => ({
    taskId: t.taskId,
    availableGates: t.availableGates,
    taskFileSha256: t.taskFileSha256,
    systemFile: "system.txt",
    systemSha256: manifest.systemSha256,
    armUserFiles: Object.fromEntries(
      Object.keys(t.arms).map((arm) => [
        arm,
        "prompts/" + t.taskId + "/" + arm + ".txt",
      ])
    ),
    userSha256ByArm: Object.fromEntries(
      Object.entries(t.arms).map(([arm, a]) => [arm, a.sha256])
    ),
  }));
  const policy = {
    ...base.policy,
    plannedDenominator:
      "63 per setting/arm; 2646 planned; report attempted/planned and bounds after pause",
  };
  // Deliberately select metadata: do not inherit pilot/full/high-only settings.
  const p = {
    schema: "qni-native-full-study-plan-v1",
    conditionName: profile.name,
    preparationOnly: true,
    fixtureOnly: false,
    liveAuthorized: false,
    sourceHead: profile.inputSourceHead,
    humanMessages: [...profile.humanMessages],
    lineage: {
      baseCandidate: INPUT,
      baseCandidateSha256: INPUT_SHA,
      previousFullCandidate: path.dirname(OUTPUT) + "/candidate-plan-01",
      previousFullCandidateSha256:
        "9849bdb16473d717309030ec0a13939a0acec322c78f30bf30ce471943937fe6",
      previousFullCandidate02: path.dirname(OUTPUT) + "/candidate-plan-02",
      previousFullCandidate02Sha256:
        "27178b7e919eff4df647a670ec1c1bc0c24ad81a8f42cd09bf626f15673ee360",
      oldRuntimeInherited: false,
    },
    runtimeApproval: runtimeApproval(),
    approvedProposalSha256: APPROVED["FINAL.md"],
    approvedSnapshot: { root: SNAPSHOT, hashes: APPROVED },
    sourcePins: base.sourcePins,
    environmentPins: restoredEnvironment(base),
    taskTree: TREE,
    seed: SEED,
    orderAlgorithm: schedule.recipe,
    settings: SETTINGS,
    workspace: profile.workspace,
    caps: CAPS,
    systemSha256: manifest.systemSha256,
    effectivePiSystemSha256: hash(effective),
    toolFile: "qni-tool.json",
    toolSha256: profile.toolSha,
    tasks,
    comparison: base.comparison,
    verificationContract: base.verificationContract,
    policy,
    captureFields: base.captureFields,
    authScope: base.authScope,
    requiredBeforeLive: [
      "latest complete checks and independent review",
      "exact runtime head/protocol/freeze/checkedcommands supervisor EXECUTE",
    ],
    history: { oldPilotsFrozen: true, oldAnswersReused: false },
    cells: [],
  };
  p.cells = schedule.cells.map((c) => {
    const t = tasks.find((t) => t.taskId === c.taskId);
    return {
      ...c,
      conditionName: p.conditionName,
      workspace: p.workspace,
      userFile: t.armUserFiles[c.arm],
      userSha256: t.userSha256ByArm[c.arm],
      systemSha256: p.systemSha256,
      effectivePiSystemSha256: p.effectivePiSystemSha256,
      declaredTools: c.arm === "qni-assisted" ? ["qni"] : [],
      recordId: "full-v1/" + c.id,
      requiresFreshSession: true,
    };
  });
  for (const runtime of [p.environmentPins, p.sourcePins, p.workspace])
    assert(
      !JSON.stringify(runtime).includes("/tmp/"),
      "temporary runtime path refused"
    );
  return p;
}
function checkPlanData(plan, expected) {
  assert.deepEqual(plan, expected);
  return true;
}
function renderSystem(system) {
  const sdk =
    "/home/yasuhito/.pi/agent/install/releases/1.5.0/node_modules/@earendil-works/pi-coding-agent/dist/core/system-prompt.js";
  assert.equal(
    hash(safeRead(path.dirname(sdk), path.basename(sdk))),
    "5f68e89c31ba3d4d1af8ad2bfd0c7c548879d47ee6ab4aabee50a826100da32c"
  );
  const {
    buildSystemPrompt,
  } = require("/home/yasuhito/.pi/agent/install/releases/1.5.0/node_modules/@earendil-works/pi-coding-agent/dist/core/system-prompt.js");
  const effective = buildSystemPrompt({
    customPrompt: system.toString("utf8"),
    cwd: profile.workspace,
    selectedTools: [],
  });
  assert.equal(
    effective,
    buildSystemPrompt({
      customPrompt: system.toString("utf8"),
      cwd: profile.workspace,
      selectedTools: ["qni"],
    })
  );
  return effective;
}
// Synchronous caller seam; verify actual rendering for both arms, never auth.
function checkFullPlan(output = OUTPUT) {
  assert.equal(output, OUTPUT);
  const inputs = loadInputs();
  verifyAcceptedRuntime(restoredEnvironment(inputs.base));
  const effective = safeRead(output, "effective-system.txt");
  assert.equal(
    effective.toString("utf8"),
    renderSystem(inputs.files["system.txt"])
  );
  const plan = JSON.parse(safeRead(output, "plan.json"));
  checkPlanData(plan, buildPlan(inputs, effective));
  for (const [file, bytes] of Object.entries(inputs.files))
    assert.deepEqual(safeRead(output, file), bytes);
  return true;
}
async function prepare(output = OUTPUT) {
  assert.equal(output, OUTPUT, "fixed output only");
  assert(!fs.existsSync(output), "new candidate required");
  process.umask(0o077);
  const inputs = loadInputs();
  verifyAcceptedRuntime(restoredEnvironment(inputs.base));
  const effective = renderSystem(inputs.files["system.txt"]);
  const plan = buildPlan(inputs, effective);
  // Reject symlink ancestors before the first write, including existing parent.
  let parent = path.dirname(output);
  while (!fs.existsSync(parent)) parent = path.dirname(parent);
  assert.equal(fs.realpathSync(parent), parent, "symlink output ancestor");
  fs.mkdirSync(path.dirname(output), { recursive: true, mode: 0o700 });
  fs.mkdirSync(output, { mode: 0o700 });
  const write = (file, bytes) => {
    const f = path.join(output, file);
    fs.mkdirSync(path.dirname(f), { recursive: true, mode: 0o700 });
    fs.writeFileSync(f, bytes, { mode: 0o600, flag: "wx" });
  };
  for (const [file, bytes] of Object.entries(inputs.files)) write(file, bytes);
  write("effective-system.txt", effective);
  write("plan.json", JSON.stringify(plan, null, 2) + "\n");
  checkFullPlan();
  return {
    planSha: hash(safeRead(output, "plan.json")),
    toolSha: plan.toolSha256,
    systemSha: plan.systemSha256,
    effectiveSystemSha: plan.effectivePiSystemSha256,
  };
}
if (require.main === module)
  (async () => {
    const [mode, ...extra] = process.argv.slice(2);
    assert.equal(extra.length, 0);
    if (mode === "--prepare") console.log(JSON.stringify(await prepare()));
    else {
      assert.equal(mode, "--check");
      checkFullPlan();
      console.log("full study verified; no auth/model requests");
    }
  })().catch(() => {
    console.error("Full-study preparation refused; no model dispatch.");
    process.exitCode = 1;
  });
module.exports = {
  prepare,
  checkFullPlan,
  checkPlanData,
  buildPlan,
  validateSchedule,
  safeRead,
  CAPS,
  SETTINGS,
  OUTPUT,
  SNAPSHOT,
  APPROVED,
  loadInputs,
  renderSystem,
  verifyAcceptedRuntime,
  providedDependencyLinks,
  verifyProvidedDependencies,
};
