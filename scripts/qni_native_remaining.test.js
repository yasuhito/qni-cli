const test = require("node:test"),
  assert = require("node:assert/strict"),
  fs = require("node:fs"),
  os = require("node:os"),
  path = require("node:path"),
  profile = require("./qni_native_remaining_profile"),
  previous = require("./qni_native_continuation_profile"),
  preparation = require("./prepare_qni_native_remaining"),
  caller = require("./qni_paired_cell");
const NAME = profile.name;
function temporary(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "qni-remaining-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  return root;
}
function original() {
  const settings = [
    ...["off", "low", "medium", "high", "xhigh", "max"].map((e) => ({
      model: "gpt-6-luna",
      effort: e,
      effectiveEffort: e === "off" ? "none" : e,
    })),
    ...["gpt-6.1-sol", "claude-sonnet-5-5", "claude-opus-5-5"].flatMap(
      (model) =>
        ["low", "medium", "high", "xhigh", "max"].map((e) => ({
          model,
          effort: e,
          effectiveEffort: e,
        }))
    ),
  ];
  return {
    sourceHead: profile.inputSourceHead,
    seed: "same seed",
    taskTree: "c8ed36f52b2ad3d27cc9477696d64d1d333f0594",
    settings,
    tasks: Array.from({ length: 63 }, (_, i) => ({ taskId: "fixture" + i })),
    caps: {
      cellOsMs: 300000,
      initializationMs: 30000,
      finishMs: 30000,
      gradeMs: 10000,
      modelRequests: 64,
      toolAttempts: 128,
    },
    environmentPins: { sdkVersion: "0.3.308", piVersion: "1.5.0" },
    policy: { fresh: true },
    cells: Array.from({ length: 2646 }, (_, i) => ({
      id: String(i).padStart(4, "0"),
      taskId: "fixture" + (i % 63),
      userFile: "fixture.txt",
      userSha256: "fixture-user",
      model: settings[i % 21].model,
      effort: settings[i % 21].effort,
      effectiveEffort: settings[i % 21].effectiveEffort,
      conditionName: "old",
      workspace: "/old",
      recordId: "old/" + i,
      effectivePiSystemSha256: "old",
    })),
  };
}
function finish(root, id) {
  fs.mkdirSync(root + "/" + id);
  fs.writeFileSync(
    root + "/" + id + "/finish.json",
    JSON.stringify({
      id,
      conditionName: NAME,
      planSha256: profile.planSha,
      kind: "correct",
      workspaceConsumersConfirmedEnded: true,
    })
  );
}
test("new remaining mock caller keeps corrected ordinary errors as counted attempts", async () => {
  const extension = require("./qni_paired_extension"),
    events = [],
    stops = [];
  const controller = extension.createController({
    arm: "qni-assisted",
    nativeAssistance: profile.nativeAssistance,
    save: (e) => events.push(e),
    stop: (k) => stops.push(k),
  });
  let tool;
  extension(
    { registerTool: (t) => (tool = t) },
    {
      config: {
        nativeAssistance: profile.nativeAssistance,
        arm: "qni-assisted",
        tool: {},
        runtime: {},
        workspace: "/nonexistent-remaining-mock-only",
        deadlineMs: Date.now() + 30000,
      },
      controller,
      save: (e) => events.push(e),
    }
  );
  const args = Object.freeze([
    "add Ry --angle=2*asin(1/sqrt(6)) --qubit=0 --step=0",
  ]);
  controller.beforeRequest();
  controller.observeAssistant({
    content: [
      {
        type: "toolCall",
        id: "mock-0087-only",
        name: "qni",
        arguments: { args },
      },
    ],
  });
  const result = await tool.execute("mock-0087-only", { args });
  assert.equal(controller.calls, 1);
  assert.equal(controller.requests, 1);
  assert.equal(controller.terminal, null);
  assert.deepEqual(stops, []);
  assert(result.isError);
  assert(!result.terminate);
  assert(
    events.some(
      (e) => e.type === "tool_result" && e.kind === "ordinary_tool_error"
    )
  );
  assert.equal(
    caller.profileContinuation("ordinary_tool_error", true, NAME),
    "continue-current-cell"
  );
});
test("remaining CLI refuses unchecked source before any SDK or live claim", () => {
  const { spawnSync } = require("node:child_process");
  const result = spawnSync(
    process.execPath,
    [profile.entrypoint, "--run", "0087", "not-checked"],
    { encoding: "utf8", timeout: 15000 }
  );
  assert.equal(result.status, 1);
  assert.equal(result.stdout, "");
  assert.match(result.stderr, /sensitive error text omitted/);
});

