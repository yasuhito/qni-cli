const test = require("node:test"),
  assert = require("node:assert/strict"),
  fs = require("node:fs"),
  os = require("node:os"),
  path = require("node:path"),
  prep = require("./prepare_qni_native_luna_remaining_v6"),
  profile = require("./qni_native_luna_remaining_v6_profile"),
  source = require("./qni_native_luna_remaining_profile"),
  caller = require("./qni_paired_cell"),
  { validateLunaPrefix } = require("./qni_luna_prefix"),
  { hash } = require("./prepare_qni_native_continuation");
function fixture() {
  return {
    schema: source.planSchema,
    conditionName: source.name,
    settings: ["unchanged"],
    tasks: ["unchanged"],
    caps: require("./prepare_qni_native_full_study").CAPS,
    seed: "unchanged",
    environmentPins: { frozen: true },
    runtimeApproval: { historical: true },
    cells: Array.from({ length: 737 }, (_, i) => ({
      id: String(i).padStart(3, "0"),
      originalId: String(i + 100).padStart(4, "0"),
      originalRecordId: "original/" + i,
      recordId: "v1/" + i,
      pairId: i === 0 ? "cross-version" : "pair-" + Math.floor((i - 1) / 2),
      arm: i % 2 ? "no-tools" : "qni-assisted",
      provider: "openai-codex",
      model: "gpt-6-luna",
      taskId: "fixture",
      effort: "medium",
      effectiveEffort: "medium",
    })),
  };
}
function temporary(t) {
  const r = fs.mkdtempSync(path.join(os.tmpdir(), "qni-luna-v6-"));
  t.after(() => fs.rmSync(r, { recursive: true, force: true }));
  return r;
}
test("v6 keeps 365 unchanged IDs, complete pairs and all original lineage without mutation", () => {
  const old = fixture(),
    before = structuredClone(old),
    plan = prep.projectPlan(old, "effective");
  assert.deepEqual(old, before);
  assert.equal(plan.plannedAnswers, 365);
  assert.equal(plan.cells.length, 365);
  assert.equal(plan.cells[0].id, "372");
  assert.equal(plan.cells.at(-1).id, "736");
  for (const k of ["settings", "tasks", "seed", "environmentPins"])
    assert.deepEqual(plan[k], old[k]);
  for (const [i, c] of plan.cells.entries())
    for (const k of Object.keys(old.cells[i + 372]))
      if (
        ![
          "recordId",
          "conditionName",
          "workspace",
          "effectivePiSystemSha256",
        ].includes(k)
      )
        assert.deepEqual(c[k], old.cells[i + 372][k]);
  assert.equal(plan.lineage.crossVersionPair.lastV5, "371");
  assert.deepEqual(plan.humanMessages, []);
  assert.equal(plan.runtimeApproval.approvalProvenance, null);
});
function finish(r, id) {
  fs.mkdirSync(r + "/" + id);
  fs.writeFileSync(
    r + "/" + id + "/finish.json",
    JSON.stringify({
      id,
      conditionName: profile.name,
      planSha256: profile.planSha,
      kind: "correct",
      workspaceConsumersConfirmedEnded: true,
    })
  );
}
test("v6 eligibility boundaries, predecessor finishes, identities and new pause are closed", (t) => {
  const r = temporary(t);
  assert.equal(caller.resolveProfile(profile.name), profile);
  for (const id of ["371", "1382", "737", "3720"])
    assert.throws(
      () => caller.assertEligible(id, r, profile.name),
      /unknown slot/
    );
  assert.doesNotThrow(() => caller.assertEligible("372", r, profile.name));
  assert.throws(() => caller.assertEligible("373", r, profile.name));
  finish(r, "372");
  assert.doesNotThrow(() => caller.assertEligible("373", r, profile.name));
  for (let i = 373; i < 736; i++) finish(r, String(i).padStart(3, "0"));
  assert.doesNotThrow(() => caller.assertEligible("736", r, profile.name));
  fs.writeFileSync(r + "/pause.json", "{}");
  assert.throws(() => caller.assertEligible("736", r, profile.name), /paused/);
});
test("validation refuses every older evidence destination without writing", async (t) => {
  const r = temporary(t);
  for (const p of [
    source,
    require("./qni_native_remaining_profile"),
    require("./qni_native_continuation_profile"),
    require("./qni_native_full_profile"),
    require("./qni_native_luna_remaining_v2_profile"),
    require("./qni_native_luna_remaining_v3_profile"),
    require("./qni_native_luna_remaining_v4_profile"),
    require("./qni_native_luna_remaining_v5_profile"),
    profile,
  ])
    for (const kind of ["output", "workspace"]) {
      const options = {
        profileName: profile.name,
        validationOnly: true,
        output: r + "/cells",
        workspace: r + "/work",
        [kind]: p[kind],
      };
      await assert.rejects(
        caller.runCell({ id: "372", ...options }),
        new RegExp(kind + " forbidden")
      );
      await assert.rejects(
        caller.finishCell("372", options),
        new RegExp(kind + " forbidden")
      );
      assert.deepEqual(fs.readdirSync(r), []);
    }
});
test("v6 retains v5 finish budget, with explicit original caps equality", () => {
  const old = fixture(),
    plan = prep.projectPlan(old, "effective");
  assert.equal(caller.finishBudgetMs(profile.name), 120000);
  assert.equal(profile.finishTimeout, "120s");
  assert.deepEqual(plan.caps, {
    ...old.caps,
    finishMs: 120000,
    aggregateAnswerAndFinishMs: 2646 * 420000,
  });
  for (const name of [
    undefined,
    "native-verification-full-v1",
    "native-verification-full-continuation-v1",
    "native-verification-full-remaining-v1",
    ...["", "_v2", "_v3", "_v4"].map(
      (s) => require("./qni_native_luna_remaining" + s + "_profile").name
    ),
  ])
    assert.equal(caller.finishBudgetMs(name), 30000);
  assert.equal(
    caller.finishBudgetMs("native-verification-luna-remaining-v5"),
    120000
  );
  old.caps = { ...old.caps, qniCalls: 129 };
  assert.throws(() => prep.projectPlan(old, "effective"));
});

