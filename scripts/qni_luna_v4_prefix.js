// Read-only complete namespace seal. Opaque event bytes are hashed, never parsed.
const assert = require("node:assert/strict"),
  fs = require("node:fs"),
  path = require("node:path"),
  { hash } = require("./prepare_qni_native_continuation"),
  { listFiles } = require("./qni_luna_prefix"),
  { safeRead } = require("./prepare_qni_native_full_study");
const prefix = "full-native-luna-remaining-v4-private/";
function validateV4Prefix(
  { sealBytes, fileNames, cellNames, read, exists },
  pin
) {
  assert.equal(hash(sealBytes), pin, "v4 seal drift");
  const seal = JSON.parse(sealBytes);
  assert.equal(seal.schema, "qni-luna-v4-prefix-seal-v1");
  assert.equal(seal.head, "3a50ed1f1f307d5a07117f3103a28213ff655294");
  assert.equal(seal.attempted, 44);
  assert.equal(seal.finished, 43);
  assert.equal(seal.correct, 31);
  assert.equal(seal.lastAttempted, "228");
  assert.deepEqual(seal.unadjudicated, ["228"]);
  assert.equal(seal.unstarted, 508);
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
    assert.equal(bytes.length, e.bytes, "v4 length drift");
    assert.equal(hash(bytes), e.sha256, "v4 bytes drift");
  }
  assert.deepEqual(
    [...fileNames].sort(),
    [...names].sort(),
    "v4 namespace drift"
  );
  assert.deepEqual(
    [...cellNames].sort(),
    Array.from({ length: 44 }, (_, i) => String(i + 185).padStart(3, "0"))
  );
  for (let i = 185; i < 228; i++)
    assert(
      names.has(prefix + `cells/${String(i).padStart(3, "0")}/finish.json`)
    );
  assert(names.has(prefix + "cells/228/claim.json"));
  assert(
    !exists(prefix + "cells/228/finish.json"),
    "228 remains unadjudicated"
  );
  assert(!exists(prefix + "cells/229"), "v4 overlap refused");
  assert(!exists(prefix + "cells/pause.json"), "v4 pause drift");
  return true;
}
function checkV4Prefix(p = require("./qni_native_luna_remaining_v5_profile")) {
  const base = path.dirname(p.v4Root);
  return validateV4Prefix(
    {
      sealBytes: safeRead(path.dirname(p.v4Seal), path.basename(p.v4Seal)),
      fileNames: listFiles(p.v4Root, prefix),
      cellNames: fs.readdirSync(p.v4Root + "/cells"),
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
    p.v4SealSha256
  );
}
function v4PrefixFiles(p) {
  checkV4Prefix(p);
  return [
    p.v4Seal,
    ...listFiles(p.v4Root, prefix).map((f) =>
      path.join(path.dirname(p.v4Root), f)
    ),
  ];
}
module.exports = { validateV4Prefix, checkV4Prefix, v4PrefixFiles };
