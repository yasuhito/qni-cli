const test = require("node:test"),
  assert = require("node:assert/strict"),
  fs = require("node:fs"),
  os = require("node:os"),
  path = require("node:path"),
  prep = require("./prepare_qni_native_luna_remaining_v5"),
  profile = require("./qni_native_luna_remaining_v5_profile"),
  source = require("./qni_native_luna_remaining_profile"),
  caller = require("./qni_paired_cell"),
  { validateLunaPrefix } = require("./qni_luna_prefix"),
  { hash } = require("./prepare_qni_native_continuation");
function fixture() {
  return {
    schema: source.planSchema,
    conditionName: source.name,
    settings: ["unchanged"],
    tasks: ["unchanged"],
    caps: require("./prepare_qni_native_full_study").CAPS,
    seed: "unchanged",
    environmentPins: { frozen: true },
    runtimeApproval: { historical: true },
    cells: Array.from({ length: 737 }, (_, i) => ({
      id: String(i).padStart(3, "0"),
      originalId: String(i + 100).padStart(4, "0"),
      originalRecordId: "original/" + i,
      recordId: "v1/" + i,
      pairId: i === 0 ? "cross-version" : "pair-" + Math.floor((i - 1) / 2),
      arm: i % 2 ? "no-tools" : "qni-assisted",
      provider: "openai-codex",
      model: "gpt-6-luna",
      taskId: "fixture",
      effort: "medium",
      effectiveEffort: "medium",
    })),
  };
}
function temporary(t) {
  const r = fs.mkdtempSync(path.join(os.tmpdir(), "qni-luna-v5-"));
  t.after(() => fs.rmSync(r, { recursive: true, force: true }));
  return r;
}
test("v5 keeps 508 unchanged IDs, complete pairs and all original lineage without mutation", () => {
  const old = fixture(),
    before = structuredClone(old),
    plan = prep.projectPlan(old, "effective");
  assert.deepEqual(old, before);
  assert.equal(plan.plannedAnswers, 508);
  assert.equal(plan.cells.length, 508);
  assert.equal(plan.cells[0].id, "229");
  assert.equal(plan.cells.at(-1).id, "736");
  for (const k of ["settings", "tasks", "seed", "environmentPins"])
    assert.deepEqual(plan[k], old[k]);
  for (const [i, c] of plan.cells.entries())
    for (const k of Object.keys(old.cells[i + 229]))
      if (
        ![
          "recordId",
          "conditionName",
          "workspace",
          "effectivePiSystemSha256",
        ].includes(k)
      )
        assert.deepEqual(c[k], old.cells[i + 229][k]);
  assert.equal(plan.lineage.crossVersionPair, null);
  assert.deepEqual(plan.humanMessages, []);
  assert.equal(plan.runtimeApproval.approvalProvenance, null);
});
test("v5 rejects order drift and a split first pair", () => {
  const old = fixture();
  old.cells.reverse();
  assert.throws(() => prep.projectPlan(old, "x"));
  const split = fixture();
  split.cells[229].pairId = split.cells[228].pairId;
  assert.throws(() => prep.projectPlan(split, "x"));
});
function finish(r, id) {
  fs.mkdirSync(r + "/" + id);
  fs.writeFileSync(
    r + "/" + id + "/finish.json",
    JSON.stringify({
      id,
      conditionName: profile.name,
      planSha256: profile.planSha,
      kind: "correct",
      workspaceConsumersConfirmedEnded: true,
    })
  );
}
test("v5 eligibility boundaries, predecessor finishes, identities and new pause are closed", (t) => {
  const r = temporary(t);
  assert.equal(caller.resolveProfile(profile.name), profile);
  for (const id of ["228", "0871", "737", "2290"])
    assert.throws(
      () => caller.assertEligible(id, r, profile.name),
      /unknown slot/
    );
  assert.doesNotThrow(() => caller.assertEligible("229", r, profile.name));
  assert.throws(() => caller.assertEligible("230", r, profile.name));
  finish(r, "229");
  assert.doesNotThrow(() => caller.assertEligible("230", r, profile.name));
  for (let i = 230; i < 736; i++) finish(r, String(i).padStart(3, "0"));
  assert.doesNotThrow(() => caller.assertEligible("736", r, profile.name));
  fs.writeFileSync(r + "/pause.json", "{}");
  assert.throws(() => caller.assertEligible("736", r, profile.name), /paused/);
});
function sealedFixture() {
  const files = new Map(),
    put = (f, v) =>
      files.set(
        "full-native-luna-remaining-v1-private/" + f,
        Buffer.from(JSON.stringify(v))
      );
  put("cells/024/result.json", {
    id: "024",
    conditionName: source.name,
    planSha256: source.planSha,
    validationOnly: false,
    failure: "tool_security_violation",
  });
  put("cells/pause.json", {
    id: "024",
    kind: "tool_security_violation",
    pendingCleanup: true,
  });
  const entries = [...files].map(([path, b]) => ({
    path,
    bytes: b.length,
    sha256: hash(b),
  }));
  const sealBytes = Buffer.from(
    JSON.stringify({
      schema: "qni-luna-prefix-seal-v1",
      status: "BLOCKED_STOP024",
      head: "fixture",
      attempted: 25,
      finished: 24,
      lastAttempted: "024",
      unstarted: 712,
      files: entries.length,
      entries,
    })
  );
  return {
    files,
    data: {
      sealBytes,
      read: (p) => files.get(p),
      fileNames: [...files.keys()],
      cellNames: [
        ...Array.from({ length: 25 }, (_, i) => String(i).padStart(3, "0")),
        "pause.json",
      ],
      exists: () => false,
    },
    pins: {
      sealSha256: hash(sealBytes),
      head: "fixture",
      planSha: source.planSha,
    },
  };
}
test("v1 seal drift, bytes drift, namespace additions and 025 presence refuse continuation", () => {
  let f = sealedFixture();
  assert.doesNotThrow(() => validateLunaPrefix(f.data, f.pins));
  f.data.sealBytes = Buffer.from("{}");
  assert.throws(() => validateLunaPrefix(f.data, f.pins), /seal drift/);
  f = sealedFixture();
  f.files.set([...f.files.keys()][0], Buffer.from("changed"));
  assert.throws(() => validateLunaPrefix(f.data, f.pins), /drift/);
  f = sealedFixture();
  f.data.fileNames.push("extra");
  assert.throws(() => validateLunaPrefix(f.data, f.pins), /namespace drift/);
  f = sealedFixture();
  f.data.exists = () => true;
  assert.throws(
    () => validateLunaPrefix(f.data, f.pins),
    /025 must remain fresh/
  );
});
test("validation refuses every older evidence destination without writing", async (t) => {
  const r = temporary(t);
  for (const p of [
    source,
    require("./qni_native_remaining_profile"),
    require("./qni_native_continuation_profile"),
    require("./qni_native_full_profile"),
    require("./qni_native_luna_remaining_v2_profile"),
    require("./qni_native_luna_remaining_v3_profile"),
    require("./qni_native_luna_remaining_v4_profile"),
    profile,
  ])
    for (const kind of ["output", "workspace"]) {
      const options = {
        profileName: profile.name,
        validationOnly: true,
        output: r + "/cells",
        workspace: r + "/work",
        [kind]: p[kind],
      };
      await assert.rejects(
        caller.runCell({ id: "229", ...options }),
        new RegExp(kind + " forbidden")
      );
      await assert.rejects(
        caller.finishCell("229", options),
        new RegExp(kind + " forbidden")
      );
      assert.deepEqual(fs.readdirSync(r), []);
    }
});
test("v5 inherits unchanged runtime and tool schema pins, approval remains post-freeze only", () => {
  for (const k of ["moduleRoot", "nodeBinary", "bridgePackage", "toolSha"])
    assert.equal(profile[k], source[k]);
  assert.deepEqual(profile.humanMessages, []);
  assert.equal(Object.hasOwn(profile, "approvalProvenance"), false);
  assert.notEqual(profile.nativeToolSha256, source.nativeToolSha256);
});

