const test = require("node:test");
const assert = require("node:assert/strict");
const p = require("./qni_native_continuation_profile");
const c = require("./prepare_qni_native_continuation");
test("private SDK version and executable hashes reject shared or altered entries without filesystem dependencies", () => {
  const expected = {
    sdkVersion: "0.3.308",
    nativePackageVersion: "0.3.308",
    sdkEntrySha256:
      "2134165c8a55a57099360e5f970a60586a8efc278d33404b6e50bdad43d7fdd3",
    nativeCliSha256:
      "356733f185fa988e6bf3aa9a555269fdd167982a2e2a80d3c8a78037bb92ad58",
  };
  assert.equal(c.checkPrivateSdkEntries(expected), true);
  for (const [key, value] of [
    ["sdkVersion", "0.3.321"],
    ["nativePackageVersion", "0.3.321"],
    [
      "sdkEntrySha256",
      "20524b5de1d5e69f4b98005994e0970f0426c99ec55e9b9dae1af1f270d86ab7",
    ],
    [
      "nativeCliSha256",
      "426c33815ca6645a772f722fbff10dbf2cbdb124a8aeab733c1365dbf8bbf61f",
    ],
  ])
    assert.throws(
      () => c.checkPrivateSdkEntries({ ...expected, [key]: value }),
      /private SDK entry drift/
    );
});
function original() {
  return {
    sourceHead: p.inputSourceHead,
    seed: "fixture-seed",
    taskTree: "fixture-tree",
    caps: {
      plannedAnswers: 2646,
      answerOsTimeoutMs: 300000,
      finishTimeoutMs: 30000,
    },
    settings: [{ effort: "off", effectiveEffort: "none" }],
    tasks: [{ taskId: "fixture" }],
    policy: { fresh: true },
    environmentPins: {
      sdkVersion: "0.3.308",
      piVersion: "1.5.0",
      dependencyRestoration: { historical: true },
    },
    cells: Array.from({ length: 2646 }, (_, i) => ({
      id: String(i).padStart(4, "0"),
      conditionName: "old",
      workspace: "/old",
      effectivePiSystemSha256: "old",
      recordId: "old/" + i,
      taskId: "fixture",
      userFile: "fixture.txt",
      userSha256: c.hash("fixture prompt\n"),
      provider: "fixture",
      model: "fixture",
      effort: "off",
      effectiveEffort: "none",
    })),
  };
}
function fixture() {
  const root = "full-native-verification-v1-private/";
  const files = new Map();
  const add = (name, bytes = "authored fixture\n") =>
    files.set(root + name, Buffer.from(bytes));
  for (let i = 0; i < 34; i++) {
    const dir = "cells/" + String(i).padStart(4, "0") + "/";
    add(dir + "claim.json");
    if (i < 33) add(dir + "finish.json");
  }
  add("cells/0033/grade-output.json", "");
  add("cells/pause.json");
  add("pause.json");
  add("candidate-plan-03/plan.json", '{"fixture":true}\n');
  while (files.size < 595) add("fixture-record-" + files.size + ".json");
  const seal = {
    schema: "qni-full-study-paused-execution-evidence-v1",
    head: p.originalHead,
    stopId: "0033",
    attempted: 34,
    finished: 33,
    unstarted: 2612,
    entries: [...files].map(([path, bytes]) => ({
      path,
      bytes: bytes.length,
      sha256: c.hash(bytes),
    })),
  };
  const cellNames = [
    ...Array.from({ length: 34 }, (_, i) => String(i).padStart(4, "0")),
    "pause.json",
  ];
  const calls = [];
  const data = {
    sealBytes: Buffer.from(JSON.stringify(seal)),
    cellNames,
    read: (name) => {
      calls.push(name);
      assert(files.has(name));
      return files.get(name);
    },
    exists: (name) => files.has(name),
  };
  const pins = {
    sealSha256: c.hash(data.sealBytes),
    planSha: c.hash(files.get(root + "candidate-plan-03/plan.json")),
    head: p.originalHead,
  };
  return {
    data,
    pins,
    files,
    seal,
    calls,
    root,
    reseal() {
      data.sealBytes = Buffer.from(JSON.stringify(seal));
      pins.sealSha256 = c.hash(data.sealBytes);
    },
  };
}
test("closed profile isolates continuation and retains ID limit, method and fixed pins", () => {
  assert.equal(p.firstSlot, 34);
  assert.equal(p.slotCount, 2646);
  assert.equal(p.plannedAnswers, 2612);
  assert.equal(p.idWidth, 4);
  for (const key of [
    "requiredVerification",
    "nativeAssistance",
    "fullStudy",
    "continuationOfFullStudy",
  ])
    assert.equal(p[key], true);
  assert.equal(p.humanMessages.at(-1), 56);
  assert(!p.moduleRoot.includes("/.pi/agent/npm/"));
  assert.doesNotThrow(() => c.assertReadyPins());
  for (const key of [
    "planSha",
    "moduleTreeSha256",
    "bridgeDependencyTreeSha256",
  ])
    assert.match(p[key], /^[a-f0-9]{64}$/);
  assert.throws(() => c.checkContinuationPlan("/arbitrary"));
});
test("build preserves schedule suffix, prompt identity, settings and original caps without mutation", () => {
  const base = original(),
    snapshot = structuredClone(base);
  const plan = c.buildPlan({ original: base }, "new effective system");
  assert.deepEqual(base, snapshot);
  assert.equal(plan.cells.length, 2612);
  assert.equal(plan.cells[0].id, "0034");
  assert.equal(plan.cells.at(-1).id, "2645");
  for (const key of [
    "seed",
    "taskTree",
    "sourceHead",
    "settings",
    "tasks",
    "caps",
  ])
    assert.deepEqual(plan[key], base[key]);
  for (const [i, cell] of plan.cells.entries()) {
    const before = base.cells[i + 34];
    for (const key of Object.keys(before))
      if (
        ![
          "conditionName",
          "workspace",
          "effectivePiSystemSha256",
          "recordId",
        ].includes(key)
      )
        assert.deepEqual(cell[key], before[key]);
  }
  assert.equal(plan.plannedAnswers, 2612);
  assert.equal(plan.originalPlannedAnswers, 2646);
  assert.equal(plan.liveAuthorized, false);
  assert.equal(plan.runtimeApproval.liveExecuteGranted, false);
  assert(!("dependencyRestoration" in plan.environmentPins));
  assert.equal(plan.environmentPins.moduleRoot, p.moduleRoot);
  assert.equal(
    c.checkPlanData(
      plan,
      c.buildPlan({ original: base }, "new effective system")
    ),
    true
  );
  const drift = structuredClone(plan);
  drift.cells[0].effort = "max";
  assert.throws(() => c.checkPlanData(drift, plan));
  base.cells[34].id = "0000";
  assert.throws(() => c.buildPlan({ original: base }, "system"));
});
test("sealed original prefix checks all 595 files without recursive/private traversal", () => {
  const f = fixture();
  assert.equal(c.validateOriginalPrefix(f.data, f.pins), true);
  assert.equal(new Set(f.calls).size, 595);
  assert(!f.calls.some((name) => /workspace|HOME/.test(name)));
});
test("seal, file bytes, plan hash, pause, prefix, missing finish and zero-byte output are enforced", () => {
  for (const mutate of [
    (f) => {
      f.data.sealBytes = Buffer.from("{}");
    },
    (f) => {
      f.files.set(f.root + "cells/0000/claim.json", Buffer.from("changed"));
    },
    (f) => {
      f.pins.planSha = "0".repeat(64);
    },
    (f) => {
      f.files.set(f.root + "cells/pause.json", Buffer.from("changed"));
    },
    (f) => {
      f.data.cellNames.push("0034");
    },
    (f) => {
      f.files.set(f.root + "cells/0033/finish.json", Buffer.from("fake"));
    },
    (f) => {
      f.files.set(f.root + "cells/0033/grade-output.json", Buffer.from("fake"));
    },
    (f) => {
      f.seal.entries.pop();
      f.reseal();
    },
    (f) => {
      f.seal.entries[0] = f.seal.entries[1];
      f.reseal();
    },
  ]) {
    const f = fixture();
    mutate(f);
    assert.throws(() => c.validateOriginalPrefix(f.data, f.pins));
  }
});
test("even authored seals cannot request HOME, workspace, absolute or traversal reads", () => {
  for (const name of [
    "/etc/passwd",
    "../escape",
    "full-native-verification-v1-private/cells/0033/workspace/data",
    "full-native-verification-v1-private/cells/0033/HOME/data",
    "other-root/data",
    "full-native-verification-v1-private/cells/0033/required-final-candidate/data",
  ]) {
    const f = fixture();
    f.seal.entries[0].path = name;
    f.reseal();
    assert.throws(() => c.validateOriginalPrefix(f.data, f.pins));
    assert(!f.calls.includes(name));
  }
});
