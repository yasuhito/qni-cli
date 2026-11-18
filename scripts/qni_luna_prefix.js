// Read-only seal of all v1 evidence, including its pending-cleanup workspace.
const assert = require("node:assert/strict"),
  fs = require("node:fs"),
  path = require("node:path"),
  { hash } = require("./prepare_qni_native_continuation");
const relativeRoot = "full-native-luna-remaining-v1-private/";
function validateLunaPrefix(
  { sealBytes, read, fileNames, cellNames, exists },
  pins
) {
  assert.equal(hash(sealBytes), pins.sealSha256, "Luna prefix seal drift");
  const seal = JSON.parse(sealBytes);
  assert.equal(seal.schema, "qni-luna-prefix-seal-v1");
  assert.equal(seal.status, "BLOCKED_STOP024");
  assert.equal(seal.head, pins.head);
  assert.equal(seal.attempted, 25);
  assert.equal(seal.finished, 24);
  assert.equal(seal.lastAttempted, "024");
  assert.equal(seal.unstarted, 712);
  assert.equal(seal.files, seal.entries.length);
  const names = new Set();
  for (const e of seal.entries) {
    assert.equal(typeof e.path, "string");
    assert(e.path.startsWith(relativeRoot));
    assert(!e.path.includes("\\"));
    assert(e.path.split("/").every((p) => p && p !== "." && p !== ".."));
    assert(!names.has(e.path), "duplicate Luna seal entry");
    names.add(e.path);
    assert(Number.isSafeInteger(e.bytes) && e.bytes >= 0);
    assert(/^[a-f0-9]{64}$/.test(e.sha256));
  }
  assert.deepEqual(
    [...fileNames].sort(),
    [...names].sort(),
    "Luna prefix namespace drift"
  );
  const captured = new Map();
  for (const e of seal.entries) {
    const bytes = read(e.path);
    assert.equal(bytes.length, e.bytes, "Luna prefix length drift");
    assert.equal(hash(bytes), e.sha256, "Luna prefix bytes drift");
    if (
      ["cells/024/result.json", "cells/pause.json"].includes(
        e.path.slice(relativeRoot.length)
      )
    )
      captured.set(e.path.slice(relativeRoot.length), bytes);
  }
  assert.deepEqual(
    [...cellNames].sort(),
    [
      ...Array.from({ length: 25 }, (_, i) => String(i).padStart(3, "0")),
      "pause.json",
    ].sort()
  );
  assert.equal(
    exists(relativeRoot + "cells/025"),
    false,
    "025 must remain fresh"
  );
  const result = JSON.parse(captured.get("cells/024/result.json"));
  assert.equal(result.id, "024");
  assert.equal(result.conditionName, "native-verification-luna-remaining-v1");
  assert.equal(result.planSha256, pins.planSha);
  assert.equal(result.validationOnly, false);
  assert.equal(result.failure, "tool_security_violation");
  const pause = JSON.parse(captured.get("cells/pause.json"));
  assert.equal(pause.id, "024");
  assert.equal(pause.kind, "tool_security_violation");
  assert.equal(pause.pendingCleanup, true);
  return true;
}
function listFiles(root, prefix = relativeRoot) {
  const files = [];
  for (const name of fs.readdirSync(root).sort()) {
    const file = path.join(root, name),
      s = fs.lstatSync(file);
    assert(!s.isSymbolicLink(), "Luna prefix symlink denied");
    if (s.isDirectory()) files.push(...listFiles(file, prefix + name + "/"));
    else {
      assert(s.isFile());
      files.push(prefix + name);
    }
  }
  return files;
}
function checkLunaPrefix(
  profile = require("./qni_native_luna_remaining_v2_profile")
) {
  const old = require("./qni_native_luna_remaining_profile"),
    { safeRead } = require("./prepare_qni_native_full_study"),
    root = profile.predecessorRoot,
    base = path.dirname(root);
  return validateLunaPrefix(
    {
      sealBytes: safeRead(
        path.dirname(profile.predecessorSeal),
        path.basename(profile.predecessorSeal)
      ),
      read: (relative) => safeRead(base, relative),
      fileNames: listFiles(root),
      cellNames: fs.readdirSync(root + "/cells"),
      exists: (relative) => {
        try {
          fs.lstatSync(path.join(base, relative));
          return true;
        } catch (e) {
          if (e.code === "ENOENT") return false;
          throw e;
        }
      },
    },
    {
      sealSha256: profile.predecessorSealSha256,
      head: "c7dd8b7375049208ca3b8fa78758554b14d9a036",
      planSha: old.planSha,
    }
  );
}
function lunaPrefixFiles(
  p = require("./qni_native_luna_remaining_v2_profile")
) {
  checkLunaPrefix(p);
  return [
    p.predecessorSeal,
    ...listFiles(p.predecessorRoot).map((f) =>
      path.join(path.dirname(p.predecessorRoot), f)
    ),
  ];
}
module.exports = {
  validateLunaPrefix,
  checkLunaPrefix,
  lunaPrefixFiles,
  listFiles,
};
