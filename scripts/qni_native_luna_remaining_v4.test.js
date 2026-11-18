const test = require("node:test"),
  assert = require("node:assert/strict"),
  fs = require("node:fs"),
  os = require("node:os"),
  path = require("node:path"),
  prep = require("./prepare_qni_native_luna_remaining_v4"),
  profile = require("./qni_native_luna_remaining_v4_profile"),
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
  const r = fs.mkdtempSync(path.join(os.tmpdir(), "qni-luna-v4-"));
  t.after(() => fs.rmSync(r, { recursive: true, force: true }));
  return r;
}
test("v4 keeps 552 unchanged IDs, complete pairs and all original lineage without mutation", () => {
  const old = fixture(),
    before = structuredClone(old),
    plan = prep.projectPlan(old, "effective");
  assert.deepEqual(old, before);
  assert.equal(plan.plannedAnswers, 552);
  assert.equal(plan.cells.length, 552);
  assert.equal(plan.cells[0].id, "185");
  assert.equal(plan.cells.at(-1).id, "736");
  for (const k of ["settings", "tasks", "caps", "seed", "environmentPins"])
    assert.deepEqual(plan[k], old[k]);
  for (const [i, c] of plan.cells.entries())
    for (const k of Object.keys(old.cells[i + 185]))
      if (
        ![
          "recordId",
          "conditionName",
          "workspace",
          "effectivePiSystemSha256",
        ].includes(k)
      )
        assert.deepEqual(c[k], old.cells[i + 185][k]);
  assert.equal(plan.lineage.crossVersionPair, null);
  assert.deepEqual(plan.humanMessages, []);
  assert.equal(plan.runtimeApproval.approvalProvenance, null);
});
test("v4 rejects order drift and a split first pair", () => {
  const old = fixture();
  old.cells.reverse();
  assert.throws(() => prep.projectPlan(old, "x"));
  const split = fixture();
  split.cells[185].pairId = split.cells[184].pairId;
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
test("v4 eligibility boundaries, predecessor finishes, identities and new pause are closed", (t) => {
  const r = temporary(t);
  assert.equal(caller.resolveProfile(profile.name), profile);
  for (const id of ["184", "0727", "737", "1850"])
    assert.throws(
      () => caller.assertEligible(id, r, profile.name),
      /unknown slot/
    );
  assert.doesNotThrow(() => caller.assertEligible("185", r, profile.name));
  assert.throws(() => caller.assertEligible("186", r, profile.name));
  finish(r, "185");
  assert.doesNotThrow(() => caller.assertEligible("186", r, profile.name));
  for (let i = 186; i < 736; i++) finish(r, String(i).padStart(3, "0"));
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
        caller.runCell({ id: "185", ...options }),
        new RegExp(kind + " forbidden")
      );
      await assert.rejects(
        caller.finishCell("185", options),
        new RegExp(kind + " forbidden")
      );
      assert.deepEqual(fs.readdirSync(r), []);
    }
});
test("v4 inherits unchanged runtime and tool schema pins, approval remains post-freeze only", () => {
  for (const k of ["moduleRoot", "nodeBinary", "bridgePackage", "toolSha"])
    assert.equal(profile[k], source[k]);
  assert.deepEqual(profile.humanMessages, []);
  assert.equal(Object.hasOwn(profile, "approvalProvenance"), false);
  assert.notEqual(profile.nativeToolSha256, source.nativeToolSha256);
});

test("v4 checks the unexecuted 2559 series before touching any seal", () => {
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

test("v4 seal validation keeps 024 failed and pending cleanup even under a different seal pin", () => {
  for (const [file, key, value] of [
    ["cells/024/result.json", "failure", null],
    ["cells/pause.json", "pendingCleanup", false],
    ["cells/pause.json", "id", "185"],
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

test("v4 refuses v2 overlap markers before reading historical seals", () => {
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

function v3Fixture() {
  const prefix = "full-native-luna-remaining-v3-private/",
    files = new Map();
  for (let i = 25; i <= 184; i++) {
    const id = String(i).padStart(3, "0");
    files.set(prefix + `cells/${id}/claim.json`, Buffer.from("{}"));
    if (i < 184)
      files.set(prefix + `cells/${id}/finish.json`, Buffer.from("{}"));
  }
  const sealBytes = Buffer.from(
    JSON.stringify({
      schema: "qni-luna-v3-prefix-seal-v1",
      head: "783e1001eaa1c4297a9c51f72834a04382b17398",
      attempted: 160,
      finished: 159,
      correct: 135,
      lastAttempted: "184",
      unadjudicated: ["184"],
      unstarted: 552,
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
      cellNames: Array.from({ length: 160 }, (_, i) =>
        String(i + 25).padStart(3, "0")
      ),
      read: (f) => files.get(f),
      exists: (f) => files.has(f),
    },
    files,
    pin: hash(sealBytes),
    prefix,
  };
}
test("v4 v3 seal refuses drift, a gained 184 finish, pause and overlap without writes", () => {
  const { validateV3Prefix } = require("./qni_luna_v3_prefix");
  let f = v3Fixture();
  assert.equal(validateV3Prefix(f.data, f.pin), true);
  f.data.sealBytes = Buffer.from("{}");
  assert.throws(() => validateV3Prefix(f.data, f.pin), /v3 seal drift/);
  for (const suffix of [
    "cells/184/finish.json",
    "cells/185",
    "cells/pause.json",
  ]) {
    f = v3Fixture();
    f.files.set(f.prefix + suffix, Buffer.from("{}"));
    assert.throws(
      () => validateV3Prefix(f.data, f.pin),
      /unadjudicated|overlap|pause drift/
    );
    f.data.fileNames.push(f.prefix + suffix);
    assert.throws(() => validateV3Prefix(f.data, f.pin), /namespace drift/);
  }
  f = v3Fixture();
  f.files.set([...f.files.keys()][0], Buffer.from("changed"));
  assert.throws(() => validateV3Prefix(f.data, f.pin), /v3 length drift/);
});