test("v5 checks the unexecuted 2559 series before touching any seal", () => {
  const p = require("./qni_native_remaining_profile"),
    original = fs.lstatSync;
  try {
    for (const marker of [
      path.dirname(p.output) + "/authorization.json",
      p.output,
      p.workspace,
    ]) {
      fs.lstatSync = (file) => {
        if (file === marker) return {};
        throw Object.assign(new Error("synthetic absence"), { code: "ENOENT" });
      };
      assert.throws(() => prep.checkOriginalPrefix(), /overlapping remaining/);
    }
  } finally {
    fs.lstatSync = original;
  }
});

test("v5 seal validation keeps 024 failed and pending cleanup even under a different seal pin", () => {
  for (const [file, key, value] of [
    ["cells/024/result.json", "failure", null],
    ["cells/pause.json", "pendingCleanup", false],
    ["cells/pause.json", "id", "229"],
  ]) {
    const f = sealedFixture(),
      name = "full-native-luna-remaining-v1-private/" + file,
      record = JSON.parse(f.files.get(name));
    record[key] = value;
    f.files.set(name, Buffer.from(JSON.stringify(record)));
    const seal = JSON.parse(f.data.sealBytes);
    seal.entries = [...f.files].map(([path, b]) => ({
      path,
      bytes: b.length,
      sha256: hash(b),
    }));
    f.data.sealBytes = Buffer.from(JSON.stringify(seal));
    f.pins.sealSha256 = hash(f.data.sealBytes);
    assert.throws(() => validateLunaPrefix(f.data, f.pins));
  }
});

