const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const full = require("./prepare_qni_native_full_study");
const profile = require("./qni_native_full_profile");
function schedule() {
  const cells = [];
  for (const [ci, condition] of full.SETTINGS.entries())
    for (let ti = 0; ti < 63; ti++) {
      const first = (ci + ti) % 2 ? "qni-assisted" : "no-tools";
      const pairId = "pair-" + String(cells.length / 2).padStart(4, "0");
      for (const arm of [
        first,
        first === "no-tools" ? "qni-assisted" : "no-tools",
      ])
        cells.push({
          id: String(cells.length).padStart(4, "0"),
          pairId,
          ...condition,
          taskId: "task/" + ti,
          arm,
        });
    }
  return cells;
}
test("fixed full profile and native caps, no implicit authority", () => {
  assert.equal(profile.slotCount, 2646);
  assert.equal(profile.idWidth, 4);
  assert.equal(profile.fullStudy, true);
  assert.deepEqual(profile.humanMessages, [34, 43, 46, 49, 52, 53]);
  assert.equal(full.CAPS.aggregateAnswerOsMs, 793800000);
  assert.equal(full.CAPS.aggregateAnswerAndFinishMs, 873180000);
  assert.equal(full.CAPS.visibleTurns, 64);
  assert.equal(full.CAPS.qniCalls, 128);
  assert.equal(profile.finalGo, undefined);
});
test("21 mappings, coverage, adjacent order and duplicate rejection", () => {
  const cells = schedule();
  assert.equal(full.validateSchedule(cells), true);
  for (const mutate of [
    (c) => (c[0].effectiveEffort = "invalid"),
    (c) => (c[0].provider = "openrouter"),
    (c) => (c[0].model = "other"),
    (c) => (c[0].arm = c[1].arm),
    (c) => c.reverse(),
    (c) => (c[2] = { ...c[0] }),
    (c) => c.pop(),
  ]) {
    const changed = structuredClone(cells);
    mutate(changed);
    assert.throws(() => full.validateSchedule(changed));
  }
});
test("safe reader rejects traversal, absolute paths and symlinks", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "qni-full-profile-"));
  try {
    fs.writeFileSync(dir + "/ok", "bytes");
    fs.symlinkSync("ok", dir + "/link");
    assert.equal(full.safeRead(dir, "ok").toString(), "bytes");
    for (const name of ["../ok", "/ok", "./ok", "link", "a//b"])
      assert.throws(() => full.safeRead(dir, name));
  } finally {
    fs.rmSync(dir, { recursive: true });
  }
});
test("arbitrary live output refuses before any writes or SDK imports", async () => {
  await assert.rejects(full.prepare("/tmp/not-approved-qni-output"));
});
test("pure plan checker rejects metadata, caps, schedule and prompt changes", () => {
  const expected = {
    schema: "fixture",
    cells: schedule(),
    caps: full.CAPS,
    tasks: [
      { taskFileSha256: "bound", userSha256ByArm: { "no-tools": "immutable" } },
    ],
    approvedProposalSha256: "approved",
    toolSha256: profile.toolSha,
  };
  assert.equal(full.checkPlanData(expected, expected), true);
  for (const mutate of [
    (p) => (p.caps.qniCalls = 12),
    (p) => (p.cells[0].effectiveEffort = "invalid"),
    (p) => (p.tasks[0].taskFileSha256 = "changed"),
    (p) => (p.tasks[0].userSha256ByArm["no-tools"] = "changed"),
    (p) => (p.approvedProposalSha256 = "changed"),
    (p) => (p.toolSha256 = "changed"),
    (p) => (p.finalGo = true),
  ]) {
    const p = structuredClone(expected);
    mutate(p);
    assert.throws(() => full.checkPlanData(p, expected));
  }
});
test("existing fixed output refuses before reading any proposal or loading SDK", async () => {
  const saved = fs.existsSync;
  try {
    fs.existsSync = (p) => (p === full.OUTPUT ? true : saved(p));
    await assert.rejects(full.prepare(), /new candidate required/);
  } finally {
    fs.existsSync = saved;
  }
});
test(
  "immutable approved snapshot and canonical complete plan",
  { skip: !fs.existsSync(full.SNAPSHOT) && "private snapshot unavailable" },
  () => {
    const inputs = full.loadInputs();
    const p = full.buildPlan(inputs, "pure effective-system fixture");
    assert.equal(p.cells.length, 2646);
    assert.equal(p.tasks.length, 63);
    assert.equal(p.caps.perModelArmTasks, undefined);
    assert.deepEqual(p.caps, full.CAPS);
    assert.equal(p.approvedProposalSha256, full.APPROVED["FINAL.md"]);
    assert.deepEqual(p.humanMessages, [34, 43, 46, 49, 52, 53]);
    assert.equal(p.runtimeApproval.instruction, 53);
    assert.equal(p.runtimeApproval.bridgeApprovalInstruction, 52);
    assert.equal(
      p.runtimeApproval.dependencyRestoration.changeCase.integrity,
      profile.changeCaseIntegrity
    );
    assert.equal(
      p.environmentPins.bridgeDependencyRoot,
      profile.bridgeDependencyRoot
    );
    assert.equal(p.runtimeApproval.bridge.pilotWholeTreeIdentity, "DIFFERENT");
    assert(!JSON.stringify(p).includes("/tmp/"));
    assert.deepEqual(p.settings, full.SETTINGS);
    assert.equal(p.liveAuthorized, false);
    assert.equal(p.finalGo, undefined);
    assert.equal(p.history.oldAnswersReused, false);
    assert.equal(p.verificationContract.successfulActualRunOrExpect, true);
    assert.equal(
      full.checkPlanData(
        p,
        full.buildPlan(inputs, "pure effective-system fixture")
      ),
      true
    );
    const changed = structuredClone(p);
    // A structurally valid alternative order is still not the approved schedule.
    [changed.cells[0], changed.cells[2]] = [changed.cells[2], changed.cells[0]];
    assert.throws(() => full.checkPlanData(changed, p));
    for (const t of p.tasks) {
      assert.equal(t.systemSha256, p.systemSha256);
      assert.match(t.taskFileSha256, /^[a-f0-9]{64}$/);
      for (const arm of ["no-tools", "qni-assisted"]) {
        const b = inputs.files[t.armUserFiles[arm]];
        assert.equal(
          require("node:crypto").createHash("sha256").update(b).digest("hex"),
          t.userSha256ByArm[arm]
        );
      }
    }
  }
);
const sdk =
  "/home/yasuhito/.pi/agent/install/releases/1.5.0/node_modules/@earendil-works/pi-coding-agent/dist/core/system-prompt.js";
