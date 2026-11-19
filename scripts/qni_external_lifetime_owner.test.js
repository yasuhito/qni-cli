const test = require("node:test"),
  assert = require("node:assert/strict"),
  fs = require("node:fs"),
  os = require("node:os"),
  path = require("node:path");
const owner = require("./qni_external_lifetime_owner");
const unshare = [
  "/usr/bin/unshare",
  "--user",
  "--map-current-user",
  "--mount",
  "--pid",
  "--fork",
  "--mount-proc",
  "--kill-child=SIGKILL",
];
function fixture(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "qni-owner-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const cell = root + "/cells/447";
  fs.mkdirSync(cell, { recursive: true });
  fs.writeFileSync(cell + "/claim.json", '{"id":"447"}');
  return {
    root,
    cell,
    options: {
      validationOnly: true,
      output: root + "/cells",
      id: "447",
      limitMs: 400,
      command: [
        "/usr/bin/timeout",
        "--signal=KILL",
        "0.4s",
        ...unshare,
        process.execPath,
        "-e",
        "setInterval(()=>{},1000)",
      ],
    },
  };
}
test("owner writes measured SIGKILL evidence after real namespace init exit", async (t) => {
  const f = fixture(t),
    r = await owner.runOwned(f.options),
    e = JSON.parse(fs.readFileSync(f.cell + "/external-lifetime.json"));
  assert.equal(r.signal, "SIGKILL");
  assert(e.elapsedMs >= 400);
  assert.equal(e.limitMs, 300000);
  assert.equal(e.measuredLimitMs, 400);
  assert.equal(e.ownedPidNamespaceEnded, true);
  assert.equal(e.id, "447");
  assert.equal(e.claimSha256, owner.shaFile(f.cell + "/claim.json"));
  assert.equal(e.namespaceEvidence.initNSpid.at(-1), 1);
  assert.equal(e.namespaceEvidence.initTerminationConfirmed, true);
  assert.equal(
    fs.statSync(f.cell + "/external-lifetime.json").mode & 0o777,
    0o600
  );
  assert.match(e.provenanceNote, /measurement/);
  assert.deepEqual(fs.readdirSync(f.root), ["cells"]);
  assert.deepEqual(fs.readdirSync(f.cell).sort(), [
    "claim.json",
    "external-lifetime.json",
  ]);
});
for (const [label, code] of [
  ["normal", "0"],
  ["failure", "1"],
])
  test("owner no evidence on " + label + " exit", async (t) => {
    const f = fixture(t);
    f.options.command = [process.execPath, "-e", "process.exit(" + code + ")"];
    const r = await owner.runOwned(f.options);
    assert.equal(r.code, Number(code));
    assert(!fs.existsSync(f.cell + "/external-lifetime.json"));
  });
test("owner early external SIGKILL cannot prove deadline", async (t) => {
  const f = fixture(t);
  f.options.command = [
    ...unshare,
    process.execPath,
    "-e",
    "setInterval(()=>{},1000)",
  ];
  f.options.limitMs = 10000;
  f.options.onNamespaceObserved = (child) => child.kill("SIGKILL");
  const r = await owner.runOwned(f.options);
  assert.equal(r.signal, "SIGKILL");
  assert(!fs.existsSync(f.cell + "/external-lifetime.json"));
});
for (const condition of [
  "result",
  "missing claim",
  "existing evidence",
  "symlink",
])
  test("owner " + condition, async (t) => {
    const f = fixture(t);
    if (condition === "result") fs.writeFileSync(f.cell + "/result.json", "{}");
    if (condition === "missing claim") fs.unlinkSync(f.cell + "/claim.json");
    if (condition === "existing evidence")
      fs.writeFileSync(f.cell + "/external-lifetime.json", "ORIGINAL");
    if (condition === "symlink") {
      fs.renameSync(f.cell + "/claim.json", f.root + "/claim");
      fs.symlinkSync(f.root + "/claim", f.cell + "/claim.json");
    }
    if (["existing evidence", "symlink"].includes(condition))
      await assert.rejects(owner.runOwned(f.options));
    else {
      await owner.runOwned(f.options);
      assert(!fs.existsSync(f.cell + "/external-lifetime.json"));
    }
    if (condition === "existing evidence")
      assert.equal(
        fs.readFileSync(f.cell + "/external-lifetime.json", "utf8"),
        "ORIGINAL"
      );
  });
