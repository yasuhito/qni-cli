const { test } = require("node:test"),
  assert = require("node:assert/strict"),
  fs = require("node:fs"),
  os = require("node:os"),
  path = require("node:path"),
  { spawn } = require("node:child_process"),
  { once } = require("node:events"),
  { createFinishJournal } = require("./qni_finish_journal");

function fixture(t, budget = 10000) {
  const directory = fs.mkdtempSync(
    path.join(os.tmpdir(), "qni-journal-owned-")
  );
  t.after(() => fs.rmSync(directory, { recursive: true, force: true }));
  const file = path.join(directory, "finish-phases.jsonl"),
    deadline = Date.now() + budget,
    journal = createFinishJournal(directory, deadline);
  return {
    directory,
    file,
    deadline,
    journal,
    read: () =>
      fs.readFileSync(file, "utf8").trim().split("\n").map(JSON.parse),
  };
}

test("sync and async record private bounded metadata, not action results", async (t) => {
  const { journal, file, deadline, read } = fixture(t),
    secret = { privatePayload: "not journal metadata" };
  assert.equal(
    journal.sync("guards", () => secret),
    secret
  );
  assert.equal(
    await journal.async("grade", async () => {
      await new Promise((resolve) => setTimeout(resolve, 5));
      return secret;
    }),
    secret
  );
  journal.mark("finish");
  const records = read();
  assert.deepEqual(
    records.map(({ phase, event }) => [phase, event]),
    [
      ["guards", "start"],
      ["guards", "end"],
      ["grade", "start"],
      ["grade", "end"],
      ["finish", "mark"],
    ]
  );
  let elapsed = -1;
  for (const record of records) {
    assert(record.elapsedMs >= elapsed);
    elapsed = record.elapsedMs;
    assert.equal(record.remainingMs, deadline - Date.parse(record.iso));
    assert.deepEqual(
      Object.keys(record).sort(),
      [
        "elapsedMs",
        "event",
        "iso",
        "phase",
        "remainingMs",
        ...(record === records[0] ? [] : ["previousRecordWriteMs"]),
        ...(record.event === "end" ? ["actionElapsedMs"] : []),
      ].sort()
    );
    if (record.event === "end") assert(record.actionElapsedMs >= 0);
    if (record !== records[0]) assert(record.previousRecordWriteMs >= 0);
  }
  assert(records[3].elapsedMs > records[2].elapsedMs);
  assert.equal(fs.statSync(file).mode & 0o777, 0o600);
  assert(!fs.readFileSync(file, "utf8").includes(secret.privatePayload));
});

test("error paths preserve the original error without its message or stack", async (t) => {
  const { journal, file, read } = fixture(t),
    error = new TypeError("private error payload");
  assert.throws(
    () =>
      journal.sync("guard", () => {
        throw error;
      }),
    (caught) => caught === error
  );
  await assert.rejects(
    journal.async("grade", async () => {
      throw error;
    }),
    (caught) => caught === error
  );
  const records = read();
  assert.deepEqual(
    records.map((record) => record.event),
    ["start", "error", "start", "error"]
  );
  assert.equal(records[1].errorName, "TypeError");
  assert.equal(records[3].errorName, "TypeError");
  for (const record of records) {
    assert.deepEqual(
      Object.keys(record).sort(),
      [
        "elapsedMs",
        "event",
        "iso",
        "phase",
        "remainingMs",
        ...(record === records[0] ? [] : ["previousRecordWriteMs"]),
        ...(record.event === "error" ? ["actionElapsedMs", "errorName"] : []),
      ].sort()
    );
    if (record.event === "error") assert(record.actionElapsedMs >= 0);
  }
  assert(!fs.readFileSync(file, "utf8").includes(error.message));
  assert(!fs.readFileSync(file, "utf8").includes("stack"));
});

test("negative remaining budget is measured, not extended or enforced", async (t) => {
  const { journal, read } = fixture(t, -1000);
  assert.equal(
    journal.sync("postmortem", () => 7),
    7
  );
  assert.equal(await journal.async("cleanup", async () => 8), 8);
  assert(read().every((record) => record.remainingMs < 0));
});

