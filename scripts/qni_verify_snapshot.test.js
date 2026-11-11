const { test } = require("node:test"),
  assert = require("node:assert/strict"),
  fs = require("node:fs"),
  os = require("node:os"),
  path = require("node:path"),
  crypto = require("node:crypto");
const { verifyFrozenSnapshot } = require("./qni_verify_snapshot"),
  { treeHash } = require("./qni_assistance_pilot");
const sha = (file) =>
  crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex");
function fixture(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "qni-snapshot-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  function write(name, content = name) {
    const file = path.join(root, name);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, content);
    return file;
  }
  return { root, write };
}
function expected(roots, files) {
  return [
    Object.fromEntries(roots.map((root) => [root, treeHash(root)])),
    Object.fromEntries(files.map((file) => [file, sha(file)])),
  ];
}
function withReadHook(hook, run) {
  const original = fs.readFileSync;
  fs.readFileSync = function (file, ...args) {
    const bytes = original.call(this, file, ...args);
    hook(file, bytes);
    return bytes;
  };
  try {
    return run();
  } finally {
    fs.readFileSync = original;
  }
}

test("every disjoint/nested/link-root digest matches legacy; lexical reads shared only per call", (t) => {
  const { root, write } = fixture(t);
  const payload = write(
    "runtime/node_modules/package/native",
    Buffer.alloc(1024 * 1024, 37)
  );
  const empty = write("runtime/node_modules/package/empty", "");
  const top = write("runtime/top", "top");
  const other = write("other/file", "other");
  const outside = write("outside", "outside");
  const scalarOnly = write("scalar-only", "not in any tree");
  const runtime = path.join(root, "runtime"),
    nested = path.join(runtime, "node_modules");
  fs.symlinkSync("../other", path.join(runtime, "link"));
  fs.symlinkSync("missing", path.join(runtime, "broken"));
  fs.symlinkSync("runtime", path.join(root, "alias"));
  const linkRoot = path.join(runtime, "link");
  const aliasNested = path.join(root, "alias/node_modules");
  // Deliberately register children first; include roots behind ancestor links.
  const roots = [
    path.dirname(payload),
    aliasNested,
    nested,
    linkRoot,
    path.join(linkRoot, "file"),
    runtime,
    path.join(root, "other"),
    outside,
  ];
  const scalarPaths = [empty, payload, top, outside, other, scalarOnly];
  const [trees, files] = expected(roots, scalarPaths);
  for (let invocation = 0; invocation < 2; invocation++) {
    const reads = new Map();
    const result = withReadHook(
      (file) => reads.set(file, (reads.get(file) || 0) + 1),
      () => verifyFrozenSnapshot(trees, files)
    );
    assert.deepEqual(result.trees, trees);
    assert.deepEqual(result.files, files);
    assert([...reads.values()].every((count) => count === 1));
    for (const file of scalarPaths) assert.equal(reads.get(file), 1);
    assert.equal(
      reads.get(path.join(aliasNested, "package/native")),
      1,
      "lexical aliases are not inode-deduplicated"
    );
    assert.deepEqual(result.stats, {
      fileReads: reads.size,
      fileBytes: [...reads.keys()].reduce(
        (sum, file) => sum + fs.statSync(file).size,
        0
      ),
      treeCount: roots.length,
      scalarCount: scalarPaths.length,
    });
  }
});

test("file mutation during read is refused even if old bytes matched", (t) => {
  const { root, write } = fixture(t),
    file = write("tree/pinned", "original");
  const [trees, files] = expected([path.dirname(file)], [file]);
  assert.throws(
    () =>
      withReadHook(
        (p) => {
          if (p === file) fs.writeFileSync(file, "modified"); // same length
        },
        () => verifyFrozenSnapshot(trees, files)
      ),
    /frozen dependency mutation/
  );
  assert(fs.existsSync(root));
});

test("directory mutation during its walk is refused", (t) => {
  const { write } = fixture(t),
    file = write("tree/child", "original");
  const dir = path.dirname(file),
    [trees, files] = expected([dir], []);
  assert.throws(
    () =>
      withReadHook(
        (p) => {
          if (p === file) fs.writeFileSync(path.join(dir, "added"), "new");
        },
        () => verifyFrozenSnapshot(trees, files)
      ),
    /frozen dependency mutation/
  );
});

test("fresh calls reread changed source and pinned files across await; no boundary cache", async (t) => {
  const { write } = fixture(t);
  const source = write("source.js", "source"),
    pinned = write("tree/pinned", "pinned");
  const [trees, files] = expected([path.dirname(pinned)], [source, pinned]);
  verifyFrozenSnapshot(trees, files);
  await Promise.resolve(); // A grading/verification boundary must discard all prior work.
  // Independently checking a pin must not exempt it from the next call.
  assert.equal(sha(pinned), files[pinned]);
  fs.writeFileSync(pinned, "edited");
  assert.throws(
    () => verifyFrozenSnapshot(trees, files),
    /frozen dependency drift/
  );
  fs.writeFileSync(pinned, "pinned");
  fs.writeFileSync(source, "edited");
  assert.throws(
    () => verifyFrozenSnapshot(trees, files),
    /frozen dependency drift/
  );
  fs.writeFileSync(pinned, "edited again");
  assert.throws(
    () => verifyFrozenSnapshot(trees, {}),
    /frozen dependency tree drift/
  );
});

test("all nested roots are compared, in input order, after scalar comparisons", (t) => {
  const { write } = fixture(t),
    file = write("outer/inner/file");
  const inner = path.dirname(file),
    outer = path.dirname(inner);
  const [trees, files] = expected([inner, outer], [file]);
  const wrongTrees = { [inner]: "first tree", [outer]: "second tree" };
  assert.throws(
    () => verifyFrozenSnapshot(wrongTrees, { [file]: "scalar first" }),
    (error) =>
      error.message.includes("frozen dependency drift") &&
      error.expected === "scalar first"
  );
  assert.throws(
    () => verifyFrozenSnapshot(wrongTrees, files),
    (error) =>
      error.message.includes("frozen dependency tree drift") &&
      error.expected === "first tree"
  );
  assert.throws(
    () => verifyFrozenSnapshot({ ...trees, [inner]: "bad nested" }, files),
    /frozen dependency tree drift/
  );
});

test("scalars must be regular files without symlinks at any ancestor", (t) => {
  const { root, write } = fixture(t),
    file = write("dir/file");
  fs.symlinkSync("dir", path.join(root, "alias"));
  fs.symlinkSync("dir/file", path.join(root, "link"));
  for (const link of [path.join(root, "alias/file"), path.join(root, "link")])
    assert.throws(
      () => verifyFrozenSnapshot({}, { [link]: sha(file) }),
      /symlink denied/
    );
  assert.throws(
    () => verifyFrozenSnapshot({}, { [path.dirname(file)]: "invalid" }),
    /regular file/
  );
  assert.deepEqual(verifyFrozenSnapshot({}, {}), {
    trees: {},
    files: {},
    stats: { fileReads: 0, fileBytes: 0, treeCount: 0, scalarCount: 0 },
  });
});
