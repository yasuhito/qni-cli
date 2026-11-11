const { test } = require("node:test"),
  assert = require("node:assert/strict"),
  fs = require("node:fs"),
  os = require("node:os"),
  path = require("node:path"),
  { spawnSync } = require("node:child_process"),
  { writeNewJson } = require("./qni_durable_json");

function fixture(t) {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), "qni-json-owned-"));
  t.after(() => fs.rmSync(directory, { recursive: true, force: true }));
  return { directory, file: path.join(directory, "grade-output.json") };
}

const value = { grade: "synthetic", nested: [1, true, "日本語"] };

test("complete private JSON is published and EEXIST preserves existing bytes", (t) => {
  const { directory, file } = fixture(t);
  writeNewJson(file, value);
  const original = fs.readFileSync(file);
  assert.deepEqual(JSON.parse(original), value);
  assert.equal(fs.statSync(file).mode & 0o777, 0o600);
  assert.throws(() => writeNewJson(file, { replaced: true }), {
    code: "EEXIST",
  });
  assert.deepEqual(fs.readFileSync(file), original);
  assert.deepEqual(fs.readdirSync(directory), [path.basename(file)]);
});

test("one parent-directory sync durably covers exclusive publication and temporary unlink", (t) => {
  const { file } = fixture(t),
    sync = fs.fsyncSync;
  let directories = 0,
    files = 0;
  t.mock.method(fs, "fsyncSync", function (fd) {
    if (fs.fstatSync(fd).isDirectory()) directories++;
    else files++;
    return sync.call(fs, fd);
  });
  writeNewJson(file, value);
  assert.equal(files, 1);
  assert.equal(directories, 1);
});

test("serialization failure creates no files", (t) => {
  const { directory, file } = fixture(t),
    error = new Error("synthetic serialization failure");
  assert.throws(
    () =>
      writeNewJson(file, {
        toJSON() {
          throw error;
        },
      }),
    (caught) => caught === error
  );
  const circular = {};
  circular.self = circular;
  assert.throws(() => writeNewJson(file, circular), TypeError);
  assert.throws(() => writeNewJson(file, undefined), TypeError);
  assert.deepEqual(fs.readdirSync(directory), []);
});

for (const point of [
  "beforewrite",
  "afterwrite",
  "beforecommit",
  "aftercommit",
]) {
  test(`owned synthetic SIGKILL ${point} never publishes empty JSON`, (t) => {
    const { directory, file } = fixture(t);
    // Fault injection lives only in this owned child, never in production APIs.
    const script = `
      const fs = require('node:fs');
      const write = fs.writeFileSync, link = fs.linkSync;
      const point = ${JSON.stringify(point)};
      const kill = () => process.kill(process.pid, 'SIGKILL');
      fs.writeFileSync = function(...args) {
        if (point === 'beforewrite') kill();
        const result = write.apply(this, args);
        if (point === 'afterwrite') kill();
        return result;
      };
      fs.linkSync = function(...args) {
        if (point === 'beforecommit') kill();
        const result = link.apply(this, args);
        if (point === 'aftercommit') kill();
        return result;
      };
      require(${JSON.stringify(path.resolve(__dirname, "qni_durable_json.js"))})
        .writeNewJson(${JSON.stringify(file)}, ${JSON.stringify(value)});
    `;
    const child = spawnSync(process.execPath, ["-e", script], {
      timeout: 5000,
    });
    assert.ifError(child.error);
    assert.equal(child.signal, "SIGKILL", child.stderr.toString());
    assert.equal(fs.existsSync(file), point === "aftercommit");
    if (fs.existsSync(file)) {
      assert(fs.statSync(file).size > 0);
      assert.deepEqual(JSON.parse(fs.readFileSync(file, "utf8")), value);
    }
    assert(fs.readdirSync(directory).some((name) => name.endsWith(".tmp")));
  });
}

test("failed temporary fsync removes only the owned temporary file", (t) => {
  const { directory, file } = fixture(t);
  const script = `
    const fs = require('node:fs');
    fs.fsyncSync = () => { throw new Error('synthetic sync failure'); };
    try {
      require(${JSON.stringify(path.resolve(__dirname, "qni_durable_json.js"))})
        .writeNewJson(${JSON.stringify(file)}, {synthetic:true});
      process.exitCode = 1;
    } catch (error) {
      if (error.message !== 'synthetic sync failure') throw error;
    }
  `;
  const child = spawnSync(process.execPath, ["-e", script], { timeout: 5000 });
  assert.ifError(child.error);
  assert.equal(child.status, 0, child.stderr.toString());
  assert.deepEqual(fs.readdirSync(directory), []);
});
