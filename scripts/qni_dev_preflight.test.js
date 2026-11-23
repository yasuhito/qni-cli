const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { assertDevDestination, verifyPins } = require("./qni_dev_preflight");
test("destination guard rejects direct and symlink aliases, including missing descendants", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "qni-dev-preflight-"));
  try {
    const formal = path.join(root, "formal");
    fs.mkdirSync(formal);
    fs.symlinkSync(formal, path.join(root, "alias"));
    assert.throws(() => assertDevDestination(formal, formal));
    assert.throws(() =>
      assertDevDestination(path.join(root, "alias/missing/cell"), formal)
    );
    assert.equal(
      assertDevDestination(path.join(root, "formal-other"), formal),
      path.join(root, "formal-other")
    );
    fs.symlinkSync(path.join(root, "absent"), path.join(root, "dangling"));
    assert.throws(() =>
      assertDevDestination(path.join(root, "dangling/cell"), formal)
    );
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});
test("runtime version drift fails closed before opening runtime files", () => {
  assert.throws(
    () => verifyPins({ environmentPins: { nodeVersion: "v0.0.0" } }),
    /node version drift/
  );
});
