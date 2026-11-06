const { test } = require("node:test"),
  assert = require("node:assert/strict");
const {
  makeSchedule,
  buildPrompts,
  gradeKind,
  continuation,
  TOOL_DESCRIPTION,
  prepare,
  checkPlan,
  summarizeSlots,
} = require("./prepare_qni_paired_pilot");
test("wrong answers remain observations and never impose the functional grade-passed gate", () => {
  assert.equal(gradeKind({ status: "failed", exitCode: 1 }, 1), "incorrect");
  assert.equal(
    gradeKind({ status: "disallowed", exitCode: 1 }, 1),
    "invalid_submission"
  );
  assert.equal(continuation("incorrect", true), "continue-unstarted");
  assert.equal(continuation("invalid_submission", true), "continue-unstarted");
  assert.equal(continuation("wall_timeout", true), "continue-unstarted");
  for (const kind of [
    "auth_error",
    "transport_error",
    "security_error",
    "grader_error",
    "model_tool_error",
  ])
    assert.equal(continuation(kind, true), "pause");
  assert.equal(continuation("incorrect", false), "pause");
  assert.equal(gradeKind({ status: "passed", exitCode: 1 }, 1), "grader_error");
});
test("comparison input is shared, tool-optional and free of a task-specific tool answer example", () => {
  const path = require("node:path"),
    p = buildPrompts(path.resolve(__dirname, "../tmp/typescript-tests/src"));
  assert.equal(p.length, 3);
  assert.equal(new Set(p.map((t) => t.system)).size, 1);
  for (const task of p) {
    assert.match(task.system, /任意/);
    assert.match(task.user, /asin\/acos\/atan/);
    assert.doesNotMatch(task.user, /qniで検算してから回答する/);
  }
  assert.match(TOOL_DESCRIPTION, /optional/i);
  assert.doesNotMatch(TOOL_DESCRIPTION, /CNOT|add X|--control|H --qubit/);
});
test("offline preparation freezes 24 paired slots and all 21 full-study settings without dispatch", () => {
  const fs = require("node:fs"),
    os = require("node:os"),
    path = require("node:path"),
    root = fs.mkdtempSync(path.join(os.tmpdir(), "qni-paired-plan-"));
  try {
    const output = path.join(root, "plan"),
      r = prepare(output, {
        compiled: path.resolve(__dirname, "../tmp/typescript-tests/src"),
        environment: false,
      });
    assert.equal(r.plan.cells.length, 24);
    assert.equal(r.plan.full.settings.length, 21);
    assert.equal(r.plan.full.answersPerReplicate, 2646);
    assert.equal(r.plan.dispatch.available, false);
    assert.equal(r.plan.liveAuthorized, false);
    assert.equal(checkPlan(output), true);
    const task = r.plan.tasks[0];
    fs.appendFileSync(path.join(output, task.userFile), "tampered");
    assert.throws(() => checkPlan(output));
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});
test("timeouts remain in attempted denominators and paused slots remain explicitly missing", () => {
  const r = summarizeSlots([{ kind: "correct" }, { kind: "wall_timeout" }], 3);
  assert.equal(r.attempted, 2);
  assert.equal(r.planned, 3);
  assert.equal(r.notStarted, 1);
  assert.equal(r.timeouts, 1);
  assert.equal(r.endToEndAttemptedRate, 0.5);
  assert.equal(r.plannedSuccessLowerBound, 1 / 3);
  assert.equal(r.plannedSuccessUpperBound, 2 / 3);
  assert.equal(r.completedAnswerDenominator, 1);
});
test("the preparation CLI rejects live dispatch flags", () => {
  const { spawnSync } = require("node:child_process"),
    path = require("node:path");
  const r = spawnSync(
    process.execPath,
    [
      path.join(__dirname, "prepare_qni_paired_pilot.js"),
      "--execute",
      "/synthetic/not-used",
    ],
    { encoding: "utf8" }
  );
  assert.equal(r.status, 1);
  assert.match(r.stderr, /No model dispatch exists/);
  assert.equal(r.stdout, "");
});
test("plan checking rejects redirected prompt paths before opening them", () => {
  const fs = require("node:fs"),
    os = require("node:os"),
    path = require("node:path"),
    root = fs.mkdtempSync(path.join(os.tmpdir(), "qni-paired-plan-path-"));
  try {
    const output = path.join(root, "plan"),
      r = prepare(output, {
        compiled: path.resolve(__dirname, "../tmp/typescript-tests/src"),
        environment: false,
      });
    r.plan.tasks[0].userFile = "../not-a-prompt";
    fs.writeFileSync(output + "/plan.json", JSON.stringify(r.plan));
    assert.throws(() => checkPlan(output));
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});
test("seeded schedule has 24 unique slots and counterbalances all three tasks", () => {
  const a = makeSchedule("test-seed");
  assert.deepEqual(a, makeSchedule("test-seed"));
  assert.notDeepEqual(a, makeSchedule("other-seed"));
  assert.equal(a.length, 24);
  assert.equal(new Set(a.map((c) => c.id)).size, 24);
  const pairs = new Map();
  for (const cell of a) {
    assert.equal(cell.effort, "high");
    const key = cell.provider + "/" + cell.model + "/" + cell.taskId;
    const p = pairs.get(key) ?? [];
    p.push(cell);
    pairs.set(key, p);
  }
  assert.equal(pairs.size, 12);
  for (const p of pairs.values())
    assert.deepEqual(p.map((c) => c.arm).sort(), ["no-tools", "qni-assisted"]);
  const first = [...pairs.values()].map((p) => p[0]);
  assert.equal(first.filter((c) => c.arm === "no-tools").length, 6);
  for (const task of new Set(a.map((c) => c.taskId)))
    assert.equal(
      first.filter((c) => c.taskId === task && c.arm === "no-tools").length,
      2
    );
});
