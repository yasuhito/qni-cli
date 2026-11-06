const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const caller = require("./qni_paired_cell");
const { prepare } = require("./prepare_qni_paired_pilot");
const { profileName } = require("./qni_required_cell");
const compiled = path.resolve(__dirname, "../tmp/typescript-tests/src");
function fixture(t, { arm = "qni-assisted", failure = null } = {}) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "qni-required-test-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const planDir = dir + "/plan";
  const { plan } = prepare(planDir, { environment: false, compiled });
  plan.compiled = compiled;
  const output = dir + "/cells",
    workspace = dir + "/workspace";
  fs.mkdirSync(output + "/00", { recursive: true });
  fs.mkdirSync(workspace);
  const cell = { ...plan.cells[0], arm };
  const stat = fs.statSync(workspace);
  const put = (name, value) =>
    fs.writeFileSync(output + "/00/" + name, JSON.stringify(value));
  put("claim.json", {
    id: "00",
    cell,
    workspace,
    validationOnly: true,
    conditionName: profileName,
    planSha256: caller.resolveProfile(profileName).planSha,
    ownedIdentity: { dev: stat.dev, ino: stat.ino },
    sourceSha256: caller.sourceSha(),
  });
  put("result.json", { id: "00", failure, finalText: "{}" });
  return {
    output,
    args: {
      profileName,
      validationOnly: true,
      fixturePlan: plan,
      output,
      workspace,
      planDir,
      verifyRequired: async () => ({
        compliant: false,
        status: "missing-verification",
        meaningfulness: {},
      }),
      consumersEnded: () => ({ status: 1, stdout: "", stderr: "" }),
      grade: async (task) => ({
        code: 1,
        stdout: JSON.stringify({
          taskId: task.taskId,
          status: "failed",
          exitCode: 1,
        }),
      }),
    },
  };
}
test("fixed profiles keep the optional constants and required root distinct", () => {
  const optional = caller.resolveProfile();
  const required = caller.resolveProfile(profileName);
  assert.equal(optional.planDir, caller.PLAN);
  assert.equal(optional.output, caller.OUTPUT);
  assert.equal(optional.workspace, caller.WORKSPACE);
  assert.equal(optional.planSha, caller.PLAN_SHA);
  assert(Object.isFrozen(required));
  assert.notEqual(required.output, caller.OUTPUT);
  assert.notEqual(required.workspace, caller.WORKSPACE);
  assert.deepEqual(required.humanMessages, [34, 35, 39]);
  for (const name of ["optional", "../arbitrary", {}, null])
    assert.throws(() => caller.resolveProfile(name), /unknown fixed profile/);
});
test("required dependencies include the wrapper, fixed profile, prepare and verifier", () => {
  const files = caller.requiredFreezeFiles(
    { environmentPins: { bridgeSource: "/fixture/bridge" }, sourcePins: [] },
    profileName
  );
  for (const name of [
    "qni_required_cell.js",
    "qni_required_profile.js",
    "prepare_qni_required_pilot.js",
    "qni_required_verification.js",
  ])
    assert(files.includes(path.join(__dirname, name)));
});
test("required run refuses before runtime/auth when unchecked; arbitrary routing is refused", async () => {
  let opened = false;
  await assert.rejects(
    caller.runCell({
      profileName,
      id: "00",
      modelRuntime: {
        getModel() {
          opened = true;
        },
      },
    }),
    /checked caller source/
  );
  assert.equal(opened, false);
  await assert.rejects(
    caller.runCell({ profileName: "/tmp/plan", id: "00" }),
    /unknown fixed profile/
  );
  assert.throws(
    () =>
      caller.validateExecution({
        profileName,
        checkedSourceSha: caller.sourceSha(),
        pid: 2,
      }),
    /PID namespace/
  );
  const cli = spawnSync(
    process.execPath,
    [path.join(__dirname, "qni_required_cell.js"), "--run", "00", "wrong"],
    { encoding: "utf8" }
  );
  assert.equal(cli.status, 1);
  assert.match(cli.stderr, /Required cell refused/);
});
test("required assisted noncompliance retains the normal grade and permits counterpart", async (t) => {
  const h = fixture(t);
  const result = await caller.finishCell("00", h.args);
  assert.equal(result.answerKind, "incorrect");
  assert.equal(result.grading.status, "failed");
  assert.equal(result.failure, null);
  assert.equal(result.verification.compliant, false);
  assert.equal(result.kind, "protocol_noncompliance");
  assert.equal(result.continuation, "continue-unstarted");
  assert.equal(result.workspaceConsumersConfirmedEnded, true);
  assert(!fs.existsSync(h.output + "/pause.json"));
  assert.doesNotThrow(() => caller.assertEligible("01", h.output, profileName));
  assert.throws(
    () => caller.assertEligible("01", h.output),
    /unknown observation kind/
  );
});
test("required wrong control is an ordinary observation, not a grade-passed gate", async (t) => {
  const h = fixture(t, { arm: "no-tools" });
  const result = await caller.finishCell("00", h.args);
  assert.equal(result.kind, "incorrect");
  assert.equal(result.answerKind, "incorrect");
  assert.deepEqual(result.verification, {
    required: false,
    status: "not-applicable",
    compliant: null,
  });
  assert.doesNotThrow(() => caller.assertEligible("01", h.output, profileName));
});
test("terminal infra failure skips grading/verification and still pauses", async (t) => {
  const h = fixture(t, { failure: "transport_error" });
  h.args.grade = () => {
    throw new Error("must not regrade");
  };
  const result = await caller.finishCell("00", h.args);
  assert.equal(result.kind, "transport_error");
  assert.equal(result.failure, "transport_error");
  assert.equal(result.verification, undefined);
  assert.equal(result.continuation, "pause");
  assert.throws(
    () => caller.assertEligible("01", h.output, profileName),
    /pilot paused/
  );
});
test("noncompliance cannot continue without verified cleanup", () => {
  assert.equal(
    caller.profileContinuation("protocol_noncompliance", false, profileName),
    "pause"
  );
  assert.equal(
    caller.profileContinuation("protocol_noncompliance", true, profileName),
    "continue-unstarted"
  );
  assert.equal(
    caller.profileContinuation("transport_error", true, profileName),
    "pause"
  );
});