test("owner live namespace init prevents evidence even after SIGKILL deadline", async (t) => {
  const f = fixture(t);
  f.options.limitMs = 1;
  // Root is killed only after its namespace descendant was observed. Descendant
  // exits on its own; the test waits for that identity, never signals strangers.
  f.options.command = [
    process.execPath,
    "-e",
    `require('node:child_process').spawn('/usr/bin/unshare',${JSON.stringify(unshare.slice(1).concat([process.execPath, "-e", `setInterval(()=>{if(require('node:fs').existsSync(${JSON.stringify(f.root + "/release")}))process.exit(0)},10)`]))},{stdio:'ignore'});setInterval(()=>{},1000)`,
  ];
  let initPid;
  f.options.onNamespaceObserved = (child, e) => {
    initPid = e.initPid;
    child.kill("SIGKILL");
  };
  try {
    await owner.runOwned(f.options);
    assert(initPid);
    assert(!fs.existsSync(f.cell + "/external-lifetime.json"));
  } finally {
    fs.writeFileSync(f.root + "/release", "release");
  }
  const end = Date.now() + 10000;
  while (Date.now() < end) {
    try {
      const s = fs.readFileSync("/proc/" + initPid + "/stat", "utf8");
      if (s.slice(s.lastIndexOf(")") + 2).startsWith("Z")) break;
    } catch (e) {
      if (e.code === "ENOENT") break;
      throw e;
    }
    await new Promise((r) => setTimeout(r, 20));
  }
  assert(Date.now() < end, "owned descendant must end");
});
test("owner refuses production substitutions and evidence base validation", async () => {
  await assert.rejects(
    owner.runOwned({ id: "447", output: "/tmp", limitMs: 1, command: ["true"] })
  );
  await assert.rejects(
    owner.runOwned({
      validationOnly: true,
      id: "447",
      output: process.env.HOME + "/.local/share/qni-evidence/x",
      limitMs: 1,
      command: ["true"],
    })
  );
  assert.equal(owner.LIMIT_MS, 300000);
});
test("owner evidence drives real finish to wall_timeout and clears resource pause", async (t) => {
  const f = fixture(t),
    caller = require("./qni_paired_cell"),
    p = require("./qni_native_luna_remaining_v7_profile"),
    work = f.root + "/work";
  fs.mkdirSync(work);
  const s = fs.statSync(work);
  fs.writeFileSync(
    f.cell + "/claim.json",
    JSON.stringify({
      id: "447",
      cell: { taskId: "synthetic", arm: "no-tools" },
      validationOnly: true,
      workspace: work,
      conditionName: p.name,
      planSha256: p.planSha,
      sourceSha256: caller.sourceSha(),
      ownedIdentity: { dev: s.dev, ino: s.ino },
    })
  );
  await owner.runOwned(f.options);
  assert(fs.existsSync(f.cell + "/external-lifetime.json"));
  fs.writeFileSync(
    f.root + "/cells/pause.json",
    JSON.stringify({ id: "447", kind: "wall_timeout", pendingCleanup: true })
  );
  const result = await caller.finishCell("447", {
    profileName: p.name,
    validationOnly: true,
    output: f.root + "/cells",
    workspace: work,
    fixturePlan: {
      fixtureOnly: true,
      tasks: [{ taskId: "synthetic", availableGates: [] }],
    },
    consumersEnded: () => ({ status: 1, stdout: "", stderr: "" }),
    grade: async () => {
      throw Error("resource stop must not grade");
    },
  });
  assert.equal(result.kind, "wall_timeout");
  assert.equal(result.continuation, "continue-unstarted");
  assert.equal(result.workspaceConsumersConfirmedEnded, true);
  assert(!fs.existsSync(f.root + "/cells/pause.json"));
  assert(!fs.existsSync(f.cell + "/result.json"));
});
test("production inner argv retains fixed 300s timeout and exact namespace flags", () => {
  const p = require("./qni_native_luna_remaining_v7_profile");
  assert.deepEqual(owner.innerCommand("447", "source"), [
    "/usr/bin/timeout",
    "--signal=KILL",
    "300s",
    ...unshare,
    process.execPath,
    p.entrypoint,
    "--run",
    "447",
    "source",
  ]);
});
test("missing namespace identity never becomes positive evidence", async (t) => {
  const f = fixture(t);
  f.options.command = [
    "/usr/bin/timeout",
    "--signal=KILL",
    "0.4s",
    process.execPath,
    "-e",
    "setInterval(()=>{},1000)",
  ];
  const r = await owner.runOwned(f.options);
  assert.equal(r.signal, "SIGKILL");
  assert(!fs.existsSync(f.cell + "/external-lifetime.json"));
});
test("cell directory symlink is refused before spawn without outside writes", async (t) => {
  const f = fixture(t);
  fs.renameSync(f.cell, f.root + "/other");
  fs.symlinkSync(f.root + "/other", f.cell);
  await assert.rejects(owner.runOwned(f.options), /symlink/);
  assert.deepEqual(fs.readdirSync(f.root + "/other"), ["claim.json"]);
});