test("v6 synthetic finish journal starts with 120000ms and grades after 30s", async (t) => {
  const root = temporary(t),
    output = root + "/cells",
    workspace = root + "/work",
    id = "372",
    artifacts = output + "/" + id;
  fs.mkdirSync(artifacts, { recursive: true });
  fs.mkdirSync(workspace);
  const s = fs.statSync(workspace),
    now = Date.now();
  t.mock.method(Date, "now", () => now);
  fs.writeFileSync(
    artifacts + "/claim.json",
    JSON.stringify({
      id,
      validationOnly: true,
      workspace,
      conditionName: profile.name,
      planSha256: profile.planSha,
      sourceSha256: caller.sourceSha(),
      ownedIdentity: { dev: s.dev, ino: s.ino },
      cell: { taskId: "synthetic", arm: "no-tools" },
    })
  );
  fs.writeFileSync(
    artifacts + "/result.json",
    JSON.stringify({
      id,
      failure: null,
      finalText: '{"operations":[{"gate":"H","targets":[0]}]}',
    })
  );
  let graded = false;
  await caller.finishCell(id, {
    profileName: profile.name,
    validationOnly: true,
    output,
    workspace,
    fixturePlan: {
      fixtureOnly: true,
      tasks: [{ taskId: "synthetic", availableGates: ["H(target)"] }],
    },
    consumersEnded: () => {
      t.mock.method(Date, "now", () => now + 60000);
      return { status: 1, stdout: "", stderr: "" };
    },
    grade: async () => {
      graded = true;
      return { status: 0, stdout: '{"kind":"correct"}', stderr: "" };
    },
  });
  assert.equal(graded, true);
  const begin = JSON.parse(
    fs.readFileSync(artifacts + "/finish-phases.jsonl", "utf8").split("\n")[0]
  );
  assert.equal(begin.phase, "finish.begin");
  assert.equal(begin.remainingMs, 120000);
});