test("private verifier exception is an infrastructure pause, never noncompliance", async (t) => {
  const h = fixture(t);
  h.args.verifyRequired = () => {
    throw new Error("private detail");
  };
  const result = await caller.finishCell("00", h.args);
  assert.equal(result.answerKind, "incorrect");
  assert.equal(result.kind, "tool_internal_error");
  assert.equal(result.failure, "tool_internal_error");
  assert.equal(result.continuation, "pause");
  assert.throws(
    () => caller.assertEligible("01", h.output, profileName),
    /pilot paused/
  );
  assert(!JSON.stringify(result).includes("private detail"));
});
test("verifier injection is forbidden live and requires a fixture offline", async () => {
  await assert.rejects(
    caller.finishCell("00", { profileName, verifyRequired() {} }),
    /validation injection forbidden live/
  );
  await assert.rejects(
    caller.finishCell("00", {
      profileName,
      validationOnly: true,
      output: "/tmp/test-output",
      workspace: "/tmp/test-workspace",
      verifyRequired() {},
    }),
    /fixture verifier requires/
  );
});

for (const [status, code, answerKind] of [
  ["passed", 0, "correct"],
  ["disallowed", 2, "invalid_submission"],
]) {
  test(`noncompliance preserves ${answerKind} rather than regrading`, async (t) => {
    const h = fixture(t);
    h.args.grade = async (task) => ({
      code,
      stdout: JSON.stringify({ taskId: task.taskId, status, exitCode: code }),
    });
    let checked = false;
    h.args.verifyRequired = async (input) => {
      checked = true;
      assert.deepEqual(input.events, []);
      assert.equal(input.finalText, "{}");
      assert.equal(input.compiled, compiled);
      assert(Array.isArray(input.availableGates));
      assert(fs.existsSync(input.artifacts + "/grade-output.json"));
      assert(fs.existsSync(h.args.workspace));
      return {
        compliant: false,
        status: "missing-verification",
        meaningfulness: {},
      };
    };
    const result = await caller.finishCell("00", h.args);
    assert(checked);
    assert.equal(result.answerKind, answerKind);
    assert.equal(result.kind, "protocol_noncompliance");
    assert.equal(result.failure, null);
  });
}
test("compliant assisted result keeps its answer grade and provenance", async (t) => {
  const h = fixture(t);
  const verification = {
    compliant: true,
    status: "verified",
    meaningfulness: {},
  };
  h.args.verifyRequired = async () => verification;
  const result = await caller.finishCell("00", h.args);
  assert.equal(result.kind, "incorrect");
  assert.equal(result.answerKind, "incorrect");
  assert.equal(result.verification, verification);
  assert.equal(result.conditionName, profileName);
  assert.equal(result.planSha256, caller.resolveProfile(profileName).planSha);
  assert.equal(result.basePlanSha256, caller.PLAN_SHA);
  assert.doesNotThrow(() => caller.assertEligible("01", h.output, profileName));
});
