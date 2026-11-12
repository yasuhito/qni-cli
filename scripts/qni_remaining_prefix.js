// Read-only preservation of the fixed 0034..0086 continuation, not resume authority.
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const rootRelative = "full-native-continuation-v1-private/";
const sealName = "execution-evidence-manifest-0086.json";
const conditionName = "native-verification-full-continuation-v1";
const hash = (bytes) => crypto.createHash("sha256").update(bytes).digest("hex");

function validateContinuationPrefix(
  { sealBytes, read, exists, cellNames },
  pins
) {
  // The pin is checked before parsing, or invoking any supplied file reader.
  assert.equal(
    hash(sealBytes),
    pins.sealSha256,
    "continuation execution seal drift"
  );
  const seal = JSON.parse(sealBytes);
  assert.equal(seal.instruction, 58);
  assert.equal(seal.status, "BLOCKED_STOP0086");
  assert.equal(seal.head, pins.head);
  assert.equal(seal.firstSlot, "0034");
  assert.equal(seal.lastAttempted, "0086");
  assert.equal(seal.attempted, 53);
  assert.equal(seal.finished, 53);
  assert.equal(seal.unstarted, 2559);
  assert.equal(seal.original0033Unadjudicated, true);
  assert.equal(seal.files, 996);
  assert.equal(seal.entries.length, 996);
  const entries = new Map();
  // Validate the entire namespace before allowing any entry reads.
  for (const e of seal.entries) {
    assert.equal(typeof e.path, "string");
    assert(!path.isAbsolute(e.path));
    assert(!e.path.includes("\\"));
    const parts = e.path.split("/");
    assert(parts.every((p) => p && p !== "." && p !== ".."));
    assert(
      !parts.some((p) => /home|workspace/i.test(p)),
      "private traversal refused"
    );
    assert(e.path.startsWith(rootRelative), "outside completed root");
    if (parts.includes("required-final-candidate")) {
      // Fixed sealed grading input only, not an owned workspace or prompt reuse.
      const match =
        /^cells\/(\d{4})\/required-final-candidate\/circuit\.json$/.exec(
          e.path.slice(rootRelative.length)
        );
      assert(
        match && Number(match[1]) >= 34 && Number(match[1]) <= 86,
        "unapproved grading artifact"
      );
    }
    assert(!entries.has(e.path), "duplicate seal entry");
    assert(Number.isSafeInteger(e.bytes) && e.bytes >= 0);
    assert(/^[a-f0-9]{64}$/.test(e.sha256));
    entries.set(e.path, e);
  }
  const verifiedRead = (relative) => {
    const entry = entries.get(relative);
    assert(entry, "unlisted prefix file: " + relative);
    const bytes = read(relative);
    assert.equal(
      bytes.length,
      entry.bytes,
      "continuation length drift: " + relative
    );
    assert.equal(
      hash(bytes),
      entry.sha256,
      "continuation bytes drift: " + relative
    );
    return bytes;
  };
  const ids = Array.from({ length: 53 }, (_, i) =>
    String(i + 34).padStart(4, "0")
  );
  const planPath = rootRelative + "candidate-plan-01/plan.json";
  const identityFiles = new Set([
    planPath,
    rootRelative + "freeze.json",
    rootRelative + "cells/pause.json",
    ...ids.flatMap((id) => [
      rootRelative + "cells/" + id + "/claim.json",
      rootRelative + "cells/" + id + "/finish.json",
    ]),
  ]);
  // Invocation-local verified bytes only; never retain full logs or grading inputs.
  const captured = new Map();
  for (const relative of entries.keys()) {
    const bytes = verifiedRead(relative);
    if (identityFiles.has(relative)) captured.set(relative, bytes);
  }
  const json = (relative) => {
    const bytes = captured.get(rootRelative + relative);
    assert(bytes, "unlisted prefix file: " + relative);
    return JSON.parse(bytes);
  };
  assert.deepEqual([...cellNames].sort(), [...ids, "pause.json"].sort());
  assert.equal(
    exists(rootRelative + "cells/0087"),
    false,
    "0087 must remain fresh"
  );
  // This plan has its own approved SHA; the old 996-entry seal does not list it.
  assert.equal(
    hash(captured.get(planPath) ?? read(planPath)),
    pins.planSha,
    "completed plan drift"
  );
  assert.equal(json("freeze.json").head, pins.head);
  for (const id of ids) {
    const claim = json("cells/" + id + "/claim.json");
    const finish = json("cells/" + id + "/finish.json");
    for (const record of [claim, finish]) {
      assert.equal(record.id, id);
      assert.equal(record.conditionName, conditionName);
      assert.equal(record.planSha256, pins.planSha);
      assert.equal(record.validationOnly, false);
    }
    assert.equal(claim.sourceSha256, pins.sourceSha256);
    assert.equal(finish.workspaceConsumersConfirmedEnded, true);
    assert.equal(
      finish.continuation,
      id === "0086" ? "pause" : "continue-unstarted"
    );
    if (id === "0086") assert.equal(finish.kind, "tool_security_violation");
  }
  const pause = json("cells/pause.json");
  assert.equal(pause.id, "0086");
  assert.equal(pause.kind, "tool_security_violation");
  assert.equal(pause.pendingCleanup, true);
  return true;
}

function checkContinuationPrefix() {
  const profile = require("./qni_native_remaining_profile");
  const { safeRead } = require("./prepare_qni_native_full_study");
  const base = path.dirname(profile.completedRoot);
  return validateContinuationPrefix(
    {
      sealBytes: safeRead(profile.completedRoot, sealName),
      read: (relative) => safeRead(base, relative),
      exists: (relative) => {
        try {
          fs.lstatSync(path.join(base, relative));
          return true;
        } catch (e) {
          if (e.code === "ENOENT") return false;
          throw e;
        }
      },
      cellNames: fs.readdirSync(profile.completedRoot + "/cells"),
    },
    {
      sealSha256: profile.completedSealSha256,
      head: profile.completedHead,
      planSha: profile.completedPlanSha,
      sourceSha256: profile.completedSourceSha256,
    }
  );
}

function continuationPrefixFiles() {
  checkContinuationPrefix();
  const profile = require("./qni_native_remaining_profile");
  const { safeRead } = require("./prepare_qni_native_full_study");
  const seal = JSON.parse(safeRead(profile.completedRoot, sealName));
  return [
    profile.completedRoot + "/" + sealName,
    profile.completedRoot + "/candidate-plan-01/plan.json",
    ...seal.entries.map((e) =>
      path.join(path.dirname(profile.completedRoot), e.path)
    ),
  ];
}
module.exports = {
  validateContinuationPrefix,
  checkContinuationPrefix,
  continuationPrefixFiles,
};