test("v6 authority requires checked 120s finish argv and rejects cap drift", () => {
  const plan = prep.projectPlan(fixture(), "effective"),
    head = "h",
    scope = profile.continuationScope;
  const auth = {
    conditionName: profile.name,
    plannedAnswers: 365,
    seed: plan.seed,
    taskTree: "c8ed36f52b2ad3d27cc9477696d64d1d333f0594",
    freezeSha256: "freeze",
    protocolSha256: "protocol",
    continuation: scope,
  };
  const freeze = { head };
  const protocol = {
    head,
    planSha256: profile.planSha,
    freezeSha256: "freeze",
    conditionName: profile.name,
    seed: plan.seed,
    caps: plan.caps,
    externalFinish: { wallMs: 120000 },
    continuation: scope,
  };
  const commands = {
    head,
    planSha256: profile.planSha,
    freezeSha256: "freeze",
    protocolSha256: "protocol",
    continuation: scope,
    commands: plan.cells.map((c) => ({
      id: c.id,
      finish: [
        "/usr/bin/timeout",
        "--signal=KILL",
        "120s",
        process.execPath,
        profile.entrypoint,
        "--finish",
        c.id,
      ],
    })),
  };
  const check = () =>
    caller.checkFullAuthority(
      auth,
      freeze,
      protocol,
      commands,
      plan,
      head,
      profile.name
    );
  assert.doesNotThrow(check);
  commands.commands[0].finish[2] = "30s";
  assert.throws(check, /finish argv mismatch/);
  commands.commands[0].finish[2] = "120s";
  protocol.externalFinish.wallMs = 30000;
  assert.throws(check);
  protocol.externalFinish.wallMs = 120000;
  plan.caps = { ...plan.caps, gradeMs: 11000 };
  protocol.caps = plan.caps;
  assert.throws(check, /explicit caps override/);
});
function sealedV5() {
  const prefix = "full-native-luna-remaining-v5-private/",
    files = new Map();
  for (let i = 229; i <= 371; i++)
    files.set(
      prefix + `cells/${i}/finish.json`,
      Buffer.from(
        JSON.stringify({
          kind: i === 371 ? "tool_security_violation" : "correct",
        })
      )
    );
  files.set(
    prefix + "cells/371/result.json",
    Buffer.from(JSON.stringify({ failure: "tool_security_violation" }))
  );
  files.set(
    prefix + "cells/pause.json",
    Buffer.from(
      JSON.stringify({
        id: "371",
        kind: "tool_security_violation",
        pendingCleanup: true,
      })
    )
  );
  const seal = {
    schema: "qni-luna-v5-prefix-seal-v1",
    head: "a60daf39c42a9e2973f3e359d804df12f47dbc7d",
    attempted: 143,
    finished: 143,
    correct: 114,
    compliantCorrect: 111,
    lastAttempted: "371",
    unstarted: 365,
    pausePresent: true,
  };
  function reseal() {
    seal.entries = [...files].map(([path, b]) => ({
      path,
      bytes: b.length,
      sha256: hash(b),
    }));
    seal.files = files.size;
    data.sealBytes = Buffer.from(JSON.stringify(seal));
    data.fileNames = [...files.keys()];
    return hash(data.sealBytes);
  }
  const data = {
    read: (f) => files.get(f),
    exists: (f) => files.has(f),
    cellNames: [
      ...Array.from({ length: 143 }, (_, i) => String(i + 229)),
      "pause.json",
    ],
  };
  return { data, files, reseal, pin: reseal(), prefix };
}
test("v6 v5 seal refuses drift, namespace additions, pause removal and altered 371 even under a new seal", () => {
  const { validateV5Prefix } = require("./qni_luna_v5_prefix");
  let f = sealedV5();
  assert.equal(validateV5Prefix(f.data, f.pin), true);
  f.data.sealBytes = Buffer.from("{}");
  assert.throws(() => validateV5Prefix(f.data, f.pin), /seal drift/);
  for (const suffix of [
    "cells/pause.json",
    "cells/371/result.json",
    "cells/371/finish.json",
  ]) {
    f = sealedV5();
    f.files.set(f.prefix + suffix, Buffer.from("{}"));
    const pin = f.reseal();
    assert.throws(() => validateV5Prefix(f.data, pin));
  }
  f = sealedV5();
  f.files.delete(f.prefix + "cells/pause.json");
  assert.throws(() => validateV5Prefix(f.data, f.pin));
  f = sealedV5();
  f.files.set(f.prefix + "cells/372", Buffer.from("{}"));
  assert.throws(() => validateV5Prefix(f.data, f.reseal()), /overlap/);
});