test("fixed remaining plan preserves all settings, prompts and caps without pooling either prefix", () => {
  const source = original(),
    before = structuredClone(source),
    plan = preparation.buildPlan({ original: source }, "new effective");
  assert.deepEqual(source, before);
  assert.equal(plan.cells.length, 2559);
  assert.equal(plan.cells[0].id, "0087");
  assert.equal(plan.cells.at(-1).id, "2645");
  for (const key of [
    "settings",
    "tasks",
    "caps",
    "seed",
    "taskTree",
    "sourceHead",
  ])
    assert.deepEqual(plan[key], source[key]);
  assert.equal(plan.settings.length, 21);
  assert.equal(plan.settings[0].effectiveEffort, "none");
  for (const [i, cell] of plan.cells.entries()) {
    const old = source.cells[i + 87];
    for (const key of Object.keys(old))
      if (
        ![
          "conditionName",
          "workspace",
          "recordId",
          "effectivePiSystemSha256",
        ].includes(key)
      )
        assert.deepEqual(cell[key], old[key]);
    assert.equal(cell.conditionName, NAME);
    assert.equal(cell.workspace, profile.workspace);
  }
  assert.equal(plan.plannedAnswers, 2559);
  assert.equal(plan.preparationInstruction, 61);
  assert.equal(plan.runtimeApproval.instruction, 61);
  assert.equal(plan.runtimeApproval.privateRuntimeRestorationInstruction, 56);
  assert.equal(plan.environmentPins.preparationInstruction, 56);
  assert.match(plan.systemChangeDisclosure, /fresh remaining workspace/);
  assert.equal(plan.lineage.completedContinuationHead, profile.completedHead);
  assert.equal(
    plan.lineage.classificationFixHead,
    profile.classificationFixHead
  );
  assert.match(plan.lineage.prefix0086, /tool_security_violation/);
  assert.match(plan.lineage.prefix0033, /unadjudicated/);
  assert.equal(plan.liveAuthorized, false);
  assert.equal(plan.history.oldAnswersReused, false);
});
test("closed remaining profile retains private runtime and refuses unknown or earlier slots", (t) => {
  const root = temporary(t);
  assert.equal(caller.resolveProfile(NAME), profile);
  assert.equal(profile.firstSlot, 87);
  assert.equal(profile.slotCount, 2646);
  assert.equal(profile.plannedAnswers, 2559);
  assert.equal(profile.humanMessages.at(-1), 61);
  for (const key of [
    "moduleRoot",
    "moduleTreeSha256",
    "bridgePackage",
    "bridgeTreeSha256",
    "nodeBinary",
  ])
    assert.equal(profile[key], previous[key]);
  assert.throws(
    () => caller.resolveProfile(NAME + "-arbitrary"),
    /unknown fixed profile/
  );
  for (const id of ["0000", "0033", "0034", "0086", "2646", "87"])
    assert.throws(() => caller.assertEligible(id, root, NAME), /unknown slot/);
  assert.doesNotThrow(() => caller.assertEligible("0087", root, NAME));
  finish(root, "0087");
  assert.throws(
    () => caller.assertEligible("0087", root, NAME),
    /already claimed/
  );
  assert.doesNotThrow(() => caller.assertEligible("0088", root, NAME));
  fs.writeFileSync(root + "/pause.json", "{}");
  assert.throws(() => caller.assertEligible("0088", root, NAME), /paused/);
  assert(!fs.existsSync(root + "/0033"));
  assert(!fs.existsSync(root + "/0086"));
});
test("2645 requires every fresh remaining predecessor and a new pause refuses it", (t) => {
  const root = temporary(t);
  for (let i = 87; i < 2645; i++) finish(root, String(i).padStart(4, "0"));
  assert.doesNotThrow(() => caller.assertEligible("2645", root, NAME));
  finish(root, "2645");
  assert.throws(
    () => caller.assertEligible("2645", root, NAME),
    /already claimed/
  );
  fs.rmSync(root + "/2645", { recursive: true });
  fs.unlinkSync(root + "/0400/finish.json");
  assert.throws(() => caller.assertEligible("2645", root, NAME));
  fs.writeFileSync(
    root + "/0400/finish.json",
    JSON.stringify({
      id: "0400",
      conditionName: NAME,
      planSha256: profile.planSha,
      kind: "correct",
      workspaceConsumersConfirmedEnded: true,
    })
  );
  fs.writeFileSync(root + "/pause.json", "{}");
  assert.throws(() => caller.assertEligible("2645", root, NAME), /paused/);
});
test("validation cannot write to either actual continuation or remaining root", async (t) => {
  const root = temporary(t);
  for (const p of [previous, profile]) {
    await assert.rejects(
      caller.runCell({
        id: "0087",
        profileName: NAME,
        validationOnly: true,
        output: p.output,
        workspace: root + "/work",
        modelRuntime: {},
        expectedBaseUrl: "http://127.0.0.1:1",
      }),
      /continuation output forbidden/
    );
    await assert.rejects(
      caller.finishCell("0087", {
        profileName: NAME,
        validationOnly: true,
        output: root,
        workspace: p.workspace,
      }),
      /continuation workspace forbidden/
    );
  }
});
test("remaining authority binds both seals and fixed 0087..2645 order only", () => {
  const scope = { ...profile.continuationScope },
    head = "a".repeat(40),
    plan = { seed: "s", caps: { cellOsMs: 300000 } },
    auth = {
      conditionName: NAME,
      plannedAnswers: 2559,
      seed: "s",
      taskTree: "c8ed36f52b2ad3d27cc9477696d64d1d333f0594",
      freezeSha256: "f",
      protocolSha256: "p",
      continuation: scope,
    },
    freeze = { head },
    protocol = {
      head,
      planSha256: profile.planSha,
      freezeSha256: "f",
      conditionName: NAME,
      seed: "s",
      caps: plan.caps,
      continuation: scope,
    },
    commands = {
      head,
      planSha256: profile.planSha,
      freezeSha256: "f",
      protocolSha256: "p",
      continuation: scope,
      commands: Array.from({ length: 2559 }, (_, i) => ({
        id: String(i + 87).padStart(4, "0"),
      })),
    };
  const verify = () =>
    caller.checkFullAuthority(
      auth,
      freeze,
      protocol,
      commands,
      plan,
      head,
      NAME
    );
  assert.doesNotThrow(verify);
  auth.continuation = {
    ...scope,
    continuationExecutionSealSha256: "b".repeat(64),
  };
  assert.throws(verify, /continuation/);
  auth.continuation = scope;
  commands.commands.reverse();
  assert.throws(verify, /command order/);
  assert.equal(
    caller.profileContinuation("tool_security_violation", true, NAME),
    "pause"
  );
});