test("v5 refuses v2 overlap markers before reading historical seals", () => {
  const original = fs.lstatSync,
    peer = require("./qni_native_luna_remaining_v2_profile");
  try {
    for (const marker of [
      path.dirname(peer.output) + "/authorization.json",
      peer.output,
      peer.workspace,
    ]) {
      fs.lstatSync = (file) => {
        if (file === marker) return {};
        throw Object.assign(new Error("absent"), { code: "ENOENT" });
      };
      assert.throws(() => prep.checkOriginalPrefix(), /overlapping remaining/);
    }
  } finally {
    fs.lstatSync = original;
  }
});

function v4Fixture() {
  const prefix = "full-native-luna-remaining-v4-private/",
    files = new Map();
  for (let i = 185; i <= 228; i++) {
    const id = String(i).padStart(3, "0");
    files.set(prefix + `cells/${id}/claim.json`, Buffer.from("{}"));
    if (i < 228)
      files.set(prefix + `cells/${id}/finish.json`, Buffer.from("{}"));
  }
  const sealBytes = Buffer.from(
    JSON.stringify({
      schema: "qni-luna-v4-prefix-seal-v1",
      head: "3a50ed1f1f307d5a07117f3103a28213ff655294",
      attempted: 44,
      finished: 43,
      correct: 31,
      lastAttempted: "228",
      unadjudicated: ["228"],
      unstarted: 508,
      pausePresent: false,
      files: files.size,
      entries: [...files].map(([path, b]) => ({
        path,
        bytes: b.length,
        sha256: hash(b),
      })),
    })
  );
  return {
    data: {
      sealBytes,
      fileNames: [...files.keys()],
      cellNames: Array.from({ length: 44 }, (_, i) =>
        String(i + 185).padStart(3, "0")
      ),
      read: (f) => files.get(f),
      exists: (f) => files.has(f),
    },
    files,
    pin: hash(sealBytes),
    prefix,
  };
}
test("v5 v4 seal refuses drift, a gained 228 finish, pause and overlap without writes", () => {
  const { validateV4Prefix } = require("./qni_luna_v4_prefix");
  let f = v4Fixture();
  assert.equal(validateV4Prefix(f.data, f.pin), true);
  f.data.sealBytes = Buffer.from("{}");
  assert.throws(() => validateV4Prefix(f.data, f.pin), /v4 seal drift/);
  for (const suffix of [
    "cells/228/finish.json",
    "cells/229",
    "cells/pause.json",
  ]) {
    f = v4Fixture();
    f.files.set(f.prefix + suffix, Buffer.from("{}"));
    assert.throws(
      () => validateV4Prefix(f.data, f.pin),
      /unadjudicated|overlap|pause drift/
    );
    f.data.fileNames.push(f.prefix + suffix);
    assert.throws(() => validateV4Prefix(f.data, f.pin), /namespace drift/);
  }
  f = v4Fixture();
  f.files.set([...f.files.keys()][0], Buffer.from("changed"));
  assert.throws(() => validateV4Prefix(f.data, f.pin), /v4 length drift/);
});

