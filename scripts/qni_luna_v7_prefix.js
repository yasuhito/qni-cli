// Read-only complete namespace seal. Opaque event bytes are hashed, never parsed.
const assert = require("node:assert/strict"),
  fs = require("node:fs"),
  path = require("node:path"),
  { hash } = require("./prepare_qni_native_continuation"),
  { listFiles } = require("./qni_luna_prefix"),
  { safeRead } = require("./prepare_qni_native_full_study");
const prefix = "full-native-luna-remaining-v7-private/";
function validateV7Prefix(
  { sealBytes, fileNames, cellNames, read, exists },
  pin
) {
  assert.equal(hash(sealBytes), pin, "v7 seal drift");
  const seal = JSON.parse(sealBytes);
  assert.equal(seal.schema, "qni-luna-v7-prefix-seal-v1");
  assert.equal(seal.head, "1df3e26954b792315f2f33ea8c5a08588f5a14f1");
  assert.equal(seal.attempted, 60);
  assert.equal(seal.finished, 60);
  assert.equal(seal.correct, 51);
  assert.equal(seal.lastAttempted, "506");
  assert.equal(seal.unstarted, 230);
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
    assert.equal(bytes.length, e.bytes, "v7 length drift");
    assert.equal(hash(bytes), e.sha256, "v7 bytes drift");
  }
  assert.deepEqual(
    [...fileNames].sort(),
    [...names].sort(),
    "v7 namespace drift"
  );
  assert.deepEqual([...cellNames].sort(), [
    ...Array.from({ length: 60 }, (_, i) => String(i + 447).padStart(3, "0")),
    "pause.json",
  ]);
  for (let i = 447; i <= 506; i++)
    assert(
      names.has(prefix + `cells/${String(i).padStart(3, "0")}/finish.json`)
    );
  const finish = JSON.parse(read(prefix + "cells/506/finish.json")),
    pause = JSON.parse(read(prefix + "cells/pause.json"));
  assert.equal(finish.kind, "tool_internal_error");
  assert.equal(pause.id, "506");
  assert.equal(pause.kind, "tool_internal_error");
  assert(!exists(prefix + "cells/507"), "v7 overlap refused");
  return true;
}
function checkV7Prefix(p = require("./qni_native_luna_remaining_v8_profile")) {
  const base = path.dirname(p.v7Root);
  return validateV7Prefix(
    {
      sealBytes: safeRead(path.dirname(p.v7Seal), path.basename(p.v7Seal)),
      fileNames: listFiles(p.v7Root, prefix),
      cellNames: fs.readdirSync(p.v7Root + "/cells"),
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
    p.v7SealSha256
  );
}
function v7PrefixFiles(p) {
  checkV7Prefix(p);
  return [
    p.v7Seal,
    ...listFiles(p.v7Root, prefix).map((f) =>
      path.join(path.dirname(p.v7Root), f)
    ),
  ];
}
module.exports = { validateV7Prefix, checkV7Prefix, v7PrefixFiles };
