const { test } = require("node:test"),
  assert = require("node:assert/strict");
const {
  validateExecution,
  knownUsage,
  safeMessage,
  sourceSha,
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