test("only v5 changes finish budget, with explicit original caps equality", () => {
  const old = fixture(),
    plan = prep.projectPlan(old, "effective");
  assert.equal(caller.finishBudgetMs(profile.name), 120000);
  assert.equal(profile.finishTimeout, "120s");
  assert.deepEqual(plan.caps, {
    ...old.caps,
    finishMs: 120000,
    aggregateAnswerAndFinishMs: 2646 * 420000,
  });
  for (const name of [
    undefined,
    "native-verification-full-v1",
    "native-verification-full-continuation-v1",
    "native-verification-full-remaining-v1",
    ...["", "_v2", "_v3", "_v4"].map(
      (s) => require("./qni_native_luna_remaining" + s + "_profile").name
    ),
  ])
    assert.equal(caller.finishBudgetMs(name), 30000);
  old.caps = { ...old.caps, qniCalls: 129 };
  assert.throws(() => prep.projectPlan(old, "effective"));
});

test("v5 synthetic finish journal starts with 120000ms and grades after 30s", async (t) => {
  const root = temporary(t),
    output = root + "/cells",
    workspace = root + "/work",
    id = "229",
    artifacts = output + "/" + id;
  fs.mkdirSync(artifacts, { recursive: true });
  fs.mkdirSync(workspace);
  const s = fs.statSync(workspace),
    now = Date.now();
  t.mock.method(Date, "now", () => now);
  fs.writeFileSync(
    artifacts + "/claim.json",
    JSON.stringify({
      id,
      validationOnly: true,
      workspace,
      conditionName: profile.name,
      planSha256: profile.planSha,
      sourceSha256: caller.sourceSha(),
      ownedIdentity: { dev: s.dev, ino: s.ino },
      cell: { taskId: "synthetic", arm: "no-tools" },
    })
  );
  fs.writeFileSync(
    artifacts + "/result.json",
    JSON.stringify({
      id,
      failure: null,
      finalText: '{"operations":[{"gate":"H","targets":[0]}]}',
    })
  );
  let graded = false;
  await caller.finishCell(id, {
    profileName: profile.name,
    validationOnly: true,
    output,
    workspace,
    fixturePlan: {
      fixtureOnly: true,
      tasks: [{ taskId: "synthetic", availableGates: ["H(target)"] }],
    },
    consumersEnded: () => {
      t.mock.method(Date, "now", () => now + 60000);
      return { status: 1, stdout: "", stderr: "" };
    },
    grade: async () => {
      graded = true;
      return { status: 0, stdout: '{"kind":"correct"}', stderr: "" };
    },
  });
  assert.equal(graded, true);
  const begin = JSON.parse(
    fs.readFileSync(artifacts + "/finish-phases.jsonl", "utf8").split("\n")[0]
  );
  assert.equal(begin.phase, "finish.begin");
  assert.equal(begin.remainingMs, 120000);
});

test("v5 authority requires checked 120s finish argv and rejects cap drift", () => {
  const plan = prep.projectPlan(fixture(), "effective"),
    head = "h",
    scope = profile.continuationScope;
  const auth = {
    conditionName: profile.name,
    plannedAnswers: 508,
    seed: plan.seed,
    taskTree: "c8ed36f52b2ad3d27cc9477696d64d1d333f0594",
    freezeSha256: "freeze",
    protocolSha256: "protocol",
    continuation: scope,
  };
  const freeze = { head };
  const protocol = {
    head,
    planSha256: profile.planSha,
    freezeSha256: "freeze",
    conditionName: profile.name,
    seed: plan.seed,
    caps: plan.caps,
    externalFinish: { wallMs: 120000 },
    continuation: scope,
  };
  const commands = {
    head,
    planSha256: profile.planSha,
    freezeSha256: "freeze",
    protocolSha256: "protocol",
    continuation: scope,
    commands: plan.cells.map((c) => ({
      id: c.id,
      finish: [
        "/usr/bin/timeout",
        "--signal=KILL",
        "120s",
        process.execPath,
        profile.entrypoint,
        "--finish",
        c.id,
      ],
    })),
  };
  const check = () =>
    caller.checkFullAuthority(
      auth,
      freeze,
      protocol,
      commands,
      plan,
      head,
      profile.name
    );
  assert.doesNotThrow(check);
  commands.commands[0].finish[2] = "30s";
  assert.throws(check, /finish argv mismatch/);
  commands.commands[0].finish[2] = "120s";
  protocol.externalFinish.wallMs = 30000;
  assert.throws(check);
  protocol.externalFinish.wallMs = 120000;
  plan.caps = { ...plan.caps, gradeMs: 11000 };
  protocol.caps = plan.caps;
  assert.throws(check, /explicit caps override/);
});
