const { test } = require("node:test"),
  assert = require("node:assert/strict");
const {
  validateExecution,
  knownUsage,
  safeMessage,
  sourceSha,
  verifySmoke,
  SMOKE_OUTPUT,
} = require("./qni_native_cell");
test("native caller cannot open auth before an exact checked-source execution command", () => {
  assert.throws(
    () => validateExecution("no-tools", "not-checked", false),
    /source/
  );
  assert.throws(() => validateExecution("other", "not-checked", false), /arm/);
  assert.throws(
    () => validateExecution("qni-assisted", "not-checked", false),
    /source/
  );
});
test("checked caller still refuses execution outside the owned PID namespace", () => {
  assert.throws(
    () => validateExecution("no-tools", sourceSha(), false),
    /namespace/
  );
  assert.doesNotThrow(() => validateExecution("no-tools", sourceSha(), true));
});
test("CLI refuses an unchecked source before constructing a native SDK session", () => {
  const cp = require("node:child_process"),
    path = require("node:path");
  const r = cp.spawnSync(
    process.execPath,
    [
      path.join(__dirname, "qni_native_cell.js"),
      "--run",
      "no-tools",
      "not-checked",
    ],
    { encoding: "utf8" }
  );
  assert.equal(r.status, 1);
  assert.match(r.stderr, /sensitive error text omitted/);
  assert.equal(r.stdout, "");
});
test("smoke requires successful build followed by actual nonempty run or expect output", () => {
  assert.equal(verifySmoke([]).status, "unused");
  assert.equal(
    verifySmoke([
      { type: "start", id: "a", args: ["add"] },
      { type: "end", id: "a", result: { code: 0, displayText: "" } },
    ]).passed,
    false
  );
  const records = [
    { type: "start", id: "a", args: ["add", "X"] },
    { type: "end", id: "a", result: { code: 0, displayText: "" } },
    { type: "start", id: "b", args: ["run"] },
    {
      type: "end",
      id: "b",
      result: { code: 0, displayText: "synthetic actual output" },
    },
  ];
  assert.equal(verifySmoke(records).passed, true);
  assert.equal(verifySmoke([...records, { type: "error" }]).status, "error");
});
test("dedicated smoke CLI refuses unchecked sources and arbitrary extra arms", () => {
  const { spawnSync } = require("node:child_process"),
    path = require("node:path");
  for (const args of [
    ["--smoke", "not-checked"],
    ["--smoke", "no-tools", "not-checked"],
    ["--finish-smoke", "no-tools"],
  ]) {
    const r = spawnSync(
      process.execPath,
      [path.join(__dirname, "qni_native_cell.js"), ...args],
      { encoding: "utf8" }
    );
    assert.equal(r.status, 1);
    assert.equal(r.stdout, "");
  }
});
test("help-repaired smoke has an independent fixed single-attempt record root", () => {
  assert.equal(
    SMOKE_OUTPUT,
    "/home/yasuhito/.local/share/qni-evidence/model-effort-matrix-20261104/pilot-native-help-smoke-private/cell"
  );
  assert.notEqual(
    SMOKE_OUTPUT,
    "/home/yasuhito/.local/share/qni-evidence/model-effort-matrix-20261104/pilot-native-smoke-private/cell"
  );
});
test("normalized absent usage is unknown rather than zero", () => {
  assert.equal(
    knownUsage({ usage: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 } }),
    null
  );
  assert.equal(knownUsage({}), null);
  assert.deepEqual(
    knownUsage({ usage: { input: 2, output: 3, cacheRead: 0, cacheWrite: 0 } }),
    { input: 2, output: 3, cacheRead: 0, cacheWrite: 0 }
  );
});
test("native auth error text is not retained in the message ledger", () => {
  const m = safeMessage({
    role: "assistant",
    content: [],
    usage: { input: 0, output: 0 },
    stopReason: "error",
    errorMessage: "SYNTHETIC_CREDENTIAL_VALUE",
  });
  assert.equal(m.errorMessageOmitted, true);
  assert(!JSON.stringify(m).includes("SYNTHETIC_CREDENTIAL_VALUE"));
});
