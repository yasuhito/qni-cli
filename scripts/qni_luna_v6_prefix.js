// Read-only complete namespace seal. Opaque event bytes are hashed, never parsed.
const assert = require("node:assert/strict"),
  fs = require("node:fs"),
  path = require("node:path"),
  { hash } = require("./prepare_qni_native_continuation"),
  { listFiles } = require("./qni_luna_prefix"),
  { safeRead } = require("./prepare_qni_native_full_study");
const prefix = "full-native-luna-remaining-v6-private/";
function validateV6Prefix(
  { sealBytes, fileNames, cellNames, read, exists },
  pin
) {
  assert.equal(hash(sealBytes), pin, "v6 seal drift");
  const seal = JSON.parse(sealBytes);
  assert.equal(seal.schema, "qni-luna-v6-prefix-seal-v1");
  assert.equal(seal.head, "0051b53487dc0466437c04df49c58044ae84d6f1");
  assert.equal(seal.attempted, 75);
  assert.equal(seal.finished, 75);
  assert.equal(seal.correct, 58);
  assert.equal(seal.lastAttempted, "446");
  assert.equal(seal.unstarted, 290);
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
    assert.equal(bytes.length, e.bytes, "v6 length drift");
    assert.equal(hash(bytes), e.sha256, "v6 bytes drift");
  }
  assert.deepEqual(
    [...fileNames].sort(),
    [...names].sort(),
    "v6 namespace drift"
  );
  assert.deepEqual([...cellNames].sort(), [
    ...Array.from({ length: 75 }, (_, i) => String(i + 372).padStart(3, "0")),
    "pause.json",
  ]);
  for (let i = 372; i <= 446; i++)
    assert(
      names.has(prefix + `cells/${String(i).padStart(3, "0")}/finish.json`)
    );
  const finish = JSON.parse(read(prefix + "cells/446/finish.json")),
    pause = JSON.parse(read(prefix + "cells/pause.json"));
  assert.equal(finish.kind, "transport_error");
  assert.equal(pause.id, "446");
  assert.equal(pause.kind, "transport_error");
  assert(
    !exists(prefix + "cells/446/result.json"),
    "446 result must remain absent"
  );
  assert(
    !exists(prefix + "cells/446/external-lifetime.json"),
    "446 lifetime must remain absent"
  );
  assert(!exists(prefix + "cells/447"), "v6 overlap refused");
  return true;
}
function checkV6Prefix(p = require("./qni_native_luna_remaining_v7_profile")) {
  const base = path.dirname(p.v6Root);
  return validateV6Prefix(
    {
      sealBytes: safeRead(path.dirname(p.v6Seal), path.basename(p.v6Seal)),
      fileNames: listFiles(p.v6Root, prefix),
      cellNames: fs.readdirSync(p.v6Root + "/cells"),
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
    p.v6SealSha256
  );
}
function v6PrefixFiles(p) {
  checkV6Prefix(p);
  return [
    p.v6Seal,
    ...listFiles(p.v6Root, prefix).map((f) =>
      path.join(path.dirname(p.v6Root), f)
    ),
  ];
}
module.exports = { validateV6Prefix, checkV6Prefix, v6PrefixFiles };
