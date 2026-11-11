const test = require("node:test"),
  assert = require("node:assert/strict"),
  fs = require("node:fs"),
  os = require("node:os"),
  path = require("node:path"),
  crypto = require("node:crypto"),
  { spawnSync } = require("node:child_process");
const caller = require("./qni_paired_cell"),
  extension = require("./qni_paired_extension"),
  { createController, classifyTool } = extension,
  { PilotSafetyError } = require("./qni_pilot_tool");
const {
  prepare,
  makeSchedule,
  buildPrompts,
} = require("./prepare_qni_paired_pilot");
const compiled = path.resolve(__dirname, "../tmp/typescript-tests/src");
function fixture(t) {
  const planDir = tmp(t) + "/plan";
  const { plan } = prepare(planDir, { environment: false, compiled });
  const effective = fs.readFileSync(planDir + "/system.txt", "utf8");
  plan.effectivePiSystemSha256 = crypto
    .createHash("sha256")
    .update(effective)
    .digest("hex");
  for (const cell of plan.cells)
    cell.effectivePiSystemSha256 = plan.effectivePiSystemSha256;
  plan.environmentPins = {
    approvedForLive: false,
    bridgeSource: planDir + "/mock-bridge/index.ts",
  };
  plan.compiled = compiled;
  return { plan, planDir, effective };
}
const url = "http://127.0.0.1:32199";
function tmp(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "qni-paired-test-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  return dir;
}
function model(cell) {
  return {
    provider: cell.provider,
    id: cell.model,
    api:
      cell.provider === "claude-bridge"
        ? "claude-bridge"
        : "openai-codex-responses",
    baseUrl: cell.provider === "claude-bridge" ? "claude-bridge" : url,
  };
}
function harness(
  t,
  {
    id = "00",
    responses = [{}],
    execute,
    ledgerBytes,
    setupMs,
    wallMs,
    reloadDelay = 0,
  } = {}
) {
  const { plan, planDir, effective } = fixture(t);
  const dir = tmp(t),
    cell = plan.cells.find((c) => c.id === id),
    selected = model(cell);
  const runtime = {
    getModel: () => selected,
    registerProvider(name, config) {
      assert.equal(name, "claude-bridge");
      assert.equal(config.api, "claude-bridge");
      runtime.registered = true;
    },
  };
  let tool,
    options,
    abort = false,
    requests = 0;
  const subscribers = [],
    agentSubscribers = [];
  class Loader {
    constructor(o) {
      options = o;
      this.runtime = { pendingProviderRegistrations: [] };
    }
    async reload() {
      if (reloadDelay) await new Promise((r) => setTimeout(r, reloadDelay));
      options.extensionFactories[0]({
        registerTool(t) {
          tool = t;
        },
      });
      if (cell.provider === "claude-bridge")
        this.runtime.pendingProviderRegistrations.push({
          name: "claude-bridge",
          config: {
            api: "claude-bridge",
            baseUrl: "claude-bridge",
            streamSimple() {},
          },
        });
    }
    getExtensions() {
      return {
        errors: [],
        extensions: Array(cell.provider === "claude-bridge" ? 2 : 1).fill({}),
        runtime: this.runtime,
      };
    }
    getSkills() {
      return { skills: [] };
    }
    getPrompts() {
      return { prompts: [] };
    }
    getAgentsFiles() {
      return { agentsFiles: [] };
    }
  }
  const sdk = {
    DefaultResourceLoader: Loader,
    SettingsManager: {
      inMemory(settings) {
        assert.equal(settings.retry.enabled, false);
        assert.equal(settings.retry.provider.maxRetries, 0);
        assert.equal(settings.cacheWarming, "off");
        assert.equal(settings.compaction.enabled, false);
        return {};
      },
    },
    SessionManager: { inMemory: () => ({}) },
    async createAgentSession(o) {
      if (cell.provider === "claude-bridge")
        assert(runtime.registered, "registered before model selection");
      assert.deepEqual(o.tools, cell.declaredTools);
      const session = {
        model: selected,
        thinkingLevel: "high",
        systemPrompt: effective,
        agent: {
          subscribe(fn) {
            agentSubscribers.push(fn);
          },
          async prepareRequest(request) {
            return request;
          },
        },
        getActiveToolNames: () => cell.declaredTools,
        subscribe(fn) {
          subscribers.push(fn);
        },
        async bindExtensions() {},
        abort() {
          abort = true;
        },
        dispose() {},
        async prompt(user) {
          assert.equal(
            options.systemPrompt,
            fs.readFileSync(planDir + "/system.txt", "utf8")
          );
          assert.equal(
            user,
            fs.readFileSync(
              planDir +
                "/" +
                plan.tasks.find((t) => t.taskId === cell.taskId).userFile,
              "utf8"
            )
          );
          for (const response of responses) {
            if (abort) break;
            await session.agent.prepareRequest({ model: selected });
            requests++;
            if (response.throw) throw new Error(response.throw);
            if (response.wait) {
              await new Promise((r) => setTimeout(r, response.wait));
              if (abort) break;
            }
            const message = {
              role: "assistant",
              provider: cell.provider,
              model: cell.model,
              content: response.content ?? [{ type: "text", text: "{}" }],
              stopReason: response.stopReason ?? "stop",
              usage: response.usage,
            };
            const event = {
              type: response.partial ? "message_update" : "message_end",
              message,
            };
            for (const fn of subscribers) fn(event);
            for (const fn of agentSubscribers) fn(event);
            if (response.partial || abort) continue;
            for (const call of message.content.filter(
              (c) => c.type === "toolCall"
            )) {
              if (!Array.isArray(call.arguments?.args)) continue; // SDK schema rejection: still counted upstream
              const result = await tool.execute(
                call.id,
                call.arguments,
                new AbortController().signal
              );
              if (response.inspect) response.inspect(result);
              if (result.terminate) break;
            }
          }
        },
      };
      return { session };
    },
  };
  const args = {
    id,
    validationOnly: true,
    modelRuntime: runtime,
    sdk,
    fixturePlan: plan,
    planDir,
    grade: fakeGrade("failed", 1),
    expectedBaseUrl: url,
    output: dir + "/cells",
    workspace: dir + "/work",
    ...(execute ? { toolExecute: execute } : {}),
    ...(ledgerBytes ? { ledgerBytes } : {}),
    ...(setupMs ? { setupMs } : {}),
    ...(wallMs ? { wallMs } : {}),
  };
  return {
    args,
    get requests() {
      return requests;
    },
    get loaderOptions() {
      return options;
    },
  };
}
const call = (id, args = ["view"]) => ({
  type: "toolCall",
  id,
  name: "qni",
  arguments: { args },
});
const ended = () => ({ status: 1, stdout: "", stderr: "" });
const fakeGrade = (status, code) => async (task) => ({
  code,
  stdout: JSON.stringify({ taskId: task.taskId, status, exitCode: code }),
});

