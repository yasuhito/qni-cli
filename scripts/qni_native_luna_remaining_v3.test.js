const test = require("node:test"),
  assert = require("node:assert/strict"),
  fs = require("node:fs"),
  os = require("node:os"),
  path = require("node:path"),
  prep = require("./prepare_qni_native_luna_remaining_v3"),
  profile = require("./qni_native_luna_remaining_v3_profile"),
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
    caps: { cellOsMs: 300000 },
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
  const r = fs.mkdtempSync(path.join(os.tmpdir(), "qni-luna-v3-"));
  t.after(() => fs.rmSync(r, { recursive: true, force: true }));
  return r;
}
test("v3 keeps 712 unchanged IDs, complete pairs and all original lineage without mutation", () => {
  const old = fixture(),
    before = structuredClone(old),
    plan = prep.projectPlan(old, "effective");
  assert.deepEqual(old, before);
  assert.equal(plan.plannedAnswers, 712);
  assert.equal(plan.cells.length, 712);
  assert.equal(plan.cells[0].id, "025");
  assert.equal(plan.cells.at(-1).id, "736");
  for (const k of ["settings", "tasks", "caps", "seed", "environmentPins"])
    assert.deepEqual(plan[k], old[k]);
  for (const [i, c] of plan.cells.entries())
    for (const k of Object.keys(old.cells[i + 25]))
      if (
        ![
          "recordId",
          "conditionName",
          "workspace",
          "effectivePiSystemSha256",
        ].includes(k)
      )
        assert.deepEqual(c[k], old.cells[i + 25][k]);
  assert.equal(plan.lineage.crossVersionPair, null);
  assert.deepEqual(plan.humanMessages, []);
  assert.equal(plan.runtimeApproval.approvalProvenance, null);
});
test("v3 rejects order drift and a split first pair", () => {
  const old = fixture();
  old.cells.reverse();
  assert.throws(() => prep.projectPlan(old, "x"));
  const split = fixture();
  split.cells[25].pairId = split.cells[24].pairId;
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
test("v3 eligibility boundaries, predecessor finishes, identities and new pause are closed", (t) => {
  const r = temporary(t);
  assert.equal(caller.resolveProfile(profile.name), profile);
  for (const id of ["024", "0160", "737", "25"])
    assert.throws(
      () => caller.assertEligible(id, r, profile.name),
      /unknown slot/
    );
  assert.doesNotThrow(() => caller.assertEligible("025", r, profile.name));
  assert.throws(() => caller.assertEligible("026", r, profile.name));
  finish(r, "025");
  assert.doesNotThrow(() => caller.assertEligible("026", r, profile.name));
  for (let i = 26; i < 736; i++) finish(r, String(i).padStart(3, "0"));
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
        caller.runCell({ id: "025", ...options }),
        new RegExp(kind + " forbidden")
      );
      await assert.rejects(
        caller.finishCell("025", options),
        new RegExp(kind + " forbidden")
      );
      assert.deepEqual(fs.readdirSync(r), []);
    }
});
test("v3 inherits unchanged runtime and tool schema pins, approval remains post-freeze only", () => {
  for (const k of ["moduleRoot", "nodeBinary", "bridgePackage", "toolSha"])
    assert.equal(profile[k], source[k]);
  assert.deepEqual(profile.humanMessages, []);
  assert.equal(Object.hasOwn(profile, "approvalProvenance"), false);
  assert.notEqual(profile.nativeToolSha256, source.nativeToolSha256);
});

test("v3 checks the unexecuted 2559 series before touching any seal", () => {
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

test("v3 seal validation keeps 024 failed and pending cleanup even under a different seal pin", () => {
  for (const [file, key, value] of [
    ["cells/024/result.json", "failure", null],
    ["cells/pause.json", "pendingCleanup", false],
    ["cells/pause.json", "id", "025"],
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

test("v3 refuses v2 markers and v2 refuses v3 markers before seal reads", () => {
  const original = fs.lstatSync;
  try {
    for (const [preparer, peer] of [
      [prep, require("./qni_native_luna_remaining_v2_profile")],
      [require("./prepare_qni_native_luna_remaining_v2"), profile],
    ])
      for (const marker of [
        path.dirname(peer.output) + "/authorization.json",
        peer.output,
        peer.workspace,
      ]) {
        fs.lstatSync = (file) => {
          if (file === marker) return {};
          throw Object.assign(new Error("absent"), { code: "ENOENT" });
        };
        assert.throws(
          () => preparer.checkOriginalPrefix(),
          /overlapping remaining/
        );
      }
  } finally {
    fs.lstatSync = original;
  }
});
