const test = require("node:test"),
  assert = require("node:assert/strict"),
  fs = require("node:fs"),
  os = require("node:os"),
  path = require("node:path"),
  prep = require("./prepare_qni_native_luna_remaining"),
  profile = require("./qni_native_luna_remaining_profile"),
  source = require("./qni_native_remaining_profile"),
  caller = require("./qni_paired_cell");
function fixture() {
  const cells = Array.from({ length: 2559 }, (_, i) => ({
    id: String(i + 87).padStart(4, "0"),
    provider: "other",
    model: "other",
    pairId: "unused",
    taskId: "fixture",
    userFile: "fixture.txt",
    userSha256: "fixture-hash",
    declaredTools: [],
    recordId: "old/" + i,
  }));
  const ids = [
    87,
    ...Array.from({ length: 368 }, (_, i) => 90 + i * 6).flatMap((i) => [
      i,
      i + 1,
    ]),
  ];
  ids.forEach((id, i) =>
    Object.assign(cells[id - 87], {
      provider: "openai-codex",
      model: "gpt-6-luna",
      pairId: i === 0 ? "cross-version" : "pair-" + Math.floor((i - 1) / 2),
      arm: i % 2 === 0 ? "no-tools" : "qni-assisted",
      effort: ["off", "low", "medium", "high", "xhigh", "max"][
        i === 0 ? 0 : Math.floor((i - 1) / 2) % 6
      ],
    })
  );
  return {
    schema: source.planSchema,
    conditionName: source.name,
    cells,
    settings: ["all original settings"],
    tasks: ["all original tasks"],
    caps: { cellOsMs: 300000 },
    seed: "same-seed",
    environmentPins: { frozen: true },
    runtimeApproval: { instruction: 61 },
    humanMessages: [61],
    policy: { unchanged: true },
  };
}
function root(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "qni-luna-test-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  return dir;
}
test("projection is stable, dense and preserves original metadata without mutation", () => {
  const old = fixture(),
    before = structuredClone(old),
    plan = prep.projectPlan(old, "effective");
  assert.deepEqual(old, before);
  assert.equal(plan.cells.length, 737);
  for (const k of ["settings", "tasks", "caps", "seed", "environmentPins"])
    assert.deepEqual(plan[k], old[k]);
  const selected = old.cells.filter((c) => c.model === "gpt-6-luna");
  for (const [i, c] of plan.cells.entries()) {
    assert.equal(c.id, String(i).padStart(3, "0"));
    assert.equal(c.originalId, selected[i].id);
    assert.equal(c.originalRecordId, selected[i].recordId);
    for (const k of Object.keys(selected[i]))
      if (
        ![
          "id",
          "recordId",
          "conditionName",
          "workspace",
          "effectivePiSystemSha256",
        ].includes(k)
      )
        assert.deepEqual(c[k], selected[i][k]);
  }
  assert.equal(plan.cells.at(-1).id, "736");
  assert.equal(plan.runtimeApproval.approvalProvenance, null);
  assert.deepEqual(plan.humanMessages, []);
  assert.equal(plan.liveAuthorized, false);
  assert.equal(plan.lineage.crossVersionPair.counterpartOriginalId, "0086");
});
test("projection rejects reordered original rows and broken pairing", () => {
  const old = fixture();
  old.cells.reverse();
  assert.throws(() => prep.projectPlan(old, "x"));
  const bad = fixture();
  bad.cells[3].pairId = "broken";
  assert.throws(() => prep.projectPlan(bad, "x"));
});
test("overlap checks reject authorization, cells and workspace without writing old roots", (t) => {
  const dir = root(t),
    workspace = dir + "/work";
  assert.doesNotThrow(() => prep.assertUnexecuted(dir, workspace));
  for (const name of ["authorization.json", "cells", "work"]) {
    fs.writeFileSync(dir + "/" + name, "unchanged");
    assert.throws(() => prep.assertUnexecuted(dir, workspace), /overlapping/);
    assert.equal(fs.readFileSync(dir + "/" + name, "utf8"), "unchanged");
    fs.unlinkSync(dir + "/" + name);
  }
  assert.deepEqual(fs.readdirSync(dir), []);
});
function finish(dir, id, kind = "correct") {
  fs.mkdirSync(dir + "/" + id);
  fs.writeFileSync(
    dir + "/" + id + "/finish.json",
    JSON.stringify({
      id,
      conditionName: profile.name,
      planSha256: profile.planSha,
      kind,
      workspaceConsumersConfirmedEnded: true,
    })
  );
}
test("dense profile retains predecessor, identity and pause semantics", (t) => {
  const dir = root(t);
  assert.equal(caller.resolveProfile(profile.name), profile);
  for (const id of ["0087", "0", "737"])
    assert.throws(
      () => caller.assertEligible(id, dir, profile.name),
      /unknown slot/
    );
  assert.doesNotThrow(() => caller.assertEligible("000", dir, profile.name));
  assert.throws(() => caller.assertEligible("001", dir, profile.name));
  finish(dir, "000");
  assert.throws(
    () => caller.assertEligible("000", dir, profile.name),
    /already claimed/
  );
  assert.doesNotThrow(() => caller.assertEligible("001", dir, profile.name));
  for (let i = 1; i < 736; i++) finish(dir, String(i).padStart(3, "0"));
  assert.doesNotThrow(() => caller.assertEligible("736", dir, profile.name));
  fs.writeFileSync(dir + "/pause.json", "{}");
  assert.throws(
    () => caller.assertEligible("736", dir, profile.name),
    /paused/
  );
  assert.equal(
    caller.profileContinuation("tool_security_violation", true, profile.name),
    "pause"
  );
});
test("validation refuses every old and new evidence destination before reading inputs", async (t) => {
  const dir = root(t);
  for (const p of [
    source,
    profile,
    require("./qni_native_continuation_profile"),
  ]) {
    await assert.rejects(
      caller.runCell({
        id: "000",
        profileName: profile.name,
        validationOnly: true,
        output: p.output,
        workspace: dir,
      }),
      /output forbidden/
    );
    await assert.rejects(
      caller.finishCell("000", {
        profileName: profile.name,
        validationOnly: true,
        output: dir,
        workspace: p.workspace,
      }),
      /workspace forbidden/
    );
  }
});
test("Luna profile pins the plan without embedding live approval", () => {
  assert.match(profile.planSha, /^[a-f0-9]{64}$/);
  assert.equal(Object.hasOwn(profile, "approvalProvenance"), false);
  assert.deepEqual(profile.humanMessages, []);
  for (const k of ["moduleRoot", "nodeBinary", "bridgePackage", "toolSha"])
    assert.equal(profile[k], source[k]);
});
test("Luna authority binds dense commands, projection source and both historical seals", () => {
  const head = "a".repeat(40),
    scope = { ...profile.continuationScope },
    plan = { seed: "fixture", caps: { cellOsMs: 300000 } },
    auth = {
      conditionName: profile.name,
      plannedAnswers: 737,
      seed: plan.seed,
      taskTree: "c8ed36f52b2ad3d27cc9477696d64d1d333f0594",
      freezeSha256: "fixture-freeze",
      protocolSha256: "fixture-protocol",
      continuation: scope,
    },
    freeze = { head },
    protocol = {
      head,
      planSha256: profile.planSha,
      freezeSha256: auth.freezeSha256,
      conditionName: profile.name,
      seed: plan.seed,
      caps: plan.caps,
      continuation: scope,
    },
    commands = {
      head,
      planSha256: profile.planSha,
      freezeSha256: auth.freezeSha256,
      protocolSha256: auth.protocolSha256,
      continuation: scope,
      commands: Array.from({ length: 737 }, (_, i) => ({
        id: String(i).padStart(3, "0"),
      })),
    };
  const verify = () =>
    caller.checkFullAuthority(
      auth,
      freeze,
      protocol,
      commands,
      plan,
      head,
      profile.name
    );
  assert.doesNotThrow(verify);
  for (const key of [
    "sourcePlanSha256",
    "originalExecutionSealSha256",
    "continuationExecutionSealSha256",
  ]) {
    auth.continuation = { ...scope, [key]: "drift" };
    assert.throws(verify, /continuation authority/);
  }
  auth.continuation = scope;
  commands.commands.reverse();
  assert.throws(verify, /command order/);
});
test("validation rejects nested old-root writes as well as exact destinations", async (t) => {
  const dir = root(t);
  for (const p of [
    source,
    profile,
    require("./qni_native_full_profile"),
    require("./qni_native_continuation_profile"),
  ])
    await assert.rejects(
      caller.runCell({
        id: "000",
        profileName: profile.name,
        validationOnly: true,
        output: path.dirname(p.output) + "/other-output",
        workspace: dir,
      }),
      /output forbidden/
    );
});
test("both production prefix routes reject the opposite series without reading seals", () => {
  // Simulate existence in memory only: never create a marker in private evidence.
  const lstat = fs.lstatSync;
  try {
    for (const marker of ["authorization.json", "cells"]) {
      fs.lstatSync = (file) => {
        if (file === path.dirname(source.output) + "/" + marker) return {};
        throw Object.assign(new Error("synthetic absence"), { code: "ENOENT" });
      };
      assert.throws(
        () => prep.checkOriginalPrefix(),
        /overlapping remaining execution/
      );
      fs.lstatSync = (file) => {
        if (file === path.dirname(profile.output) + "/" + marker) return {};
        throw Object.assign(new Error("synthetic absence"), { code: "ENOENT" });
      };
      assert.throws(
        () => require("./prepare_qni_native_remaining").checkOriginalPrefix(),
        /overlapping remaining execution/
      );
    }
  } finally {
    fs.lstatSync = lstat;
  }
});
test("closed Luna CLI refuses unchecked source without SDK or claims", () => {
  const result = require("node:child_process").spawnSync(
    process.execPath,
    [profile.entrypoint, "--run", "000", "unchecked"],
    { encoding: "utf8", timeout: 15000 }
  );
  assert.equal(result.status, 1);
  assert.equal(result.stdout, "");
  assert.match(result.stderr, /sensitive error text omitted/);
});

