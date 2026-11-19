// Read-only complete namespace seal. Opaque event bytes are hashed, never parsed.
const assert = require("node:assert/strict"),
  fs = require("node:fs"),
  path = require("node:path"),
  { hash } = require("./prepare_qni_native_continuation"),
  { listFiles } = require("./qni_luna_prefix"),
  { safeRead } = require("./prepare_qni_native_full_study");
const prefix = "full-native-luna-remaining-v5-private/";
function validateV5Prefix(
  { sealBytes, fileNames, cellNames, read, exists },
  pin
) {
  assert.equal(hash(sealBytes), pin, "v5 seal drift");
  const seal = JSON.parse(sealBytes);
  assert.equal(seal.schema, "qni-luna-v5-prefix-seal-v1");
  assert.equal(seal.head, "a60daf39c42a9e2973f3e359d804df12f47dbc7d");
  assert.equal(seal.attempted, 143);
  assert.equal(seal.finished, 143);
  assert.equal(seal.correct, 114);
  assert.equal(seal.lastAttempted, "371");
  assert.equal(seal.compliantCorrect, 111);
  assert.equal(seal.unstarted, 365);
  assert.equal(seal.pausePresent, true);
  assert.equal(seal.files, seal.entries.length);
  const names = new Set();
  for (const e of seal.entries) {
    assert(e.path.startsWith(prefix));
    assert(!e.path.includes("\\"));
    assert(e.path.split("/").every((p) => p && p !== "." && p !== ".."));
    assert(!names.has(e.path));
    names.add(e.path);
    const bytes = read(e.path);
    assert.equal(bytes.length, e.bytes, "v5 length drift");
    assert.equal(hash(bytes), e.sha256, "v5 bytes drift");
  }
  assert.deepEqual(
    [...fileNames].sort(),
    [...names].sort(),
    "v5 namespace drift"
  );
  assert.deepEqual([...cellNames].sort(), [
    ...Array.from({ length: 143 }, (_, i) => String(i + 229).padStart(3, "0")),
    "pause.json",
  ]);
  for (let i = 229; i <= 371; i++)
    assert(
      names.has(prefix + `cells/${String(i).padStart(3, "0")}/finish.json`)
    );
  const result = JSON.parse(read(prefix + "cells/371/result.json")),
    finish = JSON.parse(read(prefix + "cells/371/finish.json")),
    pause = JSON.parse(read(prefix + "cells/pause.json"));
  assert.equal(result.failure, "tool_security_violation");
  assert.equal(finish.kind, "tool_security_violation");
  assert.equal(pause.id, "371");
  assert.equal(pause.kind, "tool_security_violation");
  assert.equal(pause.pendingCleanup, true, "v5 pause must remain pending");
  assert(!exists(prefix + "cells/372"), "v5 overlap refused");
  return true;
}
function checkV5Prefix(p = require("./qni_native_luna_remaining_v6_profile")) {
  const base = path.dirname(p.v5Root);
  return validateV5Prefix(
    {
      sealBytes: safeRead(path.dirname(p.v5Seal), path.basename(p.v5Seal)),
      fileNames: listFiles(p.v5Root, prefix),
      cellNames: fs.readdirSync(p.v5Root + "/cells"),
      read: (f) => safeRead(base, f),
      exists: (f) => {
        try {
          fs.lstatSync(path.join(base, f));
          return true;
        } catch (e) {
          if (e.code === "ENOENT") return false;
          throw e;
        }
      },
    },
    p.v5SealSha256
  );
}
function v5PrefixFiles(p) {
  checkV5Prefix(p);
  return [
    p.v5Seal,
    ...listFiles(p.v5Root, prefix).map((f) =>
      path.join(path.dirname(p.v5Root), f)
    ),
  ];
}
module.exports = { validateV5Prefix, checkV5Prefix, v5PrefixFiles };
