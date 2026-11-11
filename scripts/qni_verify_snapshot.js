const fs = require("node:fs"),
  path = require("node:path"),
  crypto = require("node:crypto"),
  assert = require("node:assert/strict");

const fingerprintFields = [
  "dev",
  "ino",
  "size",
  "mtimeNs",
  "ctimeNs",
  "mode",
  "uid",
  "gid",
];
const stat = (file) => fs.lstatSync(file, { bigint: true });
function unchanged(file, before) {
  const after = stat(file);
  assert(
    fingerprintFields.every((field) => before[field] === after[field]),
    `frozen dependency mutation: ${file}`
  );
}
function noSymlinks(file) {
  for (let p = file; p !== path.dirname(p); p = path.dirname(p))
    assert(!stat(p).isSymbolicLink(), "symlink denied");
}
const hasher = () => crypto.createHash("sha256");

// All state is invocation-local. Only the current file's buffer is retained.
function verifyFrozenSnapshot(trees, files) {
  const roots = Object.keys(trees),
    scalars = Object.keys(files);
  for (const file of [...roots, ...scalars])
    assert(
      path.isAbsolute(file) && path.resolve(file) === file,
      "canonical absolute path required"
    );
  for (const file of scalars) noSymlinks(file);
  const registered = new Set(roots),
    visited = new Set(),
    actualTrees = {},
    actualFiles = {},
    stats = {
      fileReads: 0,
      fileBytes: 0,
      treeCount: roots.length,
      scalarCount: scalars.length,
    };

  function read(file, before, active) {
    if (Object.hasOwn(files, file))
      assert(before.isFile(), "frozen dependency must be a regular file");
    const bytes = fs.readFileSync(file);
    stats.fileReads++;
    stats.fileBytes += bytes.length;
    for (const entry of active) entry.hash.update(bytes);
    if (Object.hasOwn(files, file))
      actualFiles[file] = hasher().update(bytes).digest("hex");
    unchanged(file, before);
  }
  function visit(file, active) {
    const before = stat(file);
    let own;
    if (registered.has(file)) {
      own = { root: file, hash: hasher() };
      visited.add(file);
      active = [...active, own];
    }
    for (const entry of active) {
      // slice preserves the legacy leading slash (path.relative does not).
      const relative =
        file === entry.root
          ? ""
          : file.slice(entry.root === "/" ? 0 : entry.root.length);
      entry.hash.update(relative + "\0");
    }
    if (before.isSymbolicLink()) {
      const target = fs.readlinkSync(file);
      for (const entry of active) entry.hash.update("link:" + target);
    } else if (before.isDirectory()) {
      for (const name of fs.readdirSync(file).sort())
        visit(path.join(file, name), active);
    } else {
      read(file, before, active);
    }
    if (before.isDirectory() || before.isSymbolicLink())
      unchanged(file, before);
    if (own) actualTrees[file] = own.hash.digest("hex");
  }
  // A parent walk never follows a link. Roots hidden beneath links therefore
  // remain unvisited and get their own walk, just like the original treeHash.
  for (const root of [...roots].sort((a, b) => a.length - b.length))
    if (!visited.has(root)) visit(root, []);
  for (const file of scalars) {
    if (!Object.hasOwn(actualFiles, file)) read(file, stat(file), []);
    noSymlinks(file);
  }
  // Preserve the caller's scalar-then-tree comparison order, not walk order.
  for (const file of scalars)
    assert.equal(actualFiles[file], files[file], "frozen dependency drift");
  for (const root of roots)
    assert.equal(
      actualTrees[root],
      trees[root],
      "frozen dependency tree drift"
    );
  return { trees: actualTrees, files: actualFiles, stats };
}

module.exports = { verifyFrozenSnapshot };
