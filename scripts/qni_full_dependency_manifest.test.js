const test = require("node:test"),
  assert = require("node:assert/strict"),
  fs = require("node:fs"),
  os = require("node:os"),
  path = require("node:path"),
  crypto = require("node:crypto");
const { capture, check } = require("./qni_full_dependency_manifest");
const { treeHash } = require("./qni_assistance_pilot");
const hash = (b) => crypto.createHash("sha256").update(b).digest("hex");
test("dependency manifest records exact file bytes, types, sizes and literal link targets", (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "qni-full-manifest-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  fs.mkdirSync(dir + "/nested");
  fs.writeFileSync(dir + "/nested/a", "literal fixture");
  fs.symlinkSync("nested/a", dir + "/link");
  const trees = { [dir]: treeHash(dir) },
    files = { [dir + "/nested/a"]: hash("literal fixture") },
    m = capture(trees, files);
  assert.equal(m.schema, "qni-full-dependency-manifest-v1");
  const f = m.trees[dir].entries.find((x) => x.path === "nested/a");
  assert.deepEqual(f, {
    path: "nested/a",
    type: "file",
    size: 15,
    sha256: hash("literal fixture"),
  });
  const link = m.trees[dir].entries.find((x) => x.path === "link");
  assert.equal(link.type, "symlink");
  assert.equal(link.linkTarget, "nested/a");
  assert.equal(link.sha256, hash("nested/a"));
  assert.doesNotThrow(() => check(m, trees, files));
  m.trees[dir].treeSha256 = "f".repeat(64);
  assert.throws(() => check(m, trees, files));
});
test("capture refuses dependency drift and manifest structural corruption", (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "qni-full-manifest-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  fs.writeFileSync(dir + "/a", "before");
  const trees = { [dir]: treeHash(dir) },
    m = capture(trees, {});
  m.trees[dir].entries.push({ ...m.trees[dir].entries[1] });
  assert.throws(() => check(m, trees, {}));
  fs.writeFileSync(dir + "/a", "after");
  assert.throws(() => capture(trees, {}), /drift/);
});
