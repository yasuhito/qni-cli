const test = require("node:test");
const assert = require("node:assert/strict");
const { generate, loadSplit, devTasks, testTasks } = require("./qni_dev_split");
const { makeValidator, resolveArguments, variants } = require("./qni_dev_tool");
const { validateArguments } = require("./qni_native_tool");
const { realArgs, classify } = require("./qni_dev_replay");
const fixtures = require("./qni_dev_fixtures.json");
const baseline = makeValidator("baseline"),
  variant = makeValidator("messages-v1");
function compare(args) {
  const a = classify(validateArguments, args),
    b = classify(baseline, args),
    c = classify(variant, args);
  assert.deepEqual(b, a);
  assert.equal(c.kind === "PilotSafetyError", a.kind === "PilotSafetyError");
  if (a.kind === "admit") assert.deepEqual(c, a);
  if (a.kind !== "admit" && c.kind === "admit") {
    assert.ok(
      args[0] === "help" &&
        (args.length === 1 ||
          (args.length === 2 &&
            classify(baseline, [args[1], "--help"]).kind === "admit"))
    );
  }
  if (
    c.kind === "NativeArgumentError" &&
    a.kind === "NativeArgumentError" &&
    variants["messages-v1"][a.message]
  )
    assert.equal(c.message, variants["messages-v1"][a.message]);
}
test("split is frozen, complete, disjoint and deterministic", () => {
  const s = loadSplit();
  assert.deepEqual(generate(s.taskIds), s);
  assert.deepEqual(generate([...s.taskIds].reverse()), s);
  assert.equal(devTasks().length, 42);
  assert.equal(testTasks().length, 21);
  assert.equal(new Set([...devTasks(), ...testTasks()]).size, 63);
  assert.deepEqual([...devTasks(), ...testTasks()].sort(), s.taskIds);
});
test(`synthetic parity and safety: ${fixtures.length} inputs`, () =>
  fixtures.forEach(compare));
for (const name of ["expect-check-v1", "solve-first-v1"])
  test(`${name} preserves baseline validation and argument resolution`, () => {
    const candidate = makeValidator(name);
    for (const args of [...fixtures, ["help"], ["help", "run"]]) {
      const base = classify(baseline, args);
      assert.deepEqual(classify(candidate, args), base);
      if (base.kind === "PilotSafetyError") {
        assert.throws(() => resolveArguments(name, args), {
          name: base.kind,
          message: base.message,
        });
      } else {
        assert.deepEqual(
          resolveArguments(name, args),
          resolveArguments("baseline", args)
        );
      }
    }
  });
test("every improved message example is baseline-admitted", () => {
  for (const message of Object.values(variants["messages-v1"])) {
    assert.ok(message.length < 400);
    assert.ok(!message.includes("\u2014"));
    const examples = message.match(/\["[^\]]+\]/g);
    assert.ok(examples?.length);
    for (const example of examples)
      assert.equal(classify(baseline, JSON.parse(example)).kind, "admit");
  }
});
test(
  "real argument parity and safety",
  {
    skip:
      !process.env.QNI_DEV_EVIDENCE_ROOT &&
      "QNI_DEV_EVIDENCE_ROOT unset: read-only replay unavailable",
  },
  (t) => {
    let n = 0;
    for (const args of realArgs(process.env.QNI_DEV_EVIDENCE_ROOT)) {
      compare(args);
      n++;
    }
    assert.ok(n > 0);
    t.diagnostic(`Compared ${n} real argument arrays`);
  }
);

test("projection skips private values without decoding them", () => {
  const { rawField } = require("./qni_dev_replay");
  const line =
    '{"text":"ignored \u0041", "nested":[{"thinking":"ignored"}],"type":"tool_attempt","args":{"other":false,"args":["clear"]}}';
  assert.equal(JSON.parse(rawField(line, "type")), "tool_attempt");
  assert.deepEqual(JSON.parse(rawField(rawField(line, "args"), "args")), [
    "clear",
  ]);
  assert.equal(rawField(line, "absent"), undefined);
});
