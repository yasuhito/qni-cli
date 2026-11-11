const test = require("node:test"),
  assert = require("node:assert/strict"),
  fs = require("node:fs"),
  os = require("node:os"),
  path = require("node:path"),
  c = require("./qni_paired_cell");
const NAME = "native-verification-full-continuation-v1";
function temp(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "qni-suffix-guard-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  return dir;
}
function finish(dir, id) {
  fs.mkdirSync(path.join(dir, id));
  fs.writeFileSync(
    path.join(dir, id, "finish.json"),
    JSON.stringify({
      id,
      conditionName: NAME,
      planSha256: c.resolveProfile(NAME).planSha,
      kind: "correct",
      workspaceConsumersConfirmedEnded: true,
      syntheticPredecessorOnly: true,
    })
  );
}
test("fixed suffix starts at 0034 without pretending original 0033 finished", (t) => {
  const d = temp(t),
    p = c.resolveProfile(NAME);
  assert.equal(p.firstSlot, 34);
  assert.equal(p.plannedAnswers, 2612);
  assert.doesNotThrow(() => c.assertEligible("0034", d, NAME));
  assert(!fs.existsSync(d + "/0033"));
  for (const id of ["0033", "0000", "2646", "34"])
    assert.throws(() => c.assertEligible(id, d, NAME), /unknown slot/);
  finish(d, "0034");
  assert.doesNotThrow(() => c.assertEligible("0035", d, NAME));
  assert.throws(() => c.assertEligible("0034", d, NAME), /already claimed/);
  fs.writeFileSync(d + "/pause.json", "{}");
  assert.throws(() => c.assertEligible("0035", d, NAME), /paused/);
  assert.throws(
    () => c.assertEligible("0034", d, "native-verification-full-v1"),
    /paused/
  );
});
test("suffix 2645 requires every suffix predecessor, never a fabricated original finish", (t) => {
  const d = temp(t);
  for (let n = 34; n < 2645; n++) finish(d, String(n).padStart(4, "0"));
  assert.doesNotThrow(() => c.assertEligible("2645", d, NAME));
  assert(!fs.existsSync(d + "/0033"));
  fs.unlinkSync(d + "/0644/finish.json");
  assert.throws(() => c.assertEligible("2645", d, NAME));
});
test("validation cannot create claims or finish in the real suffix root", async (t) => {
  const d = temp(t),
    p = c.resolveProfile(NAME);
  await assert.rejects(
    c.runCell({
      id: "0034",
      profileName: NAME,
      validationOnly: true,
      output: p.output,
      workspace: d + "/workspace",
      modelRuntime: {},
      expectedBaseUrl: "http://127.0.0.1:1",
    }),
    /continuation output forbidden/
  );
  await assert.rejects(
    c.finishCell("0034", {
      profileName: NAME,
      validationOnly: true,
      output: d,
      workspace: p.workspace,
    }),
    /continuation workspace forbidden/
  );
});
test("suffix authority binds only 0034..2645 and the original prefix seal", () => {
  const p = c.resolveProfile(NAME),
    scope = {
      firstSlot: 34,
      lastSlot: 2645,
      originalExecutionSealSha256: p.originalExecutionSealSha256,
      prefix0033: "unadjudicated",
    },
    auth = {
      conditionName: NAME,
      plannedAnswers: 2612,
      seed: "s",
      taskTree: "c8ed36f52b2ad3d27cc9477696d64d1d333f0594",
      freezeSha256: "f",
      protocolSha256: "p",
      continuation: scope,
    },
    freeze = { head: "a".repeat(40) },
    protocol = {
      head: freeze.head,
      planSha256: p.planSha,
      freezeSha256: "f",
      conditionName: NAME,
      seed: "s",
      caps: { cellOsMs: 300000 },
      continuation: scope,
    },
    commands = {
      head: freeze.head,
      planSha256: p.planSha,
      freezeSha256: "f",
      protocolSha256: "p",
      continuation: scope,
      commands: Array.from({ length: 2612 }, (_, i) => ({
        id: String(i + 34).padStart(4, "0"),
      })),
    },
    plan = { seed: "s", caps: protocol.caps };
  assert.doesNotThrow(() =>
    c.checkFullAuthority(
      auth,
      freeze,
      protocol,
      commands,
      plan,
      freeze.head,
      NAME
    )
  );
  auth.continuation = { ...scope, firstSlot: 33 };
  assert.throws(
    () =>
      c.checkFullAuthority(
        auth,
        freeze,
        protocol,
        commands,
        plan,
        freeze.head,
        NAME
      ),
    /continuation/
  );
});
test("continuation finish records host load without touching the original workspace", async (t) => {
  const dir = temp(t),
    output = dir + "/cells",
    workspace = dir + "/workspace",
    artifacts = output + "/0034",
    p = c.resolveProfile(NAME);
  fs.mkdirSync(artifacts, { recursive: true });
  fs.mkdirSync(workspace);
  const s = fs.statSync(workspace);
  fs.writeFileSync(
    artifacts + "/claim.json",
    JSON.stringify({
      id: "0034",
      workspace,
      validationOnly: true,
      conditionName: NAME,
      planSha256: p.planSha,
      ownedIdentity: { dev: s.dev, ino: s.ino },
      cell: { arm: "no-tools" },
    })
  );
  fs.writeFileSync(
    artifacts + "/result.json",
    JSON.stringify({
      id: "0034",
      failure: "wall_timeout",
      usageIncomplete: true,
    })
  );
  const result = await c.finishCell("0034", {
    profileName: NAME,
    validationOnly: true,
    output,
    workspace,
    consumersEnded: () => ({ status: 1, stdout: "", stderr: "" }),
  });
  assert.equal(result.kind, "wall_timeout");
  assert.equal(result.hostLoadEnd.averages.length, 3);
  assert(result.hostLoadEnd.averages.every(Number.isFinite));
  assert(
    fs
      .readFileSync(artifacts + "/finish-phases.jsonl", "utf8")
      .includes("host-load.end")
  );
  assert(!fs.existsSync(output + "/0033"));
});