test(
  "fixed SDK renders identical arm systems at fixed full workspace",
  {
    skip:
      (!fs.existsSync(sdk) || !fs.existsSync(full.SNAPSHOT)) &&
      "fixed SDK/private snapshot unavailable",
  },
  () => {
    const inputs = full.loadInputs();
    const effective = full.renderSystem(inputs.files["system.txt"]);
    assert.equal(typeof effective, "string");
    assert(
      effective.startsWith(inputs.files["system.txt"].toString("utf8").trim())
    );
    assert(effective.includes("<cwd>\n" + profile.workspace + "\n</cwd>"));
  }
);

test("restored candidate and pure deterministic runtime approval reject drift", () => {
  assert(profile.planDir.endsWith("/candidate-plan-03"));
  assert.equal(profile.workspace, profile.planDir + "/active-workspace");
  assert.match(profile.planSha, /^[a-f0-9]{64}$/);
  // Deliberately poisoned historical runtime must not become executable metadata.
  const inputs = {
    base: {
      sourcePins: [],
      environmentPins: { bridgeSource: "/tmp/old" },
      policy: {},
      comparison: {},
      verificationContract: {},
      captureFields: [],
      authScope: {},
    },
    schedule: { recipe: "fixture", cells: schedule() },
    manifest: {
      systemSha256: "fixture",
      entries: Array.from({ length: 63 }, (_, i) => ({
        taskId: "task/" + i,
        availableGates: [],
        taskFileSha256: "fixture",
        arms: { "no-tools": { sha256: "a" }, "qni-assisted": { sha256: "b" } },
      })),
    },
  };
  const p = full.buildPlan(inputs, "effective fixture");
  assert.equal(p.environmentPins.bridgeSource, profile.bridgeSource);
  assert.equal(
    p.environmentPins.bridgeWholeTreeSha256,
    profile.bridgeTreeSha256
  );
  assert.equal(p.runtimeApproval.instruction, 53);
  assert.equal(p.runtimeApproval.bridgeApprovalInstruction, 52);
  const restoration = p.runtimeApproval.dependencyRestoration;
  assert.equal(restoration.priorAcceptanceHelper.validAcceptance, false);
  assert.deepEqual(restoration.priorAcceptanceHelper.retainedFailures, [
    "02",
    "03",
  ]);
  assert.equal(restoration.root, profile.bridgeDependencyRoot);
  assert.equal(restoration.wholeTreeSha256, profile.bridgeDependencyTreeSha256);
  assert.deepEqual(restoration.changeCase, {
    version: "5.4.4",
    integrity: profile.changeCaseIntegrity,
    wholeTreeSha256: profile.changeCaseTreeSha256,
  });
  for (const key of [
    "noNpmInstall",
    "noDownload",
    "noLifecycleScripts",
    "noGlobalChanges",
    "noSdkDowngrade",
  ])
    assert.equal(restoration[key], true);
  assert.equal(
    p.environmentPins.bridgeDependencyRoot,
    profile.bridgeDependencyRoot
  );
  assert.equal(
    p.environmentPins.bridgeDependencyTreeSha256,
    profile.bridgeDependencyTreeSha256
  );
  assert.equal(
    p.lineage.previousFullCandidate02Sha256,
    "27178b7e919eff4df647a670ec1c1bc0c24ad81a8f42cd09bf626f15673ee360"
  );
  assert.equal(p.runtimeApproval.bridge.pilotWholeTreeIdentity, "DIFFERENT");
  assert.equal(
    p.runtimeApproval.bridge.oldNonarchivedEntry,
    "unidentified; unexplained"
  );
  assert.equal(
    p.runtimeApproval.globalNpm.cryptographicHistoricalDiffProof,
    false
  );
  assert.equal(
    p.runtimeApproval.globalNpm.acceptedTreeSha256,
    profile.globalNpmTreeSha256
  );
  assert(!JSON.stringify(p.environmentPins).includes("/tmp/"));
  for (const mutate of [
    (x) => (x.environmentPins.bridgeSource = "/tmp/old"),
    (x) => (x.environmentPins.bridgeWholeTreeSha256 = "b519"),
    (x) => (x.runtimeApproval.instruction = 46),
    (x) => (x.environmentPins.bridgeDependencyTreeSha256 = "changed"),
    (x) => (x.runtimeApproval.dependencyRestoration.noSdkDowngrade = false),
    (x) =>
      (x.runtimeApproval.dependencyRestoration.changeCase.integrity =
        "changed"),
    (x) => (x.runtimeApproval.bridge.pilotWholeTreeIdentity = "SAME"),
    (x) =>
      (x.runtimeApproval.globalNpm.cryptographicHistoricalDiffProof = true),
    (x) =>
      (x.workspace = x.workspace.replace(
        "candidate-plan-03",
        "candidate-plan-01"
      )),
  ]) {
    const changed = structuredClone(p);
    mutate(changed);
    assert.throws(() =>
      full.checkPlanData(changed, full.buildPlan(inputs, "effective fixture"))
    );
  }
  assert.throws(() =>
    full.checkFullPlan(
      profile.planDir.replace("candidate-plan-03", "candidate-plan-01")
    )
  );
});