test("existing journal is refused without changing its bytes", (t) => {
  const { directory, journal, file } = fixture(t);
  journal.mark("original");
  const original = fs.readFileSync(file);
  assert.throws(() => createFinishJournal(directory, Date.now() + 10000), {
    code: "EEXIST",
  });
  assert.deepEqual(fs.readFileSync(file), original);
});

test("record limit fails closed before another action and keeps valid JSONL", (t) => {
  const { journal, file, read } = fixture(t);
  for (let i = 0; i < 128; i++) journal.mark("bounded");
  const original = fs.readFileSync(file);
  let called = false;
  assert.throws(
    () =>
      journal.sync("overflow", () => {
        called = true;
      }),
    /record limit/
  );
  assert.equal(called, false);
  assert.deepEqual(fs.readFileSync(file), original);
  assert.equal(read().length, 128);
  assert(fs.statSync(file).size <= 64 * 1024);
});

test("invalid metadata fails before invoking the action", (t) => {
  const { journal, file, directory } = fixture(t);
  let called = false;
  assert.throws(
    () =>
      journal.sync("x".repeat(129), () => {
        called = true;
      }),
    /phase identifier/
  );
  assert.equal(called, false);
  assert.equal(fs.statSync(file).size, 0);
  assert.throws(
    () => createFinishJournal(directory, NaN),
    /finite finish deadline/
  );
});

test("action clocks exclude publication overhead on success and error", async (t) => {
  let clock = 0n,
    writes = 0;
  const advance = (ms) => {
      clock += BigInt(ms) * 1000000n;
    },
    write = fs.writeFileSync;
  t.mock.method(process.hrtime, "bigint", () => clock);
  t.mock.method(fs, "fsyncSync", () => {
    assert.fail("journal must not fsync");
  });
  t.mock.method(fs, "writeFileSync", (...args) => {
    advance(++writes * 100);
    return write(...args);
  });
  const { journal, read } = fixture(t),
    error = new Error("private");
  journal.sync("sync.ok", () => advance(7));
  await journal.async("async.ok", async () => {
    advance(11);
  });
  assert.throws(
    () =>
      journal.sync("sync.error", () => {
        advance(13);
        throw error;
      }),
    (caught) => caught === error
  );
  await assert.rejects(
    journal.async("async.error", async () => {
      advance(17);
      throw error;
    }),
    (caught) => caught === error
  );
  journal.mark("done");
  const records = read();
  assert.deepEqual(
    records
      .filter((r) => r.actionElapsedMs !== undefined)
      .map((r) => r.actionElapsedMs),
    [7, 11, 13, 17]
  );
  assert.equal(records[0].previousRecordWriteMs, undefined);
  assert.deepEqual(
    records.slice(1).map((r) => r.previousRecordWriteMs),
    [100, 200, 300, 400, 500, 600, 700, 800]
  );
  assert.equal(records[1].elapsedMs - records[0].elapsedMs, 107);
});

test(
  "published mark survives owned child SIGKILL (not a power-loss test)",
  { timeout: 10000 },
  async (t) => {
    const directory = fs.mkdtempSync(
      path.join(os.tmpdir(), "qni-journal-kill-owned-")
    );
    t.after(() => fs.rmSync(directory, { recursive: true, force: true }));
    const child = spawn(
      process.execPath,
      [
        "-e",
        `
    const { createFinishJournal } = require(process.argv[1]);
    const journal = createFinishJournal(process.argv[2], Date.now() + 10000);
    journal.mark("published");
    process.send("published");
    setInterval(() => {}, 1000);
  `,
        require.resolve("./qni_finish_journal"),
        directory,
      ],
      {
        stdio: ["ignore", "ignore", "pipe", "ipc"],
      }
    );
    t.after(() => {
      if (child.exitCode === null && child.signalCode === null)
        child.kill("SIGKILL");
    });
    const exited = once(child, "exit");
    assert.deepEqual(await once(child, "message"), ["published", undefined]);
    assert.equal(child.kill("SIGKILL"), true);
    assert.deepEqual(await exited, [null, "SIGKILL"]);
    const records = fs
      .readFileSync(path.join(directory, "finish-phases.jsonl"), "utf8")
      .trim()
      .split("\n")
      .map(JSON.parse);
    assert.equal(records.length, 1);
    assert.equal(records[0].phase, "published");
    assert.equal(records[0].event, "mark");
  }
);
