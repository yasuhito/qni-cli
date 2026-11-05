// Private-copy preparation only. Does not authorize publication or read credentials.
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const zlib = require("node:zlib");
const assert = require("node:assert/strict");
const MARKER = "[THOUGHT OMITTED IN PUBLICATION COPY]";
const SOURCE_SHA =
  "5d4d7d10464acaf064c0f2e13fd9ccf5bce85d3c4b2ddba8eb2806b885b598d8";
const TASKS = [
  "basic-gates/bell-state-change-3",
  "basic-gates/two-qubit-gate-4",
  "preparing-states/wstate-arbitrary",
];
const hash = (data) => crypto.createHash("sha256").update(data).digest("hex");
function omitThoughts(value) {
  const changes = [];
  function visit(v, pointer) {
    if (Array.isArray(v)) return v.map((x, i) => visit(x, pointer + "/" + i));
    if (!v || typeof v !== "object") return v;
    const out = {};
    for (const [key, child] of Object.entries(v)) {
      const slot =
        pointer + "/" + key.replaceAll("~", "~0").replaceAll("/", "~1");
      const thought =
        typeof child === "string" &&
        ((v.type === "thinking" &&
          ["thinking", "text", "content"].includes(key)) ||
          (["thinking_start", "thinking_delta", "thinking_end"].includes(
            v.type
          ) &&
            ["delta", "content", "thinking"].includes(key)));
      if (thought) {
        out[key] = MARKER;
        if (child !== MARKER)
          changes.push({
            pointer: slot,
            type: v.type,
            beforeCharacters: child.length,
            afterCharacters: MARKER.length,
          });
      } else
        Object.defineProperty(out, key, {
          value: visit(child, slot),
          enumerable: true,
          writable: true,
          configurable: true,
        });
    }
    return out;
  }
  return { value: visit(value, ""), changes };
}
function verifyOnlyThoughts(before, after) {
  let changed = 0;
  function compare(a, b, parent, key) {
    if (Object.is(a, b)) return;
    if (typeof a === "string" && typeof b === "string") {
      assert.equal(b, MARKER);
      const type = parent?.type;
      assert(
        type === "thinking"
          ? ["thinking", "text", "content"].includes(key)
          : typeof type === "string" &&
              /^thinking_(start|delta|end)$/.test(type) &&
              ["delta", "content", "thinking"].includes(key)
      );
      changed++;
      return;
    }
    assert(a && b && typeof a === "object" && typeof b === "object");
    assert.equal(Array.isArray(a), Array.isArray(b));
    assert.deepEqual(Object.keys(a), Object.keys(b));
    for (const k of Object.keys(a)) compare(a[k], b[k], a, k);
  }
  compare(before, after, null, null);
  return changed;
}
function prepareCandidate(source, destination) {
  source = fs.realpathSync(source);
  const manifestBytes = fs.readFileSync(path.join(source, "manifest.json"));
  assert.equal(hash(manifestBytes), SOURCE_SHA);
  const manifest = JSON.parse(manifestBytes),
    selected = [];
  assert.equal(manifest.mappings.length, 1325);
  const output = path.resolve(destination);
  assert(!fs.existsSync(output), "destination must be new");
  assert(!output.startsWith(source + path.sep));
  fs.mkdirSync(output, { mode: 0o700 });
  const changes = [];
  for (const entry of manifest.mappings) {
    assert(
      !path.isAbsolute(entry.path) && !entry.path.split("/").includes("..")
    );
    const original = path.join(source, entry.path),
      target = path.join(output, entry.path);
    assert(fs.lstatSync(original).isFile());
    const bytes = fs.readFileSync(original);
    assert.equal(hash(bytes), entry.gzipSha256);
    fs.mkdirSync(path.dirname(target), { recursive: true, mode: 0o700 });
    const affected =
      entry.model === "claude-opus-5-5" &&
      entry.effort === "max" &&
      TASKS.includes(entry.taskId);
    if (!affected) {
      fs.copyFileSync(original, target);
      fs.chmodSync(target, 0o600);
      continue;
    }
    selected.push(entry.taskId);
    const text = zlib.gunzipSync(bytes).toString("utf8");
    assert.equal(hash(text), entry.sanitizedSha256);
    const slots = [];
    const next = text
      .split("\n")
      .map((line, index) => {
        if (!line) return line;
        const before = JSON.parse(line),
          result = omitThoughts(before);
        const count = verifyOnlyThoughts(before, result.value);
        assert.equal(count, result.changes.length);
        slots.push(...result.changes.map((c) => ({ line: index + 1, ...c })));
        return JSON.stringify(result.value);
      })
      .join("\n");
    assert(slots.length > 0);
    const compressed = zlib.gzipSync(next, { level: 9, mtime: 0 });
    fs.writeFileSync(target, compressed, { mode: 0o600, flag: "wx" });
    changes.push({
      path: entry.path,
      taskId: entry.taskId,
      beforeSanitizedSha256: entry.sanitizedSha256,
      beforeGzipSha256: entry.gzipSha256,
      afterSanitizedSha256: hash(next),
      afterGzipSha256: hash(compressed),
      slots,
      nonThinkingFieldsUnchanged: true,
    });
    entry.sanitizedSha256 = hash(next);
    entry.gzipSha256 = hash(compressed);
    entry.sanitizedBytes = Buffer.byteLength(next);
    entry.gzipBytes = compressed.length;
    entry.thoughtOmissions = slots.length;
  }
  assert.deepEqual(selected.sort(), TASKS.slice().sort());
  manifest.schemaVersion = "qni-private-publication-candidate-v2";
  manifest.status =
    "private-awaiting-independent-review-and-human-publication-approval";
  manifest.parentManifestSha256 = SOURCE_SHA;
  manifest.redactionPolicy = {
    ...manifest.redactionPolicy,
    preserved: manifest.redactionPolicy.preserved.map((rule) =>
      rule === "plaintext thinking and streaming deltas"
        ? "plaintext thinking and streaming deltas except the three explicitly omitted Opus/max calls"
        : rule
    ),
  };
  manifest.thoughtOmission = {
    marker: MARKER,
    affectedCalls: 3,
    fields: changes.reduce((n, c) => n + c.slots.length, 0),
    rules: [
      "object.type=thinking: existing string fields thinking/text/content",
      "object.type=thinking_start|thinking_delta|thinking_end: existing string fields delta/content/thinking",
    ],
    usageUnchanged: true,
    finalAnswersUnchanged: true,
    eventShapeUnchanged: true,
  };
  manifest.sanitizedBytes = manifest.mappings.reduce(
    (n, e) => n + e.sanitizedBytes,
    0
  );
  manifest.gzipBytes = manifest.mappings.reduce((n, e) => n + e.gzipBytes, 0);
  const serialized = JSON.stringify(manifest, null, 2) + "\n";
  fs.writeFileSync(path.join(output, "manifest.json"), serialized, {
    mode: 0o600,
    flag: "wx",
  });
  const audit = {
    sourceManifestSha256: SOURCE_SHA,
    candidateManifestSha256: hash(serialized),
    marker: MARKER,
    changedCalls: 3,
    unchangedGzip: 1322,
    changes,
    independentReviewCompleted: false,
    publicationApproved: false,
  };
  return {
    manifest,
    audit,
    manifestSha256: hash(serialized),
    manifestBytes: Buffer.byteLength(serialized),
  };
}
module.exports = { MARKER, omitThoughts, verifyOnlyThoughts, prepareCandidate };
if (require.main === module) {
  try {
    const [source, output, auditFile, ...extra] = process.argv.slice(2);
    assert(source && output && auditFile && extra.length === 0);
    const checkout = path.resolve(__dirname, "..");
    for (const target of [output, auditFile]) {
      const parent = fs.realpathSync(path.dirname(path.resolve(target)));
      assert(parent !== checkout && !parent.startsWith(checkout + path.sep));
      assert.equal(
        fs.statSync(parent).mode & 0o077,
        0,
        "private parent required"
      );
      assert(!fs.existsSync(target));
    }
    const result = prepareCandidate(source, output);
    fs.writeFileSync(auditFile, JSON.stringify(result.audit, null, 2) + "\n", {
      mode: 0o600,
      flag: "wx",
    });
    console.log(
      JSON.stringify({
        manifestSha256: result.manifestSha256,
        gzipFiles: 1325,
        unchangedGzip: 1322,
        omittedFields: result.manifest.thoughtOmission.fields,
        gzipBytes: result.manifest.gzipBytes,
        manifestBytes: result.manifestBytes,
        totalBytes: result.manifest.gzipBytes + result.manifestBytes,
      })
    );
  } catch {
    console.error(
      "Private candidate preparation failed; no raw values printed."
    );
    process.exitCode = 1;
  }
}
