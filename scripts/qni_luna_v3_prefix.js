// Read-only complete namespace seal. Opaque event bytes are hashed, never parsed.
const assert = require("node:assert/strict"),
  fs = require("node:fs"),
  path = require("node:path"),
  { hash } = require("./prepare_qni_native_continuation"),
  { listFiles } = require("./qni_luna_prefix"),
  { safeRead } = require("./prepare_qni_native_full_study");
const prefix = "full-native-luna-remaining-v3-private/";
function validateV3Prefix(
  { sealBytes, fileNames, cellNames, read, exists },
  pin
) {
  assert.equal(hash(sealBytes), pin, "v3 seal drift");
  const seal = JSON.parse(sealBytes);
  assert.equal(seal.schema, "qni-luna-v3-prefix-seal-v1");
  assert.equal(seal.head, "783e1001eaa1c4297a9c51f72834a04382b17398");
  assert.equal(seal.attempted, 160);
  assert.equal(seal.finished, 159);
  assert.equal(seal.correct, 135);
  assert.equal(seal.lastAttempted, "184");
  assert.deepEqual(seal.unadjudicated, ["184"]);
  assert.equal(seal.unstarted, 552);
  assert.equal(seal.pausePresent, false);
  assert.equal(seal.files, seal.entries.length);
  const names = new Set();
  for (const e of seal.entries) {
    assert(e.path.startsWith(prefix));
    assert(!e.path.includes("\\"));
    assert(e.path.split("/").every((p) => p && p !== "." && p !== ".."));
    assert(!names.has(e.path));
    names.add(e.path);
    const bytes = read(e.path);
    assert.equal(bytes.length, e.bytes, "v3 length drift");
    assert.equal(hash(bytes), e.sha256, "v3 bytes drift");
  }
  assert.deepEqual(
    [...fileNames].sort(),
    [...names].sort(),
    "v3 namespace drift"
  );
  assert.deepEqual(
    [...cellNames].sort(),
    Array.from({ length: 160 }, (_, i) => String(i + 25).padStart(3, "0"))
  );
  for (let i = 25; i < 184; i++)
    assert(
      names.has(prefix + `cells/${String(i).padStart(3, "0")}/finish.json`)
    );
  assert(names.has(prefix + "cells/184/claim.json"));
  assert(
    !exists(prefix + "cells/184/finish.json"),
    "184 remains unadjudicated"
  );
  assert(!exists(prefix + "cells/185"), "v3 overlap refused");
  assert(!exists(prefix + "cells/pause.json"), "v3 pause drift");
  return true;
}
function checkV3Prefix(p = require("./qni_native_luna_remaining_v4_profile")) {
  const base = path.dirname(p.v3Root);
  return validateV3Prefix(
    {
      sealBytes: safeRead(path.dirname(p.v3Seal), path.basename(p.v3Seal)),
      fileNames: listFiles(p.v3Root, prefix),
      cellNames: fs.readdirSync(p.v3Root + "/cells"),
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
    p.v3SealSha256
  );
}
function v3PrefixFiles(p) {
  checkV3Prefix(p);
  return [
    p.v3Seal,
    ...listFiles(p.v3Root, prefix).map((f) =>
      path.join(path.dirname(p.v3Root), f)
    ),
  ];
}
module.exports = { validateV3Prefix, checkV3Prefix, v3PrefixFiles };