test("provider auth/quota classification does not persist native error text", () => {
  assert.equal(caller.runtimeFailureKind({ statusCode: 401 }), "auth_error");
  assert.equal(
    caller.runtimeFailureKind({
      errorMessage: "authentication_error: private-value",
    }),
    "auth_error"
  );
  assert.equal(caller.runtimeFailureKind({ statusCode: 429 }), "quota_error");
  assert.equal(
    caller.runtimeFailureKind({ errorMessage: "synthetic 503" }),
    "transport_error"
  );
});
test("live refuses source/namespace/injected runtime before auth", async () => {
  assert.throws(() => caller.validateExecution({ checkedSourceSha: "wrong" }));
  assert.throws(() =>
    caller.validateExecution({ checkedSourceSha: caller.sourceSha(), pid: 22 })
  );
  assert.throws(() =>
    caller.validateExecution({
      checkedSourceSha: caller.sourceSha(),
      pid: 1,
      output: caller.OUTPUT,
      workspace: caller.WORKSPACE,
      modelRuntime: {},
    })
  );
  await assert.rejects(caller.runCell({ id: "00", checkedSourceSha: "wrong" }));
});
test("live refuses managed settings rather than hiding host policy", () => {
  const original = fs.existsSync;
  fs.existsSync = (p) => p === "/etc/claude-code" || original(p);
  try {
    assert.throws(
      () =>
        caller.validateExecution({
          checkedSourceSha: caller.sourceSha(),
          pid: 1,
          output: caller.OUTPUT,
          workspace: caller.WORKSPACE,
        }),
      /managed Claude/
    );
  } finally {
    fs.existsSync = original;
  }
});
test("validation rejects real endpoints", async () => {
  await assert.rejects(
    caller.runCell({
      id: "00",
      validationOnly: true,
      modelRuntime: {},
      expectedBaseUrl: "https://chatgpt.com/backend-api",
    })
  );
});
test("public fixture and dynamic model/gate/caps assertions", (t) => {
  const { plan } = fixture(t);
  assert.deepEqual(
    plan.cells.map(({ id, pairId, provider, model, taskId, effort, arm }) => ({
      id,
      pairId,
      provider,
      model,
      taskId,
      effort,
      arm,
    })),
    makeSchedule()
  );
  assert.equal(plan.tasks.length, 3);
  assert.deepEqual(
    plan.tasks.map((t) => t.userSha256),
    buildPrompts(compiled).map((t) => t.userSha256)
  );
  assert.equal(plan.cells.length, 24);
  assert.equal(plan.caps.cellOsMs, 300000);
  assert.equal(plan.caps.qniCalls, 12);
  assert.equal(plan.caps.visibleTurns, 6);
  assert.equal(plan.caps.gradeMs, 10000);
  assert.equal(plan.environmentPins.approvedForLive, false);
  for (const cell of plan.cells)
    caller.checkModel(model(cell), cell, true, url);
  assert.throws(() =>
    caller.checkModel(
      { ...model(plan.cells[0]), id: "other" },
      plan.cells[0],
      true,
      url
    )
  );
});
test("ordinary exact validation/domain errors; arbitrary stderr stays internal", () => {
  assert.equal(
    classifyTool(null, new PilotSafetyError("missing option value")),
    "ordinary_tool_error"
  );
  assert.equal(
    classifyTool(
      {
        code: 1,
        stdout: "",
        stderr: "acos domain error: argument must be in [-1,1]\n",
      },
      null,
      ["add", "Ry", "--angle", "acos(2)", "--qubit", "0", "--step", "0"]
    ),
    "ordinary_tool_error"
  );
  assert.equal(
    classifyTool(
      {
        code: 1,
        stdout: "",
        stderr: "oops acos domain error: argument must be in [-1,1]\n",
      },
      null,
      ["--angle", "acos(2)"]
    ),
    "tool_internal_error"
  );
  assert.equal(
    classifyTool({ code: 1, stdout: "", stderr: "unknown\n" }),
    "tool_internal_error"
  );
  assert.equal(
    classifyTool(null, new PilotSafetyError("qni command denied")),
    "tool_security_violation"
  );
  assert.equal(classifyTool({ code: 0, truncated: true }), "tool_output_cap");
  assert.equal(
    classifyTool(
      null,
      Object.assign(new Error(), { result: { reason: "timeout" } })
    ),
    "tool_timeout"
  );
});
test("no-tools fresh session records unknown usage and exact prompt/resources", async (t) => {
  const h = harness(t);
  const r = await caller.runCell(h.args);
  assert.equal(r.failure, null);
  assert.equal(r.observedReportedTotals, null);
  assert(r.usageIncomplete);
  assert.equal(h.requests, 1);
  for (const flag of [
    "noExtensions",
    "noSkills",
    "noPromptTemplates",
    "noThemes",
    "noContextFiles",
  ])
    assert.equal(h.loaderOptions[flag], true);
  assert.deepEqual(h.loaderOptions.additionalExtensionPaths, []);
});
test("first wrong answer still makes counterpart eligible", async (t) => {
  const h = harness(t);
  await caller.runCell(h.args);
  const result = await caller.finishCell("00", {
    ...h.args,
    consumersEnded: ended,
    grade: fakeGrade("failed", 1),
  });
  assert.equal(result.kind, "incorrect");
  assert.equal(result.continuation, "continue-unstarted");
  assert.doesNotThrow(() => caller.assertEligible("01", h.args.output));
});
test("native disallowed exit2 is an ordinary observation, not a grader failure", async (t) => {
  const h = harness(t);
  await caller.runCell(h.args);
  const r = await caller.finishCell("00", {
    ...h.args,
    grade: fakeGrade("disallowed", 2),
    consumersEnded: ended,
  });
  assert.equal(r.kind, "invalid_submission");
  assert.equal(r.continuation, "continue-unstarted");
});
test("dependency symlink targets must be covered by frozen trees", (t) => {
  const root = tmp(t),
    a = path.join(root, "a"),
    b = path.join(root, "b");
  fs.mkdirSync(a);
  fs.mkdirSync(b);
  fs.writeFileSync(b + "/code", "x");
  fs.symlinkSync(b + "/code", a + "/link");
  assert.throws(() => caller.assertTreeLinkClosure({ [a]: "hash" }));
  assert.doesNotThrow(() =>
    caller.assertTreeLinkClosure({ [a]: "hash", [b]: "hash" })
  );
});
test("normal absent-circuit and malformed gate/options are ordinary but unsafe paths are not", () => {
  assert.equal(
    classifyTool(
      { code: 1, stdout: "", stderr: "circuit.json does not exist\n" },
      null,
      ["run"]
    ),
    "ordinary_tool_error"
  );
  for (const message of ["gate denied", "option denied"])
    assert.equal(
      classifyTool(null, new PilotSafetyError(message), ["add", "TYPO"]),
      "ordinary_tool_error"
    );
});
test("disallowed exit1 is an ordinary invalid submission", async (t) => {
  const h = harness(t);
  await caller.runCell(h.args);
  const r = await caller.finishCell("00", {
    ...h.args,
    consumersEnded: ended,
    grade: fakeGrade("disallowed", 1),
  });
  assert.equal(r.kind, "invalid_submission");
  assert.equal(r.continuation, "continue-unstarted");
});
function seedPrior(h, id) {
  fs.mkdirSync(h.args.output, { recursive: true });
  for (let n = 0; n < Number(id); n++) {
    const dir = h.args.output + "/" + String(n).padStart(2, "0");
    fs.mkdirSync(dir);
    fs.writeFileSync(
      dir + "/finish.json",
      JSON.stringify({
        kind: "incorrect",
        workspaceConsumersConfirmedEnded: true,
      })
    );
  }
}
test("owner cancellation is not relabeled as an internal tool failure", async () => {
  let tool;
  const records = [],
    stops = [],
    controller = createController({
      arm: "qni-assisted",
      save: (e) => records.push(e),
      stop: (k) => stops.push(k),
    });
  controller.beforeRequest();
  controller.observeAssistant({ content: [call("cancel", ["run"])] });
  extension(
    { registerTool: (t) => (tool = t) },
    {
      config: {
        arm: "qni-assisted",
        tool: { name: "qni" },
        runtime: {},
        workspace: "/synthetic",
      },
      controller,
      save: (e) => records.push(e),
      execute: async () => {
        throw Object.assign(new Error("cancelled"), {
          result: { reason: "aborted" },
        });
      },
    }
  );
  const signal = new AbortController();
  signal.abort();
  const r = await tool.execute("cancel", { args: ["run"] }, signal.signal);
  assert.equal(r.terminate, true);
  assert.equal(controller.terminal, null);
  assert.deepEqual(stops, []);
  assert(records.some((e) => e.type === "tool_interrupted"));
});
test("ordinary correction callback continues within original cell", async (t) => {
  let spawned = 0,
    inspected = false;
  const h = harness(t, {
    id: "01",
    responses: [
      {
        content: [call("one", ["add", "X", "--qubit"])],
        inspect(r) {
          assert(r.isError);
          assert.equal(r.terminate, false);
          inspected = true;
        },
      },
      { content: [call("two")] },
      {},
    ],
    execute: async () => {
      if (++spawned === 1) throw new PilotSafetyError("missing option value");
      return { code: 0, stdout: "state", stderr: "", displayText: "state" };
    },
  });
  seedPrior(h, "01");
  const r = await caller.runCell(h.args);
  assert.equal(r.failure, null);
  assert.equal(spawned, 2);
  assert(inspected);
  assert.equal(r.modelRequests, 3);
});
test("terminal tool failures pause next and cannot be graded into success", async (t) => {
  let graded = false;
  const h = harness(t, {
    id: "01",
    responses: [{ content: [call("one")] }, {}],
    execute: async () => ({
      code: 1,
      stdout: "",
      stderr: "unexpected internal error\n",
    }),
  });
  seedPrior(h, "01");
  const r = await caller.runCell(h.args);
  assert.equal(r.failure, "tool_internal_error");
  assert.equal(h.requests, 1);
  const finished = await caller.finishCell("01", {
    ...h.args,
    consumersEnded: ended,
    grade: () => {
      graded = true;
    },
  });
  assert.equal(finished.kind, "tool_internal_error");
  assert.equal(graded, false);
  assert.throws(() => caller.assertEligible("02", h.args.output));
});
test("malformed schema calls count before execution and thirteen never spawns", async (t) => {
  let spawned = 0;
  const h = harness(t, {
    id: "01",
    responses: [
      {
        content: Array.from({ length: 13 }, (_, i) => ({
          ...call(String(i)),
          arguments: { args: 123 },
        })),
      },
      {},
    ],
    execute: async () => {
      spawned++;
      return { code: 0 };
    },
  });
  seedPrior(h, "01");
  const r = await caller.runCell(h.args);
  assert.equal(r.toolAttempts, 13);
  assert.equal(r.failure, "tool_budget");
  assert.equal(spawned, 0);
});
test("twelve results still permit a final answer", async (t) => {
  let spawned = 0;
  const h = harness(t, {
    id: "01",
    responses: [
      { content: Array.from({ length: 12 }, (_, i) => call(String(i))) },
      {},
    ],
    execute: async () => {
      spawned++;
      return { code: 0, displayText: "ok" };
    },
  });
  seedPrior(h, "01");
  const r = await caller.runCell(h.args);
  assert.equal(r.failure, null);
  assert.equal(spawned, 12);
  assert.equal(h.requests, 2);
});
test("seventh actual request is precluded", async (t) => {
  const h = harness(t, { responses: Array(7).fill({}) });
  const r = await caller.runCell(h.args);
  assert.equal(h.requests, 6);
  assert.equal(r.modelRequests, 6);
  assert.equal(r.failure, "turn_limit");
});
test("Bridge pending registration occurs before choosing model", async (t) => {
  const id = makeSchedule().find((c) => c.provider === "claude-bridge").id;
  const h = harness(t, { id });
  seedPrior(h, id);
  assert.equal((await caller.runCell(h.args)).failure, null);
});
test("ledger byte limit is durable and pauses", async (t) => {
  const h = harness(t, { ledgerBytes: 10 });
  const r = await caller.runCell(h.args);
  assert.equal(r.failure, "ledger_error");
  assert(fs.existsSync(h.args.output + "/00/ledger-stop.json"));
  assert.throws(() => caller.assertEligible("01", h.args.output));
});
test("partial usage accounting never duplicates finalized snapshots", () => {
  const usage = { input: 2, output: 3, cacheRead: 0, cacheWrite: 0 };
  const message = { role: "assistant", usage };
  const r = caller.accounting([
    { type: "message_update", turn: 1, message },
    { type: "message_update", turn: 1, message },
    { type: "message_end", turn: 1, message },
    { type: "message_update", turn: 2, message },
  ]);
  assert.equal(r.observedReportedTotals.input, 4);
  assert.equal(r.partialTurns.length, 1);
  assert(r.usageIncomplete);
  assert.equal(
    caller.accounting([
      { type: "message_end", turn: 1, message: { role: "assistant" } },
    ]).observedReportedTotals,
    null
  );
});
test("error/aborted final keeps observed partial usage unknown-complete and deduplicated", () => {
  for (const stopReason of ["error", "aborted"]) {
    const partial = {
        role: "assistant",
        usage: { input: 10, output: 5, cacheRead: 0, cacheWrite: 0 },
      },
      final = { role: "assistant", usage: null, stopReason };
    const r = caller.accounting([
      {
        type: "message_update",
        turn: 1,
        requestAdmitted: true,
        message: partial,
      },
      { type: "message_end", turn: 1, requestAdmitted: true, message: final },
      { type: "message_end", turn: 1, requestAdmitted: true, message: final },
    ]);
    assert.equal(r.observedReportedTotals.input, 10);
    assert.equal(r.observedReportedTotals.output, 5);
    assert.equal(r.visibleTurns.length, 1);
    assert.equal(r.visibleTurns[0].usage, null);
    assert.equal(r.observedUsageByTurn[0].source, "message_update");
    assert.equal(r.usageIncomplete, true);
    assert.deepEqual(r.failureEvents, []);
  }
});
test("rejected synthetic failure cannot overwrite or add an admitted request", () => {
  const actual = {
      role: "assistant",
      usage: { input: 10, output: 5, cacheRead: 0, cacheWrite: 0 },
      stopReason: "toolUse",
    },
    synthetic = { role: "assistant", usage: null, stopReason: "aborted" },
    r = caller.accounting([
      { type: "message_end", turn: 6, requestAdmitted: true, message: actual },
      { type: "message_end", turn: 6, requestAdmitted: true, message: actual },
      {
        type: "message_end",
        turn: 6,
        requestAdmitted: false,
        message: synthetic,
      },
    ]);
  assert.equal(r.visibleTurns.length, 1);
  assert.equal(r.visibleTurns[0].usage.input, 10);
  assert.equal(r.observedReportedTotals.input, 10);
  assert.equal(r.failureEvents.length, 1);
  assert.equal(r.failureEvents[0].message.usage, null);
});
test("known stream-start usage survives an unknown aborted final", () => {
  const r = caller.accounting([
    {
      type: "message_start",
      turn: 1,
      requestAdmitted: true,
      message: {
        role: "assistant",
        usage: { input: 10, output: 0, cacheRead: 0, cacheWrite: 0 },
      },
    },
    {
      type: "message_end",
      turn: 1,
      requestAdmitted: true,
      message: { role: "assistant", usage: null, stopReason: "aborted" },
    },
  ]);
  assert.equal(r.observedReportedTotals.input, 10);
  assert.equal(r.observedUsageByTurn[0].source, "message_start");
  assert.equal(r.visibleTurns[0].usage, null);
  assert(r.usageIncomplete);
});
test("setup timeout stops before request", async (t) => {
  const h = harness(t, { setupMs: 1, reloadDelay: 15 });
  const r = await caller.runCell(h.args);
  assert.equal(h.requests, 0);
  assert.equal(r.failure, "wall_timeout");
});
test("synchronous startup publication exceeding setup deadline remains a resource stop", async (t) => {
  const h = harness(t),
    link = fs.linkSync,
    now = Date.now;
  t.mock.method(fs, "linkSync", function (source, destination) {
    const result = link.call(fs, source, destination);
    if (destination.endsWith("/startup.json"))
      t.mock.method(Date, "now", () => now() + 31000);
    return result;
  });
  const result = await caller.runCell(h.args);
  assert.equal(h.requests, 0);
  assert.equal(result.failure, "wall_timeout");
});
test("wall timer interrupts partial attempt", async (t) => {
  const h = harness(t, { wallMs: 10, responses: [{ wait: 25 }] });
  const r = await caller.runCell(h.args);
  assert.equal(r.failure, "wall_timeout");
  assert(r.usageIncomplete);
});
test("killed attempt recovers partial ledger without auth, defaults transport error", async (t) => {
  const h = harness(t, {
    responses: [
      {
        partial: true,
        usage: { input: 4, output: 1, cacheRead: 0, cacheWrite: 0 },
      },
    ],
  });
  await caller.runCell(h.args);
  fs.unlinkSync(h.args.output + "/00/result.json");
  const r = await caller.finishCell("00", { ...h.args, consumersEnded: ended });
  assert.equal(r.kind, "transport_error");
  assert.equal(r.partialTurns.length, 1);
  assert.equal(r.observedReportedTotals.input, 4);
});
test("cleanup failure is durable pause and never archives wrong identity", async (t) => {
  const h = harness(t);
  await caller.runCell(h.args);
  const r = await caller.finishCell("00", {
    ...h.args,
    consumersEnded: () => ({ status: 0, stdout: "123", stderr: "" }),
  });
  assert.equal(r.kind, "cleanup_error");
  assert.equal(r.workspaceConsumersConfirmedEnded, false);
  assert(fs.existsSync(h.args.workspace));
  assert(fs.existsSync(h.args.output + "/pause.json"));
});
test("slots cannot be reclaimed", async (t) => {
  const h = harness(t);
  await caller.runCell(h.args);
  await assert.rejects(caller.runCell(h.args));
});
test("confirmed external lifetime alone permits recovered wall timeout", async (t) => {
  const h = harness(t);
  await caller.runCell(h.args);
  const artifacts = h.args.output + "/00";
  fs.unlinkSync(artifacts + "/result.json");
  const crypto = require("node:crypto");
  fs.writeFileSync(
    artifacts + "/external-lifetime.json",
    JSON.stringify({
      id: "00",
      claimSha256: crypto
        .createHash("sha256")
        .update(fs.readFileSync(artifacts + "/claim.json"))
        .digest("hex"),
      confirmedWallTimeout: true,
      ownedPidNamespaceEnded: true,
      limitMs: 300000,
    })
  );
  const r = await caller.finishCell("00", { ...h.args, consumersEnded: ended });
  assert.equal(r.kind, "wall_timeout");
  assert.equal(r.continuation, "continue-unstarted");
});
test("grader protocol error pauses instead of ordinary wrong answer", async (t) => {
  const h = harness(t);
  await caller.runCell(h.args);
  const r = await caller.finishCell("00", {
    ...h.args,
    consumersEnded: ended,
    grade: fakeGrade("failed", 0),
  });
  assert.equal(r.kind, "grader_error");
  assert.throws(() => caller.assertEligible("01", h.args.output));
});
test("resource pause is released only by verified cleanup", async (t) => {
  const h = harness(t, { responses: Array(7).fill({}) });
  await caller.runCell(h.args);
  assert.throws(() => caller.assertEligible("01", h.args.output));
  const r = await caller.finishCell("00", { ...h.args, consumersEnded: ended });
  assert.equal(r.kind, "turn_limit");
  assert.doesNotThrow(() => caller.assertEligible("01", h.args.output));
});
test("native error text is never persisted", async (t) => {
  const h = harness(t, {
    responses: [{ throw: "SECRET_NATIVE_CREDENTIAL_ERROR" }],
  });
  const r = await caller.runCell(h.args);
  assert.equal(r.failure, "transport_error");
  for (const file of fs.readdirSync(h.args.output + "/00")) {
    assert(
      !fs
        .readFileSync(h.args.output + "/00/" + file, "utf8")
        .includes("SECRET_NATIVE_CREDENTIAL_ERROR")
    );
  }
});
test("pinned parser and validator probes use trusted ordinary errors without spawning", () => {
  const { validateArguments } = require("./qni_pilot_tool");
  let missing, security, domain;
  try {
    validateArguments(["add", "X", "--qubit"]);
  } catch (e) {
    missing = e;
  }
  try {
    validateArguments(["benchmark", "run"]);
  } catch (e) {
    security = e;
  }
  assert.equal(classifyTool(null, missing), "ordinary_tool_error");
  assert.equal(classifyTool(null, security), "tool_security_violation");
  const { AngleExpression } = require(compiled + "/angle_expression");
  try {
    new AngleExpression("acos(2)").parse();
  } catch (e) {
    domain = e.message + "\n";
  }
  assert.equal(domain, "acos domain error: argument must be in [-1,1]\n");
  assert.equal(
    classifyTool({ code: 1, stdout: "", stderr: domain }, null, [
      "add",
      "Ry",
      "--angle",
      "acos(2)",
      "--qubit",
      "0",
      "--step",
      "0",
    ]),
    "ordinary_tool_error"
  );
});
test("explicit path/network attempts stop before sandbox spawning", async (t) => {
  let spawned = false;
  const h = harness(t, {
    id: "01",
    responses: [
      { content: [call("path", ["add", "Ry", "--angle", "/etc/passwd"])] },
    ],
    execute: async () => {
      spawned = true;
      return { code: 0 };
    },
  });
  seedPrior(h, "01");
  const r = await caller.runCell(h.args);
  assert.equal(r.failure, "tool_security_violation");
  assert.equal(spawned, false);
});
test("interrupted terminal tool fault retains its kind without grading", async (t) => {
  const h = harness(t, {
    id: "01",
    responses: [{ content: [call("one")] }],
    execute: async () => ({ code: 1, stdout: "", stderr: "internal\n" }),
  });
  seedPrior(h, "01");
  await caller.runCell(h.args);
  fs.unlinkSync(h.args.output + "/01/result.json");
  const r = await caller.finishCell("01", { ...h.args, consumersEnded: ended });
  assert.equal(r.kind, "tool_internal_error");
  assert.equal(r.continuation, "pause");
});

