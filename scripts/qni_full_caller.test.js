// Request-free caller boundaries. All files are synthetic owned fixtures, never HOME.
const test = require("node:test"),
  assert = require("node:assert/strict"),
  fs = require("node:fs"),
  os = require("node:os"),
  path = require("node:path"),
  caller = require("./qni_paired_cell");
const NAME = "native-verification-full-v1";
function temp(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "qni-full-guard-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  return dir;
}
test("full study resolves only its fixed 2646-slot profile", () => {
  const p = caller.resolveProfile(NAME);
  assert.equal(p.name, NAME);
  assert.equal(p.slotCount, 2646);
  assert.equal(p.idWidth, 4);
  assert.equal(p.fullStudy, true);
  assert(p.output.endsWith("/full-native-verification-v1-private/cells"));
  assert.deepEqual(p.humanMessages, [34, 43, 46, 49, 52, 53]);
  assert.throws(() => caller.resolveProfile("native-verification-full-v2"));
});
test("validation paths cannot create full-study claims or touch its workspace", async (t) => {
  const dir = temp(t),
    p = caller.resolveProfile(NAME),
    priorOutput = fs.existsSync(p.output),
    priorWorkspace = fs.existsSync(p.workspace),
    common = {
      profileName: NAME,
      id: "0000",
      validationOnly: true,
      modelRuntime: {
        getModel() {
          throw new Error("runtime must not open");
        },
      },
      expectedBaseUrl: "http://127.0.0.1:1234",
    };
  await assert.rejects(
    caller.runCell({
      ...common,
      output: p.output,
      workspace: dir + "/workspace",
    }),
    /full study output forbidden/
  );
  await assert.rejects(
    caller.runCell({
      ...common,
      output: dir + "/cells",
      workspace: p.workspace,
    }),
    /full study workspace forbidden/
  );
  await assert.rejects(
    caller.finishCell("0000", {
      profileName: NAME,
      validationOnly: true,
      output: p.output,
      workspace: dir + "/workspace",
    }),
    /full study output forbidden/
  );
  assert.equal(fs.existsSync(p.output), priorOutput);
  assert.equal(fs.existsSync(p.workspace), priorWorkspace);
});
test("full guard accepts end slot2645 only after every prior terminal and cleanup", (t) => {
  const dir = temp(t);
  for (let i = 0; i < 2645; i++) {
    const d = path.join(dir, String(i).padStart(4, "0"));
    fs.mkdirSync(d);
    fs.writeFileSync(
      path.join(d, "finish.json"),
      JSON.stringify({
        id: String(i).padStart(4, "0"),
        conditionName: NAME,
        planSha256: caller.resolveProfile(NAME).planSha,
        kind: [
          "correct",
          "incorrect",
          "invalid_submission",
          "protocol_noncompliance",
          "wall_timeout",
          "turn_limit",
          "tool_budget",
        ][i % 7],
        workspaceConsumersConfirmedEnded: true,
        syntheticPredecessorOnly: true,
      })
    );
  }
  assert.doesNotThrow(() => caller.assertEligible("2645", dir, NAME));
  for (const id of ["00", "24", "2646", "00000", "-001", "../x", undefined, 0])
    assert.throws(() => caller.assertEligible(id, dir, NAME), /unknown slot/);
  const last = path.join(dir, "2644", "finish.json"),
    base = {
      id: "2644",
      conditionName: NAME,
      planSha256: caller.resolveProfile(NAME).planSha,
    };
  fs.writeFileSync(
    last,
    JSON.stringify({
      ...base,
      kind: "correct",
      workspaceConsumersConfirmedEnded: false,
    })
  );
  assert.throws(() => caller.assertEligible("2645", dir, NAME), /prior slot/);
  fs.writeFileSync(
    last,
    JSON.stringify({
      ...base,
      kind: "quota_error",
      workspaceConsumersConfirmedEnded: true,
    })
  );
  assert.throws(() => caller.assertEligible("2645", dir, NAME), /prior slot/);
  fs.writeFileSync(
    last,
    JSON.stringify({
      ...base,
      kind: "correct",
      workspaceConsumersConfirmedEnded: true,
    })
  );
  fs.writeFileSync(path.join(dir, "pause.json"), "{}");
  assert.throws(() => caller.assertEligible("2645", dir, NAME), /paused/);
  fs.unlinkSync(path.join(dir, "pause.json")); // synthetic fixture only
  fs.mkdirSync(path.join(dir, "2645"));
  assert.throws(
    () => caller.assertEligible("2645", dir, NAME),
    /already claimed/
  );
});
test("full authority binds one HEAD, plan, freeze, protocol and command bundle", () => {
  const profile = caller.resolveProfile(NAME),
    plan = { seed: "qni-native-full-2646-v1", caps: { cellOsMs: 300000 } },
    auth = {
      conditionName: NAME,
      plannedAnswers: 2646,
      seed: plan.seed,
      taskTree: "c8ed36f52b2ad3d27cc9477696d64d1d333f0594",
      freezeSha256: "freeze",
      protocolSha256: "protocol",
    },
    freeze = { head: "a".repeat(40) },
    protocol = {
      head: freeze.head,
      planSha256: profile.planSha,
      freezeSha256: auth.freezeSha256,
      conditionName: NAME,
      seed: plan.seed,
      caps: plan.caps,
    },
    commands = {
      head: freeze.head,
      planSha256: profile.planSha,
      freezeSha256: auth.freezeSha256,
      protocolSha256: auth.protocolSha256,
      commands: Array(2646).fill({}),
    },
    check = () =>
      caller.checkFullAuthority(
        auth,
        freeze,
        protocol,
        commands,
        plan,
        freeze.head
      );
  assert.doesNotThrow(check);
  for (const [object, key, bad] of [
    [auth, "conditionName", "native-verification-v2"],
    [auth, "plannedAnswers", 24],
    [auth, "seed", "other"],
    [auth, "taskTree", "wrong"],
    [protocol, "head", "wrong"],
    [protocol, "planSha256", "wrong"],
    [protocol, "freezeSha256", "wrong"],
    [protocol, "conditionName", "wrong"],
    [protocol, "caps", {}],
    [commands, "protocolSha256", "wrong"],
    [commands, "commands", []],
  ]) {
    const previous = object[key];
    object[key] = bad;
    assert.throws(check);
    object[key] = previous;
  }
  assert.throws(
    () =>
      caller.checkFullAuthority(
        auth,
        freeze,
        protocol,
        commands,
        plan,
        "b".repeat(40)
      ),
    /runtime HEAD/
  );
});
test("legacy guard retains24 slots and two-digit IDs", (t) => {
  const dir = temp(t);
  assert.doesNotThrow(() => caller.assertEligible("00", dir));
  assert.throws(() => caller.assertEligible("0000", dir), /unknown slot/);
  assert.throws(() => caller.assertEligible("24", dir), /unknown slot/);
  assert.throws(
    () => caller.assertEligible("0023", dir, "native-verification-v2"),
    /unknown slot/
  );
});
test("full finish refuses a grader after its remaining30s budget expired", async (t) => {
  const dir = temp(t),
    output = path.join(dir, "cells"),
    artifacts = path.join(output, "0000"),
    workspace = path.join(dir, "workspace");
  fs.mkdirSync(artifacts, { recursive: true });
  fs.mkdirSync(workspace);
  const s = fs.statSync(workspace),
    p = caller.resolveProfile(NAME),
    before = Date.now();
  fs.writeFileSync(
    path.join(artifacts, "claim.json"),
    JSON.stringify({
      id: "0000",
      validationOnly: true,
      workspace,
      conditionName: NAME,
      planSha256: p.planSha,
      sourceSha256: caller.sourceSha(),
      ownedIdentity: { dev: s.dev, ino: s.ino },
      cell: { taskId: "synthetic", arm: "no-tools" },
    })
  );
  fs.writeFileSync(
    path.join(artifacts, "result.json"),
    JSON.stringify({
      id: "0000",
      failure: null,
      finalText: '{"operations":[{"gate":"H","targets":[0]}]}',
    })
  );
  let graded = false;
  const f = await caller.finishCell("0000", {
    profileName: NAME,
    validationOnly: true,
    output,
    workspace,
    fixturePlan: {
      fixtureOnly: true,
      tasks: [{ taskId: "synthetic", availableGates: ["H(target)"] }],
    },
    consumersEnded: () => {
      t.mock.method(Date, "now", () => before + 60000);
      return { status: 1, stdout: "", stderr: "" };
    },
    grade: async () => {
      graded = true;
      throw new Error("must not start");
    },
  });
  assert.equal(graded, false);
  assert.equal(f.continuation, "pause");
  assert(f.failureKinds.includes("grader_error"));
});
test("full finish2645 archives an owned fixture after resource stop without grading", async (t) => {
  const dir = temp(t),
    output = path.join(dir, "cells"),
    workspace = path.join(dir, "workspace"),
    artifacts = path.join(output, "2645");
  fs.mkdirSync(artifacts, { recursive: true });
  fs.mkdirSync(workspace);
  const s = fs.statSync(workspace),
    profile = caller.resolveProfile(NAME);
  fs.writeFileSync(
    path.join(artifacts, "claim.json"),
    JSON.stringify({
      id: "2645",
      workspace,
      validationOnly: true,
      conditionName: NAME,
      planSha256: profile.planSha,
      ownedIdentity: { dev: s.dev, ino: s.ino },
      cell: { arm: "qni-assisted" },
    })
  );
  fs.writeFileSync(
    path.join(artifacts, "result.json"),
    JSON.stringify({
      id: "2645",
      failure: "wall_timeout",
      finalText: "",
      usageIncomplete: true,
    })
  );
  const f = await caller.finishCell("2645", {
    profileName: NAME,
    validationOnly: true,
    output,
    workspace,
    consumersEnded: () => ({ status: 1, stdout: "", stderr: "" }),
  });
  assert.equal(f.kind, "wall_timeout");
  assert.equal(f.workspaceConsumersConfirmedEnded, true);
  assert.equal(f.continuation, "continue-unstarted");
  assert(!fs.existsSync(workspace));
  assert(fs.existsSync(path.join(artifacts, "workspace")));
  await assert.rejects(
    caller.finishCell("2645", {
      profileName: NAME,
      validationOnly: true,
      output,
      workspace,
    }),
    /already finished/
  );
});
