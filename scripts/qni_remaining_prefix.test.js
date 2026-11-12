const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const { test } = require("node:test");
const { validateContinuationPrefix } = require("./qni_remaining_prefix");
const root = "full-native-continuation-v1-private/";
const hash = (bytes) => crypto.createHash("sha256").update(bytes).digest("hex");

// Entirely authored, portable records; no private evidence or SDK is needed.
function fixture() {
  const files = new Map();
  const put = (name, value) =>
    files.set(root + name, Buffer.from(JSON.stringify(value)));
  const plan = Buffer.from('{"fixture":true}');
  const pins = {
    head: "fixture-head",
    planSha: hash(plan),
    sourceSha256: hash("fixture-source"),
  };
  files.set(root + "candidate-plan-01/plan.json", plan);
  put("freeze.json", { head: pins.head });
  const ids = Array.from({ length: 53 }, (_, i) =>
    String(i + 34).padStart(4, "0")
  );
  for (const id of ids) {
    const common = {
      id,
      conditionName: "native-verification-full-continuation-v1",
      planSha256: pins.planSha,
      validationOnly: false,
    };
    put("cells/" + id + "/claim.json", {
      ...common,
      sourceSha256: pins.sourceSha256,
    });
    put("cells/" + id + "/finish.json", {
      ...common,
      workspaceConsumersConfirmedEnded: true,
      continuation: id === "0086" ? "pause" : "continue-unstarted",
      kind: id === "0086" ? "tool_security_violation" : "fixture-outcome",
    });
  }
  put("cells/pause.json", {
    id: "0086",
    kind: "tool_security_violation",
    pendingCleanup: true,
  });
  while (files.size < 996)
    put("records/" + files.size + ".json", { fixture: files.size });
  const seal = {
    instruction: 58,
    status: "BLOCKED_STOP0086",
    head: pins.head,
    firstSlot: "0034",
    lastAttempted: "0086",
    attempted: 53,
    finished: 53,
    unstarted: 2559,
    original0033Unadjudicated: true,
    files: 996,
    excludedHomesAndWorkspaces: true,
  };
  let reads = [];
  const input = {
    read: (name) => {
      reads.push(name);
      assert(files.has(name));
      return files.get(name);
    },
    exists: (name) => files.has(name),
    cellNames: [...ids, "pause.json"],
  };
  const reseal = () => {
    seal.entries = [...files].map(([path, bytes]) => ({
      path,
      bytes: bytes.length,
      sha256: hash(bytes),
    }));
    repin();
  };
  const repin = () => {
    input.sealBytes = Buffer.from(JSON.stringify(seal));
    pins.sealSha256 = hash(input.sealBytes);
  };
  const mutate = (name, change) => {
    const value = JSON.parse(files.get(root + name));
    change(value);
    put(name, value);
  };
  reseal();
  return {
    files,
    pins,
    input,
    seal,
    reads,
    put,
    mutate,
    reseal,
    repin,
    check: () => validateContinuationPrefix(input, pins),
  };
}

test("fixed 53 completed slots, 996 entries, pending security pause preserved", () => {
  const f = fixture();
  assert.equal(f.check(), true);
  assert.equal(f.seal.entries.length, 996);
  assert.equal(f.input.cellNames.length, 54);
  assert(!f.reads.some((p) => p.includes("/0033/")));
  assert(f.seal.entries.every((e) => f.reads.includes(e.path)));
});

test("identity parsing shares verified bytes only inside one prefix check", () => {
  const f = fixture();
  assert.equal(f.check(), true);
  const counts = new Map();
  for (const file of f.reads) counts.set(file, (counts.get(file) ?? 0) + 1);
  assert([...counts.values()].every((count) => count === 1));
  f.mutate("cells/0034/claim.json", (record) => {
    record.id = "changed";
  });
  assert.throws(f.check, /drift/);
});

test("sealed grading circuit is hashed without reading an owned workspace", () => {
  const f = fixture();
  f.files.delete([...f.files.keys()].at(-1));
  f.put("cells/0035/required-final-candidate/circuit.json", {
    authored: "sealed grading input, never a new model prompt",
  });
  f.reseal();
  assert.equal(f.check(), true);
  assert(!f.reads.some((name) => name.includes("/workspace/")));
});

test("completed plan remains separately pinned even when absent from the old seal", () => {
  const f = fixture(),
    plan = root + "candidate-plan-01/plan.json";
  f.seal.entries = f.seal.entries.filter((entry) => entry.path !== plan);
  f.put("records/seal-extra.json", {
    fixture: "old seal excludes its separately pinned plan",
  });
  const bytes = f.files.get(root + "records/seal-extra.json");
  f.seal.entries.push({
    path: root + "records/seal-extra.json",
    bytes: bytes.length,
    sha256: hash(bytes),
  });
  f.repin();
  assert.equal(f.check(), true);
  f.files.set(plan, Buffer.from("changed plan"));
  assert.throws(f.check, /completed plan drift/);
});

test("seal hash is checked before parsing or invoking readers", () => {
  const f = fixture();
  f.input.sealBytes = Buffer.from("not JSON");
  f.input.read = f.input.exists = () => assert.fail("must not read");
  assert.throws(f.check, /seal drift/);
  assert.equal(f.reads.length, 0);
});

test("unresealed entry byte and length drift are rejected", () => {
  for (const bytes of [Buffer.from("x"), Buffer.from('{"fixture":null}')]) {
    const f = fixture();
    f.files.set(root + "candidate-plan-01/plan.json", bytes);
    assert.throws(f.check, /drift/);
  }
});