// Exercise import and both SDK construction paths with private reads denied.
// Do not recursively repeat all timer/resource tests in this portability check.
test("unit suite needs no private evidence, installed Pi, or dist", (t) => {
  if (process.env.QNI_PAIRED_PORTABILITY_CHILD === "1") return;
  const preload = tmp(t) + "/deny-private.cjs";
  fs.writeFileSync(
    preload,
    `
    const fs = require("node:fs"), path = require("node:path");
    const denied = ${JSON.stringify([
      "/home/yasuhito/.local/share/qni-evidence",
      "/home/yasuhito/.pi",
      "/home/yasuhito/.claude",
      "/tmp/qni-cli-baseline-evidence",
      path.resolve(__dirname, "../dist"),
    ])};
    for (const name of ["readFileSync", "openSync", "statSync", "lstatSync", "existsSync"]) {
      const original = fs[name];
      fs[name] = function(file, ...args) {
        if (typeof file === "string" && denied.some(p => path.resolve(file).startsWith(p)))
          throw new Error("private fixture access denied: " + file);
        return original.call(this, file, ...args);
      };
    }
  `
  );
  const env = { ...process.env, QNI_PAIRED_PORTABILITY_CHILD: "1" };
  delete env.NODE_TEST_CONTEXT;
  const child = spawnSync(
    process.execPath,
    [
      "--require",
      preload,
      "--test",
      "--test-name-pattern",
      "no-tools fresh session|Bridge pending registration",
      __filename,
    ],
    {
      env,
      encoding: "utf8",
      timeout: 30000,
    }
  );
  assert.equal(child.error, undefined);
  assert.equal(child.status, 0, child.stdout + child.stderr);
  assert.match(child.stdout, /fail 0/);
});
test("fixture injection is validation-only and requires fake SDK/grading", async (t) => {
  const { plan } = fixture(t);
  await assert.rejects(
    caller.runCell({ fixturePlan: plan }),
    /fixture plan requires injected SDK/
  );
  await assert.rejects(
    caller.runCell({ validationOnly: true, fixturePlan: plan }),
    /fixture plan requires injected SDK/
  );
  await assert.rejects(
    caller.finishCell("00", { fixturePlan: plan }),
    /validation injection forbidden live/
  );
  const dir = tmp(t);
  await assert.rejects(
    caller.finishCell("00", {
      validationOnly: true,
      fixturePlan: plan,
      output: dir + "/cells",
      workspace: dir + "/work",
    }),
    /fixture plan requires injected grade/
  );
});
test("freeze dependencies retain fixed SDK and fixture Bridge metadata paths", (t) => {
  const { plan } = fixture(t);
  const files = caller.requiredFreezeFiles(plan),
    trees = caller.requiredFreezeTrees(plan);
  assert(files.includes(caller.SDK));
  assert(files.includes(plan.environmentPins.bridgeSource));
  for (const pin of plan.sourcePins) assert(files.includes(pin.file));
  assert(
    trees.includes(
      path.resolve(path.dirname(plan.environmentPins.bridgeSource), "..")
    )
  );
  assert(trees.includes(path.resolve(path.dirname(caller.SDK), "../../..")));
});