test("fixed runtime metadata drift refuses before optional runtime IO", (t) => {
  const environment = full.buildPlan(
    {
      base: { sourcePins: [], environmentPins: {}, policy: {} },
      schedule: { recipe: "fixture", cells: [] },
      manifest: { entries: [], systemSha256: "fixture" },
    },
    "effective fixture"
  ).environmentPins;
  let reads = 0;
  t.mock.method(fs, "readFileSync", () => {
    reads++;
    throw new Error("optional runtime must not be read");
  });
  for (const key of [
    "bridgeSource",
    "bridgeWholeTreeSha256",
    "globalNpmTreeSha256",
    "bridgeDependencyRoot",
    "bridgeDependencyTreeSha256",
    "nodeBinary",
  ]) {
    const drift = { ...environment, [key]: "changed" };
    assert.throws(
      () => full.verifyAcceptedRuntime(drift),
      /fixed runtime metadata drift/
    );
  }
  assert.equal(reads, 0);
});

test("legacy SDK entry SHA drift is rejected with wholly synthetic filesystem metadata", (t) => {
  const crypto = require("node:crypto"),
    bytes = Buffer.from("synthetic runtime bytes"),
    digest = crypto.createHash("sha256").update(bytes).digest("hex");
  const environment = full.buildPlan(
    {
      base: { sourcePins: [], environmentPins: {}, policy: {} },
      schedule: { recipe: "fixture", cells: [] },
      manifest: { entries: [], systemSha256: "fixture" },
    },
    "effective fixture"
  ).environmentPins;
  Object.assign(environment, {
    nodeVersion: "v26.12.1",
    nodeSha256: digest,
    piSystemPromptSourceSha256: digest,
    piModelRuntimeSourceSha256: digest,
    sdkEntrySha256: "0".repeat(64),
  });
  for (const [key, value] of [
    ["execPath", profile.nodeBinary],
    ["version", "v26.12.1"],
  ]) {
    const descriptor = Object.getOwnPropertyDescriptor(process, key);
    Object.defineProperty(process, key, { ...descriptor, value });
    t.after(() => Object.defineProperty(process, key, descriptor));
  }
  // Keep the unrelated upstream Bridge digest synthetic; the SDK digest under test uses real SHA-256.
  const bridgeBytes = Buffer.from("synthetic accepted Bridge"),
    createHash = crypto.createHash;
  t.mock.method(crypto, "createHash", function (...args) {
    const h = createHash.apply(crypto, args),
      update = h.update.bind(h),
      digestHash = h.digest.bind(h);
    let bridge = false;
    h.update = function (value, ...rest) {
      bridge ||= value === bridgeBytes;
      update(value, ...rest);
      return h;
    };
    h.digest = function (encoding) {
      return bridge ? profile.bridgeSourceSha256 : digestHash(encoding);
    };
    return h;
  });
  const links = full.providedDependencyLinks(),
    versions = {
      "@anthropic-ai/claude-agent-sdk": "0.3.308",
      "@modelcontextprotocol/sdk": "1.32.1",
      "cc-session-io": "0.4.1",
      "change-case": "5.4.4",
      typebox: "1.3.30",
      "@earendil-works/pi-ai": "1.5.0",
      "@earendil-works/pi-coding-agent": "1.5.0",
      "@earendil-works/pi-tui": "1.5.0",
    };
  t.mock.method(fs, "realpathSync", (file) => links[file] ?? file);
  t.mock.method(fs, "lstatSync", () => ({
    isSymbolicLink: () => false,
    isFile: () => true,
  }));
  t.mock.method(fs, "readFileSync", (file) => {
    if (file === profile.bridgeSource) return bridgeBytes;
    if (file.endsWith("/package.json")) {
      const entry = Object.entries(versions).find(([name]) =>
        file.endsWith("/" + name + "/package.json")
      );
      assert(entry, "unexpected synthetic package read");
      return Buffer.from(JSON.stringify({ version: entry[1] }));
    }
    assert(
      [
        profile.nodeBinary,
        sdk.replace("system-prompt.js", "model-runtime.js"),
        sdk,
        profile.globalNpmRoot + "/@anthropic-ai/claude-agent-sdk/sdk.mjs",
      ].includes(file),
      "unexpected synthetic runtime read"
    );
    return bytes;
  });
  assert.throws(
    () => full.verifyAcceptedRuntime(environment),
    /accepted runtime entry drift: .*claude-agent-sdk\/sdk\.mjs/
  );
});

test("human53 dependency restoration pins and provided-link drift are portable", () => {
  assert.match(profile.planSha, /^[a-f0-9]{64}$/);
  assert.equal(
    profile.bridgeDependencyTreeSha256,
    "450ac539b46442681b751cc2a1d65cf50266c27c4b3a1a1bacbca30434c84fa7"
  );
  const links = full.providedDependencyLinks();
  const realpath = (p) => links[p] || p;
  assert.equal(full.verifyProvidedDependencies(realpath), true);
  const sdkLink =
    profile.bridgeDependencyRoot +
    "/node_modules/@anthropic-ai/claude-agent-sdk";
  assert.throws(
    () =>
      full.verifyProvidedDependencies((p) =>
        p === sdkLink ? "/old/0.3.293" : realpath(p)
      ),
    /provided dependency drift/
  );
  const piLink =
    profile.bridgeDependencyRoot + "/node_modules/@earendil-works/pi-ai";
  assert.throws(
    () =>
      full.verifyProvidedDependencies((p) =>
        p === piLink ? "/other/pi-ai" : realpath(p)
      ),
    /provided dependency drift/
  );
});