// Resealing changes fixture pins only, never production approval values.
for (const [label, name, change] of [
  [
    "claim id",
    "cells/0034/claim.json",
    (r) => {
      r.id = "0033";
    },
  ],
  [
    "claim condition",
    "cells/0034/claim.json",
    (r) => {
      r.conditionName = "other";
    },
  ],
  [
    "claim plan",
    "cells/0034/claim.json",
    (r) => {
      r.planSha256 = "wrong";
    },
  ],
  [
    "claim source",
    "cells/0034/claim.json",
    (r) => {
      r.sourceSha256 = "wrong";
    },
  ],
  [
    "claim validation",
    "cells/0034/claim.json",
    (r) => {
      r.validationOnly = true;
    },
  ],
  [
    "finish id",
    "cells/0085/finish.json",
    (r) => {
      r.id = "0086";
    },
  ],
  [
    "finish condition",
    "cells/0085/finish.json",
    (r) => {
      r.conditionName = "other";
    },
  ],
  [
    "finish plan",
    "cells/0085/finish.json",
    (r) => {
      r.planSha256 = "wrong";
    },
  ],
  [
    "finish validation",
    "cells/0085/finish.json",
    (r) => {
      r.validationOnly = true;
    },
  ],
  [
    "unfinished consumers",
    "cells/0085/finish.json",
    (r) => {
      r.workspaceConsumersConfirmedEnded = false;
    },
  ],
  [
    "early pause",
    "cells/0034/finish.json",
    (r) => {
      r.continuation = "pause";
    },
  ],
  [
    "0086 resume",
    "cells/0086/finish.json",
    (r) => {
      r.continuation = "continue-unstarted";
    },
  ],
  [
    "0086 relabel",
    "cells/0086/finish.json",
    (r) => {
      r.kind = "tool_argument_error";
    },
  ],
  [
    "pause id",
    "cells/pause.json",
    (r) => {
      r.id = "0087";
    },
  ],
  [
    "pause relabel",
    "cells/pause.json",
    (r) => {
      r.kind = "tool_argument_error";
    },
  ],
  [
    "cleanup false",
    "cells/pause.json",
    (r) => {
      r.pendingCleanup = false;
    },
  ],
  [
    "freeze head",
    "freeze.json",
    (r) => {
      r.head = "wrong";
    },
  ],
  [
    "old plan hash",
    "candidate-plan-01/plan.json",
    (r) => {
      r.fixture = false;
    },
  ],
])
  test("rejects resealed " + label, () => {
    const f = fixture();
    f.mutate(name, change);
    f.reseal();
    assert.throws(f.check);
  });

for (const badPath of [
  "/absolute",
  root + "../escape",
  root + "a/./b",
  root + "a//b",
  root + "a\\b",
  "other-root/record",
  root + "home/secret",
  root + "active-workspace/secret",
])
  test("refuses unsafe entry before reads: " + badPath, () => {
    const f = fixture();
    f.seal.entries[995].path = badPath;
    f.repin();
    assert.throws(f.check);
    assert.equal(f.reads.length, 0);
  });

for (const artifact of [
  "cells/0087/required-final-candidate/circuit.json",
  "cells/0035/required-final-candidate/secret.json",
  "required-final-candidate/circuit.json",
])
  test("rejects unapproved grading artifact: " + artifact, () => {
    const f = fixture();
    f.seal.entries[995].path = root + artifact;
    f.repin();
    assert.throws(f.check, /unapproved grading artifact/);
    assert.equal(f.reads.length, 0);
  });

test("duplicate entry is refused before reads", () => {
  const f = fixture();
  f.seal.entries[995] = f.seal.entries[0];
  f.repin();
  assert.throws(f.check, /duplicate/);
  assert.equal(f.reads.length, 0);
});

for (const name of [
  "cells/0034/claim.json",
  "cells/0086/finish.json",
  "cells/pause.json",
  "freeze.json",
])
  test("requires listed " + name, () => {
    const f = fixture();
    f.files.delete(root + name);
    f.put("records/replacement.json", {});
    f.reseal();
    assert.throws(f.check, /unlisted/);
  });

for (const extra of ["0087", "0033", "unexpected"])
  test("rejects extra cell " + extra, () => {
    const f = fixture();
    f.input.cellNames.push(extra);
    assert.throws(f.check);
  });
test("0087 lstat existence rejects even with unchanged directory listing", () => {
  const f = fixture();
  f.input.exists = (name) => name === root + "cells/0087";
  assert.throws(f.check, /fresh/);
});

for (const [key, value] of Object.entries({
  instruction: 59,
  status: "READY",
  head: "wrong",
  firstSlot: "0033",
  lastAttempted: "0087",
  attempted: 54,
  finished: 52,
  unstarted: 2560,
  original0033Unadjudicated: false,
  files: 995,
}))
  test("rejects seal metadata drift: " + key, () => {
    const f = fixture();
    f.seal[key] = value;
    f.repin();
    assert.throws(f.check);
  });
test("requires exactly 996 entries", () => {
  const f = fixture();
  f.seal.entries.pop();
  f.repin();
  assert.throws(f.check);
});

for (const [field, value] of [
  ["bytes", -1],
  ["bytes", 1.5],
  ["sha256", "invalid"],
])
  test("rejects malformed entry " + field + "=" + value, () => {
    const f = fixture();
    f.seal.entries[995][field] = value;
    f.repin();
    assert.throws(f.check);
    assert.equal(f.reads.length, 0);
  });
test("same-length data mutation is rejected by entry hash", () => {
  const f = fixture();
  const name = root + "candidate-plan-01/plan.json";
  const bytes = Buffer.from(f.files.get(name));
  bytes[0] ^= 1;
  f.files.set(name, bytes);
  assert.throws(f.check, /bytes drift/);
});
