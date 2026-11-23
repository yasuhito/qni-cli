const test = require("node:test"),
  assert = require("node:assert/strict");
const report = require("./qni_dev_report"),
  runner = require("./qni_dev_run");
const cell = (over) => ({
  arm: "qni-assisted",
  effort: "low",
  taskId: "t/a",
  rep: 0,
  kind: "correct",
  answerKind: "correct",
  failure: null,
  errors: 0,
  ...over,
});
test("exact McNemar matches hand-computed tails", () => {
  const near = (a, b) => assert(Math.abs(a - b) < 5e-4, `${a} vs ${b}`);
  near(report.mcnemar(1, 7).oneSided, 0.0352);
  near(report.mcnemar(1, 7).twoSided, 0.0703);
  near(report.mcnemar(36, 23).twoSided, 0.1175);
  assert.deepEqual(report.mcnemar(0, 0), { n: 0, oneSided: 1, twoSided: 1 });
});
test("pairs with an infrastructure failure are excluded, not counted as wrong", () => {
  const ref = [cell({ taskId: "t/a" }), cell({ taskId: "t/b" })];
  const cand = [
    cell({ taskId: "t/a" }),
    cell({
      taskId: "t/b",
      kind: "transport_error",
      failure: "transport_error",
      answerKind: null,
    }),
  ];
  const r = report.compare(ref, cand);
  assert.equal(r.pairs, 1);
  assert.equal(r.excluded, 1);
});
test("the acceptance rule needs significance, no regression and no more tool errors", () => {
  const ref = [],
    cand = [];
  for (let i = 0; i < 10; i++) {
    ref.push(
      cell({
        taskId: "t/" + i,
        answerKind: "incorrect",
        kind: "incorrect",
        errors: 2,
      })
    );
    cand.push(cell({ taskId: "t/" + i, errors: 1 }));
  }
  const good = report.verdict(report.compare(ref, cand));
  assert.equal(good.accept, true);
  const noisy = cand.map((c) => ({ ...c, errors: 5 }));
  const worse = report.verdict(report.compare(ref, noisy));
  assert.equal(worse.accept, false);
  assert.match(worse.reasons.join(), /tool errors/);
  const same = report.verdict(report.compare(cand, cand));
  assert.equal(same.accept, false);
  assert.match(same.reasons.join(), /p is not below/);
});
test("an effort that gets worse by more than five points rejects the candidate", () => {
  const ref = [],
    cand = [];
  for (let i = 0; i < 12; i++) {
    ref.push(
      cell({
        taskId: "t/" + i,
        effort: "off",
        answerKind: "incorrect",
        kind: "incorrect",
      })
    );
    cand.push(cell({ taskId: "t/" + i, effort: "off" }));
  }
  for (let i = 0; i < 10; i++) {
    ref.push(cell({ taskId: "u/" + i, effort: "low" }));
    cand.push(
      cell({
        taskId: "u/" + i,
        effort: "low",
        answerKind: "incorrect",
        kind: "incorrect",
      })
    );
  }
  const v = report.verdict(report.compare(ref, cand));
  assert.equal(v.accept, false);
  assert.match(v.reasons.join(), /effort low worse/);
});
test("the runner plans 252 dev cells with paired arms adjacent and a deterministic order", () => {
  const o = runner.parse(["--variant", "baseline", "--rep", "0"]);
  const one = runner.plan(o),
    two = runner.plan(o);
  assert.equal(one.length, 252);
  assert.deepEqual(one, two);
  for (let i = 0; i < one.length; i += 2) {
    assert.equal(one[i].taskId, one[i + 1].taskId);
    assert.equal(one[i].effort, one[i + 1].effort);
    assert.notEqual(one[i].arm, one[i + 1].arm);
  }
  const other = runner.plan(
    runner.parse(["--variant", "baseline", "--rep", "1"])
  );
  assert.notDeepEqual(one, other);
});
test("the runner refuses an unknown option, a bad parallelism and a test split without --final-test", () => {
  assert.throws(
    () => runner.parse(["--variant", "b", "--rep", "0", "--nope"]),
    /unknown option/
  );
  assert.throws(
    () => runner.parse(["--variant", "b", "--rep", "0", "--parallel", "3"]),
    /parallel/
  );
  assert.throws(() => runner.parse(["--rep", "0"]), /variant/);
});
