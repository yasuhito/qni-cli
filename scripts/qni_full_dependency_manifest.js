// Full-study attribution inventory. It never follows links or reads credentials.
const fs = require("node:fs"),
  path = require("node:path"),
  crypto = require("node:crypto"),
  assert = require("node:assert/strict");
const SCHEMA = "qni-full-dependency-manifest-v1";
const digest = (bytes) =>
  crypto.createHash("sha256").update(bytes).digest("hex");
function item(file, relative) {
  const s = fs.lstatSync(file);
  if (s.isSymbolicLink()) {
    const linkTarget = fs.readlinkSync(file);
    return {
      record: {
        path: relative,
        type: "symlink",
        size: Buffer.byteLength(linkTarget),
        sha256: digest(linkTarget),
        linkTarget,
      },
      bytes: "link:" + linkTarget,
    };
  }
  if (s.isDirectory())
    return {
      record: { path: relative, type: "directory", size: s.size, sha256: null },
      bytes: null,
    };
  assert(s.isFile(), "unsupported dependency file type");
  const bytes = fs.readFileSync(file);
  return {
    record: {
      path: relative,
      type: "file",
      size: bytes.length,
      sha256: digest(bytes),
    },
    bytes,
  };
}
function capture(trees, files) {
  const result = { schema: SCHEMA, trees: {}, files: {} };
  for (const [root, expected] of Object.entries(trees)) {
    assert(path.isAbsolute(root));
    const h = crypto.createHash("sha256"),
      entries = [];
    function visit(file, relative) {
      const x = item(file, relative);
      h.update(relative + "\0");
      entries.push(x.record);
      if (x.bytes !== null) h.update(x.bytes);
      else
        for (const name of fs.readdirSync(file).sort())
          visit(path.join(file, name), relative + "/" + name);
    }
    visit(root, "");
    const actual = h.digest("hex");
    assert.equal(actual, expected, "dependency tree drift during inventory");
    // Store conventional relative paths, independent of the treeHash slash prefix.
    result.trees[root] = {
      treeSha256: actual,
      entries: entries.map((x) => ({
        ...x,
        path: x.path.startsWith("/") ? x.path.slice(1) : x.path,
      })),
    };
  }
  for (const [file, expected] of Object.entries(files)) {
    const x = item(file, file).record;
    assert.equal(
      x.type,
      "file",
      "frozen scalar dependency must be a regular file"
    );
    assert.equal(x.sha256, expected, "dependency file drift during inventory");
    result.files[file] = x;
  }
  check(result, trees, files);
  return result;
}
function check(manifest, trees, files) {
  assert.equal(manifest.schema, SCHEMA);
  assert.deepEqual(
    Object.keys(manifest.trees).sort(),
    Object.keys(trees).sort()
  );
  assert.deepEqual(
    Object.keys(manifest.files).sort(),
    Object.keys(files).sort()
  );
  for (const [root, expected] of Object.entries(trees)) {
    const t = manifest.trees[root];
    assert.equal(t.treeSha256, expected);
    assert(Array.isArray(t.entries) && t.entries.length > 0);
    const seen = new Set();
    for (const x of t.entries) {
      assert(
        typeof x.path === "string" &&
          !path.isAbsolute(x.path) &&
          !x.path.split("/").some((p) => p === ".." || p === ".")
      );
      assert(!seen.has(x.path), "duplicate dependency inventory path");
      seen.add(x.path);
      assert(Number.isSafeInteger(x.size) && x.size >= 0);
      assert(["file", "directory", "symlink"].includes(x.type));
      if (x.type === "directory") assert.equal(x.sha256, null);
      else assert(/^[a-f0-9]{64}$/.test(x.sha256));
      if (x.type === "symlink") {
        assert.equal(typeof x.linkTarget, "string");
        assert.equal(x.sha256, digest(x.linkTarget));
        assert.equal(x.size, Buffer.byteLength(x.linkTarget));
      } else assert.equal(x.linkTarget, undefined);
    }
    assert(seen.has(""), "dependency root record missing");
  }
  for (const [file, expected] of Object.entries(files)) {
    const x = manifest.files[file];
    assert.equal(x.path, file);
    assert.equal(x.type, "file");
    assert.equal(x.sha256, expected);
    assert(Number.isSafeInteger(x.size) && x.size >= 0);
  }
  return true;
}
module.exports = { capture, check };