test("validation rejects aliases in either destination before creating missing suffixes", async (t) => {
  const dir = root(t);
  fs.mkdirSync(dir + "/target");
  fs.writeFileSync(dir + "/target/sentinel", "unchanged");
  fs.symlinkSync(dir + "/target", dir + "/alias");
  fs.symlinkSync(dir + "/missing", dir + "/dangling");
  for (const alias of ["alias", "dangling"])
    for (const kind of ["output", "workspace"])
      for (const mode of ["run", "finish"]) {
        const options = {
          profileName: profile.name,
          id: "000",
          validationOnly: true,
          modelRuntime: {},
          sdk: {},
          fixturePlan: { fixtureOnly: true, cells: [{ id: "000" }] },
          expectedBaseUrl: "http://127.0.0.1:1234",
          output: dir + "/new-output/cells",
          workspace: dir + "/new-workspace",
          [kind]: dir + "/" + alias + "/new/cells",
        };
        await assert.rejects(
          mode === "run"
            ? caller.runCell(options)
            : caller.finishCell("000", options),
          /symlink denied/
        );
        assert.deepEqual(fs.readdirSync(dir + "/target"), ["sentinel"]);
        assert.equal(
          fs.readFileSync(dir + "/target/sentinel", "utf8"),
          "unchanged"
        );
        assert(!fs.existsSync(dir + "/new-output"));
        assert(!fs.existsSync(dir + "/new-workspace"));
        assert(!fs.existsSync(dir + "/missing"));
      }
});
test("validation protects the complete private evidence base before any fixture reads", async (t) => {
  const dir = root(t),
    base = "/home/yasuhito/.local/share/qni-evidence";
  for (const destination of [
    base,
    path.dirname(base),
    base + "/future-series/new/cells",
    base + "/model-effort-matrix-20261104/unlisted-private/work",
  ])
    for (const kind of ["output", "workspace"])
      for (const mode of ["run", "finish"]) {
        const options = {
          profileName: profile.name,
          validationOnly: true,
          output: dir + "/cells",
          workspace: dir + "/work",
          [kind]: destination,
        };
        await assert.rejects(
          mode === "run"
            ? caller.runCell(options)
            : caller.finishCell("000", options),
          new RegExp(kind + " forbidden")
        );
        assert.deepEqual(fs.readdirSync(dir), []);
      }
  // Alias target need not exist and is never read or modified.
  fs.symlinkSync(base, dir + "/evidence-alias");
  for (const kind of ["output", "workspace"])
    for (const mode of ["run", "finish"]) {
      const options = {
        profileName: profile.name,
        validationOnly: true,
        output: dir + "/cells",
        workspace: dir + "/work",
        [kind]: dir + "/evidence-alias/new",
      };
      await assert.rejects(
        mode === "run"
          ? caller.runCell(options)
          : caller.finishCell("000", options),
        /symlink denied/
      );
      assert.deepEqual(fs.readdirSync(dir), ["evidence-alias"]);
    }
});
test("post-freeze Luna approval uses a real nonblank reference, not a profile edit or numeric ID", () => {
  const frozenProfile = JSON.stringify(profile),
    freeze = {
      head: "a".repeat(40),
      planSha256: "b".repeat(64),
      dependencyManifest: { sha256: "c".repeat(64) },
    },
    auth = {
      approvalProvenance:
        "fixture-only approval reference (not live authority)",
      head: freeze.head,
      planSha256: freeze.planSha256,
      freezeSha256: "d".repeat(64),
      protocolSha256: "e".repeat(64),
      checkedCommandsSha256: "f".repeat(64),
      dependencyManifestSha256: "c".repeat(64),
    };
  const verify = (value) => caller.checkLunaApproval(value, freeze);
  assert.doesNotThrow(() => verify(auth));
  for (const approvalProvenance of [undefined, null, "", "  ", 61])
    assert.throws(() => verify({ ...auth, approvalProvenance }));
  for (const key of [
    "head",
    "planSha256",
    "freezeSha256",
    "protocolSha256",
    "checkedCommandsSha256",
    "dependencyManifestSha256",
  ])
    assert.throws(() => verify({ ...auth, [key]: undefined }));
  assert.throws(
    () => verify({ ...auth, dependencyManifestSha256: "0".repeat(64) }),
    /manifest mismatch/
  );
  assert.equal(JSON.stringify(profile), frozenProfile);
  assert.deepEqual(profile.humanMessages, []);
});
test("Luna production refuses transient worktree and aliases without private reads", async (t) => {
  const dir = root(t);
  assert.throws(
    () => prep.assertProductionWorktree(dir),
    /durable isolated worktree/
  );
  fs.symlinkSync(dir, dir + "-alias");
  t.after(() => fs.unlinkSync(dir + "-alias"));
  assert.throws(
    () => prep.assertProductionWorktree(dir + "-alias"),
    /alias denied/
  );
  const productionGuard = prep.assertProductionWorktree;
  try {
    // Keep these route checks offline even when the suite is run from a durable worktree.
    prep.assertProductionWorktree = () => productionGuard(dir);
    assert.throws(
      () =>
        caller.validateExecution({
          checkedSourceSha: caller.sourceSha(),
          pid: 1,
          output: profile.output,
          workspace: profile.workspace,
          profileName: profile.name,
        }),
      /durable isolated worktree/
    );
    assert.throws(
      () => caller.validateAuthorization({}, profile.name),
      /durable isolated worktree/
    );
    await assert.rejects(
      caller.finishCell("000", { profileName: profile.name }),
      /durable isolated worktree/
    );
  } finally {
    prep.assertProductionWorktree = productionGuard;
  }
  const realpath = fs.realpathSync;
  try {
    fs.realpathSync = (p) => p; // Synthetic durable path; do not create or migrate anything.
    assert.doesNotThrow(() =>
      prep.assertProductionWorktree("/home/fixture/isolated-luna")
    );
    for (const p of ["/tmp/luna", "/var/tmp/luna", "/dev/shm/luna"])
      assert.throws(
        () => prep.assertProductionWorktree(p),
        /durable isolated worktree/
      );
  } finally {
    fs.realpathSync = realpath;
  }
});

test("noncanonical alias paths cannot hide a symlink behind dot segments", async (t) => {
  const dir = root(t);
  fs.mkdirSync(dir + "/target");
  fs.symlinkSync(dir + "/target", dir + "/alias");
  for (const kind of ["output", "workspace"])
    for (const mode of ["run", "finish"]) {
      const options = {
        profileName: profile.name,
        validationOnly: true,
        output: dir + "/cells",
        workspace: dir + "/work",
        [kind]: dir + "/alias/../new",
      };
      await assert.rejects(
        mode === "run"
          ? caller.runCell(options)
          : caller.finishCell("000", options),
        /noncanonical destination denied/
      );
      assert.deepEqual(fs.readdirSync(dir), ["alias", "target"]);
      assert.deepEqual(fs.readdirSync(dir + "/target"), []);
    }
});
