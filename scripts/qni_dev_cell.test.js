const test = require("node:test"),
  assert = require("node:assert/strict"),
  crypto = require("node:crypto"),
  fs = require("node:fs"),
  os = require("node:os"),
  path = require("node:path");
const cellDriver = require("./qni_dev_cell"),
  paired = require("./qni_paired_cell");
const planDir = cellDriver.V8_PLAN,
  present = fs.existsSync(planDir + "/plan.json");
const skip = present ? false : "formal v8 plan directory is absent";
const url = "http://127.0.0.1:32199",
  TASK = "single-qubit-gates/y-gate";
function tmp(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "qni-dev-cell-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  return dir;
}
const model = {
  provider: "openai-codex",
  id: "gpt-6-luna",
  api: "openai-codex-responses",
  baseUrl: url,
};
// Fake SDK: scripted assistant turns, optional tool calls through the real extension tool.
function fakeSdk({
  responses,
  responsesByPrompt,
  onTool,
  onPrompt,
  deliverTool,
  sessionModel = model,
}) {
  let tool, options, beforeAgentStart, providerStreamEvent;
  const subscribers = [],
    agentSubscribers = [];
  class Loader {
    constructor(o) {
      options = o;
      this.runtime = { pendingProviderRegistrations: [] };
    }
    async reload() {
      options.extensionFactories[0]({
        on(name, handler) {
          if (name === "provider_stream_event") providerStreamEvent = handler;
          else {
            assert.equal(name, "before_agent_start");
            beforeAgentStart = handler;
          }
        },
        registerTool(t) {
          tool = t;
        },
      });
    }
    getExtensions() {
      return { errors: [], extensions: [{}], runtime: this.runtime };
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
    SettingsManager: { inMemory: () => ({}) },
    SessionManager: { inMemory: () => ({}) },
    async createAgentSession(o) {
      const { buildSystemPrompt } = await import(
        path.join(path.dirname(paired.SDK), "core/system-prompt.js")
      );
      let abort = false,
        activeTools = o.tools,
        promptCount = 0;
      const session = {
        model: sessionModel,
        thinkingLevel: o.thinkingLevel,
        systemPrompt: buildSystemPrompt({
          customPrompt: options.systemPrompt,
          cwd: options.cwd,
          selectedTools: o.tools,
        }),
        agent: {
          subscribe: (fn) => agentSubscribers.push(fn),
          async prepareRequest(request) {
            return request;
          },
        },
        getActiveToolNames: () => activeTools,
        setActiveToolsByName(names) {
          activeTools = names;
        },
        getToolDefinition: (name) => (name === tool.name ? tool : undefined),
        subscribe: (fn) => subscribers.push(fn),
        async bindExtensions() {},
        abort() {
          abort = true;
        },
        dispose() {},
        async prompt(user) {
          const systemPromptOptions = {
            customPrompt: options.systemPrompt,
            cwd: options.cwd,
            selectedTools: activeTools,
          };
          const promptOverride = await beforeAgentStart?.({
            systemPromptOptions,
          });
          session.systemPrompt =
            promptOverride?.systemPrompt ??
            buildSystemPrompt(systemPromptOptions);
          onPrompt?.({
            user,
            system: session.systemPrompt,
            tools: activeTools,
            definition: tool,
          });
          const turns = responsesByPrompt?.[promptCount++] ?? responses;
          for (const response of turns) {
            if (abort) break;
            await session.agent.prepareRequest({ model: sessionModel });
            const message = {
              role: "assistant",
              provider: sessionModel.provider,
              model: sessionModel.id,
              content: response.content,
              stopReason: response.stopReason ?? "stop",
              usage: response.usage,
              errorMessage: response.errorMessage,
            };
            for (const content of response.updates ?? []) {
              if (abort) break;
              for (const fn of subscribers)
                fn({
                  type: "message_update",
                  message: { ...message, content },
                });
            }
            if (abort) break;
            if (response.providerFrame)
              await providerStreamEvent?.({ data: response.providerFrame });
            const event = { type: "message_end", message };
            for (const fn of subscribers) fn(event);
            for (const fn of agentSubscribers) fn(event);
            for (const call of message.content.filter(
              (c) => c.type === "toolCall"
            )) {
              const result = await tool.execute(
                call.id,
                call.arguments,
                new AbortController().signal
              );
              onTool?.(result);
              if (deliverTool) {
                for (const fn of subscribers)
                  fn({
                    type: "message_end",
                    message: {
                      role: "toolResult",
                      toolCallId: call.id,
                      toolName: "qni",
                      isError: result.isError ?? false,
                      content: result.content,
                    },
                  });
              }
            }
          }
        },
      };
      return { session };
    },
  };
  return sdk;
}
const text = (value) => [{ type: "text", text: value }];
const call = (id, args) => [
  { type: "toolCall", id, name: "qni", arguments: { args } },
];
const EMPTY_CIRCUIT = '{"operations":[]}';
const Y_CIRCUIT = '{"operations":[{"gate":"Y","targets":[0]}]}';
const gradeAs = (status, code) => async (task) => ({
  code,
  stdout: JSON.stringify({ taskId: task.taskId, status, exitCode: code }),
});
function fake(over = {}) {
  return {
    sdk: fakeSdk({ responses: [{ content: text("{}") }] }),
    modelRuntime: { getModel: () => model },
    expectedBaseUrl: url,
    grade: gradeAs("passed", 0),
    verifyRequired: async () => ({ compliant: true, status: "verified" }),
    execute: async () => ({
      code: 0,
      stdout: "ok\n",
      stderr: "",
      nativeClassification: undefined,
      localProcessEnded: true,
      ownedPidNamespaceEnded: true,
    }),
    ...over,
  };
}
const base = (dir, over = {}) => ({
  arm: "qni-assisted",
  effort: "low",
  taskId: TASK,
  rep: 0,
  variant: "baseline",
  outRoot: dir,
  planDir,
  ...over,
});

function recordLimitPlan(dir) {
  const planDir = path.join(dir, "plan");
  fs.mkdirSync(planDir);
  const sha = (bytes) =>
    crypto.createHash("sha256").update(bytes).digest("hex");
  const user = "Return the Y gate.";
  fs.writeFileSync(path.join(planDir, "user.txt"), user);
  fs.writeFileSync(path.join(planDir, "system.txt"), "Return the circuit.");
  fs.writeFileSync(path.join(planDir, "qni-tool.json"), '{"name":"qni"}');
  fs.writeFileSync(
    path.join(planDir, "plan.json"),
    JSON.stringify({
      caps: { ledgerBytes: 20 * 1024 * 1024 },
      cells: [
        {
          arm: "no-tools",
          declaredTools: [],
          model: model.id,
          provider: model.provider,
        },
        {
          arm: "qni-assisted",
          declaredTools: ["qni"],
          model: model.id,
          provider: model.provider,
        },
      ],
      tasks: [
        {
          taskId: TASK,
          availableGates: ["Y"],
          systemFile: "system.txt",
          armUserFiles: { "no-tools": "user.txt" },
          userSha256ByArm: { "no-tools": sha(user) },
          taskFileSha256: sha(
            fs.readFileSync(
              path.join(__dirname, "../benchmarks/quantum-katas", TASK + ".md")
            )
          ),
        },
      ],
    })
  );
  return planDir;
}

function oversizedTurn(answer) {
  const thought = { type: "thinking", thinking: "x".repeat(120_000) };
  return {
    content: [thought, ...text(answer)],
    updates: Array(176).fill([thought]),
    usage: { input: 100, output: 400, cacheRead: 0, cacheWrite: 0 },
  };
}

test(
  "the Sol16 entry point grades both mock arms and checks their shared prompt",
  {
    skip:
      process.env.QNI_SOL16_MOCK !== "1" &&
      "requires the local native runtime and built CLI",
  },
  async (t) => {
    const { mockCell, classify } = require("./qni_sol16_confirmatory");
    const dir = tmp(t);
    const planDir = recordLimitPlan(dir);
    const taskId = "mock-sol16/block-unitary/fixture";
    const file = path.join(planDir, "tasks", taskId + ".md");
    const sha = (value) =>
      crypto.createHash("sha256").update(value).digest("hex");
    const sol = { ...model, id: "gpt-6.2-sol" };
    const mockTask = {
      id: taskId,
      title: taskId,
      qubits: 16,
      available_gates: ["X(target)", "Z(target)"],
      allowed_commands: ["qni add"],
      checks: {
        tolerance: 1e-8,
        items: [
          {
            type: "unitary",
            reference_circuit: { qubits: 16, cols: [] },
            random_probes: { seed: "ab".repeat(32), count: 8 },
          },
        ],
      },
    };
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(
      file,
      `---\n${JSON.stringify(mockTask)}\n---\nMock input.\n`
    );
    fs.writeFileSync(path.join(planDir, "sol-model.json"), "{}");
    const planFile = path.join(planDir, "plan.json");
    const plan = JSON.parse(fs.readFileSync(planFile));
    plan.systemSha256 = sha(fs.readFileSync(path.join(planDir, "system.txt")));
    for (const cell of plan.cells) cell.model = sol.id;
    Object.assign(plan.tasks[0], {
      taskId,
      qubits: 16,
      availableGates: mockTask.available_gates,
      taskFileSha256: sha(fs.readFileSync(file)),
    });
    fs.writeFileSync(planFile, JSON.stringify(plan));
    const zero = "|0000000000000000>";
    const wrong = '{"operations":[{"gate":"X","targets":[15]}]}';
    const right =
      '{"operations":[{"gate":"Z","targets":[15]},{"gate":"Z","targets":[15]}]}';
    const audit = path.join(dir, "audit");
    fs.mkdirSync(path.join(audit, "wrong"), { recursive: true });
    fs.copyFileSync(file, path.join(audit, "task.md"));
    fs.writeFileSync(path.join(audit, "prompt.md"), "Mock input.\n");
    fs.writeFileSync(
      path.join(audit, "derivation.md"),
      "Z squared is identity.\n"
    );
    fs.writeFileSync(path.join(audit, "reference.json"), right);
    fs.writeFileSync(path.join(audit, "wrong/x.json"), wrong);
    fs.writeFileSync(
      path.join(audit, "checks.json"),
      JSON.stringify(
        [zero, "|1000000000000000>"].map((input) => ({
          input,
          phase: "exact",
          target: input,
        }))
      )
    );
    const auditResult = require("node:child_process").spawnSync(
      process.execPath,
      [
        path.resolve(
          __dirname,
          "../research/qni-sol16-confirmatory/verify.cjs"
        ),
        audit,
        path.resolve(__dirname, ".."),
      ],
      { encoding: "utf8", timeout: 30_000 }
    );
    assert.equal(auditResult.status, 0, auditResult.stderr);
    const firstPrompts = [];
    const mock = async (arm, suffix, responsesByPrompt) => {
      const prompts = [];
      const outRoot = path.join(dir, suffix);
      const outcome = await mockCell(
        { planDir, taskId, arm, outRoot },
        {
          sdk: fakeSdk({
            sessionModel: sol,
            responsesByPrompt,
            deliverTool: true,
            onPrompt: ({ user, system, tools }) =>
              prompts.push({ user, system, tools }),
          }),
          modelRuntime: { getModel: () => sol },
          expectedBaseUrl: url,
        }
      );
      firstPrompts.push(prompts[0]);
      const variant =
        arm === "no-tools" ? "baseline" : "two-stage-check-required-v2";
      const cell = path.join(
        outRoot,
        variant,
        "rep0/cells",
        `${arm}-low-${taskId.replaceAll("/", "__")}`
      );
      const recording = JSON.parse(
        fs.readFileSync(path.join(cell, "recording.json"))
      );
      assert.deepEqual(
        [
          recording.wallMs,
          recording.modelRequests,
          recording.toolAttempts,
          recording.graderTimeoutMs,
        ],
        [2400000, 192, 256, 90000]
      );
      return { outcome, prompts, cell };
    };
    const baseline = await mock("no-tools", "control", [
      [{ content: text(wrong) }],
    ]);
    assert.equal(baseline.outcome.score, 0);
    const assisted = await mock("qni-assisted", "assisted", [
      [{ content: text(wrong) }],
      [
        { content: call("add0", ["add", "Z", "--qubit", "15", "--step", "0"]) },
        { content: call("add1", ["add", "Z", "--qubit", "15", "--step", "1"]) },
        {
          content: call("check", [
            "check",
            "state",
            "--input",
            zero,
            "--target",
            zero,
            "--phase",
            "exact",
            "--json",
          ]),
        },
        { content: call("run", ["run"]) },
        { content: text(right) },
      ],
    ]);
    assert.equal(assisted.outcome.score, 1);
    assert.equal(
      assisted.outcome.processCompliant,
      true,
      JSON.stringify(
        (({ answerKind, verification, checks }) => ({
          answerKind,
          verification,
          checks,
        }))(
          JSON.parse(fs.readFileSync(path.join(assisted.cell, "result.json")))
        )
      )
    );
    assert.deepEqual(firstPrompts[0], firstPrompts[1]);
    assert.deepEqual(firstPrompts[0].tools, []);
    assert.deepEqual(assisted.prompts[1].tools, ["qni"]);

    const invalid = await mock("no-tools", "invalid", [
      [{ content: text('{"operations":[{"gate":"Z","targets":[16]}]}') }],
    ]);
    assert.equal(invalid.outcome.reason, "invalid_submission");
    const overRequests = await mock("no-tools", "requests", [
      Array.from({ length: 193 }, () => ({
        content: text("{}"),
        stopReason: "toolUse",
      })),
    ]);
    assert.equal(overRequests.outcome.reason, "turn_limit");
    assert.equal(overRequests.outcome.score, 0);
    const overTools = await mock("qni-assisted", "tools", [
      [{ content: text(right) }],
      [
        {
          content: Array.from(
            { length: 257 },
            (_, index) => call(`extra-${index}`, ["view"])[0]
          ),
        },
      ],
    ]);
    assert.equal(overTools.outcome.reason, "tool_budget");
    assert.equal(overTools.outcome.score, 1);
    assert.equal(overTools.outcome.processCompliant, false);
    const transport = { initialFailure: "transport_error" };
    assert.equal(classify(transport, {}, 0).retryEligible, true);
    assert.equal(classify(transport, {}, 1).retryEligible, false);
    assert.equal(classify(null, { error: "EAGAIN" }, 0).retryEligible, true);
    assert.equal(classify(null, { status: 137 }, 0).score, null);
    assert.equal(classify({ failure: "grader_error" }, {}, 0).score, null);
    assert.equal(
      classify(
        {
          initialFailure: "tool_budget",
          failure: "grader_error",
        },
        {},
        0
      ).score,
      null
    );
    assert.equal(
      classify({ failure: "quota_error" }, {}, 0).stopLaunches,
      true
    );
  }
);

test("the record-limit-safe runner grades after over 20 MiB of updates", async (t) => {
  const { runDevCell } = require("./qni_dev_cell_bounded");
  const dir = tmp(t);
  const r = await runDevCell({
    ...base(dir, {
      arm: "no-tools",
      effort: "max",
      planDir: recordLimitPlan(dir),
    }),
    fake: fake({
      sdk: fakeSdk({
        responses: [oversizedTurn(Y_CIRCUIT)],
      }),
      grade: undefined,
    }),
  });
  assert.equal(r.answerKind, "correct");
  assert.equal(r.finalText, Y_CIRCUIT);
  const cell = path.join(
    dir,
    "baseline/rep0/cells/no-tools-max-single-qubit-gates__y-gate"
  );
  assert(fs.statSync(path.join(cell, "events.jsonl")).size < 4096);
  assert.equal(
    JSON.parse(fs.readFileSync(path.join(cell, "recording.json"))).policy,
    "grading-events-v1"
  );
});

test("both v2 submissions are graded after oversized streams", async (t) => {
  const { runDevCell } = require("./qni_dev_cell_bounded");
  const dir = tmp(t);
  const r = await runDevCell({
    ...base(dir, {
      planDir: recordLimitPlan(dir),
      variant: "two-stage-check-required-v2",
    }),
    fake: fake({
      sdk: fakeSdk({
        responsesByPrompt: [
          [oversizedTurn(EMPTY_CIRCUIT)],
          [oversizedTurn(Y_CIRCUIT)],
        ],
      }),
      grade: undefined,
      variantOptions: { checkV2DistSha256: "0".repeat(64) },
    }),
  });
  assert.equal(r.stages.selected, 2);
  assert.equal(r.stages.first.answerKind, "incorrect");
  assert.equal(r.stages.second.answerKind, "correct");
  assert.equal(r.observedReportedTotals.output, 800);
});

test("the bounded runner records the trial budgets and presents the same initial system prompt", async (t) => {
  const { runDevCell } = require("./qni_dev_cell_bounded");
  const dir = tmp(t);
  const planDir = recordLimitPlan(dir);
  const hashes = [];
  for (const wallMs of [300000, 450000, 1320000, 1800000, 2400000]) {
    const outRoot = path.join(dir, String(wallMs));
    for (const [arm, variant] of [
      ["no-tools", "baseline"],
      ["qni-assisted", "two-stage-check-required-v2"],
    ]) {
      const answer = { content: text(Y_CIRCUIT) };
      const r = await runDevCell({
        ...base(outRoot, { arm, variant, effort: "max", planDir }),
        limits: { wallMs },
        sharedPromptWorkspace: true,
        fake: fake({
          sdk: fakeSdk({ responsesByPrompt: [[answer], [answer]] }),
          grade: undefined,
          variantOptions: { checkV2DistSha256: "0".repeat(64) },
        }),
      });
      assert.equal(r.answerKind, "correct");
      const cell = path.join(
        outRoot,
        `${variant}/rep0/cells/${arm}-max-single-qubit-gates__y-gate`
      );
      assert.equal(
        JSON.parse(fs.readFileSync(path.join(cell, "recording.json"))).wallMs,
        wallMs
      );
      const claim = JSON.parse(fs.readFileSync(path.join(cell, "claim.json")));
      hashes.push(claim.cell.effectivePiSystemSha256);
    }
  }
  assert.equal(new Set(hashes).size, 1);
});

test(
  "a qni cell grades, verifies and records the variant hash",
  { skip },
  async (t) => {
    const dir = tmp(t);
    const r = await cellDriver.runDevCell({
      ...base(dir),
      fake: fake({
        sdk: fakeSdk({
          responses: [
            { content: call("c1", ["view"]) },
            { content: text('{"operations":[]}') },
          ],
        }),
      }),
    });
    assert.equal(r.kind, "correct");
    assert.equal(r.answerKind, "correct");
    assert.equal(r.verification.status, "verified");
    assert.equal(r.failure, null);
    assert.equal(r.counts.toolAttempts, 1);
    assert.match(r.variantSha256, /^[a-f0-9]{64}$/);
  }
);

test(
  "a non-compliant verification keeps the grade as answerKind",
  { skip },
  async (t) => {
    const dir = tmp(t);
    const r = await cellDriver.runDevCell({
      ...base(dir),
      fake: fake({
        verifyRequired: async () => ({
          compliant: false,
          status: "final-candidate-unavailable",
        }),
      }),
    });
    assert.equal(r.answerKind, "correct");
    assert.equal(r.kind, "protocol_noncompliance");
    assert.equal(r.failure, null);
  }
);

test(
  "the no-tools arm declares no tool, no verification and ignores the variant",
  { skip },
  async (t) => {
    const dir = tmp(t);
    const r = await cellDriver.runDevCell({
      ...base(dir, { arm: "no-tools", variant: "messages-v1" }),
      fake: fake({ grade: gradeAs("failed", 1) }),
    });
    assert.equal(r.variant, "baseline");
    assert.equal(r.requestedVariant, "messages-v1");
    assert.equal(r.verification.status, "not-applicable");
    const startup = JSON.parse(
      fs.readFileSync(
        path.join(
          dir,
          "messages-v1/rep0/cells",
          "no-tools-low-" + TASK.replace("/", "__"),
          "startup.json"
        )
      )
    );
    assert.deepEqual(startup.tools, []);
  }
);

test(
  "exceeding the request cap stops the cell with the formal failure kind",
  { skip },
  async (t) => {
    const dir = tmp(t);
    const responses = Array.from({ length: 70 }, (_, i) => ({
      content: call("c" + i, ["view"]),
    }));
    const r = await cellDriver.runDevCell({
      ...base(dir),
      fake: fake({ sdk: fakeSdk({ responses }) }),
    });
    assert(r.failure, "a failure kind is recorded");
    assert.equal(r.kind, r.failure);
    assert(r.modelRequests <= 65);
  }
);

test("a finished cell cannot be run twice", { skip }, async (t) => {
  const dir = tmp(t);
  await cellDriver.runDevCell({ ...base(dir), fake: fake() });
  await assert.rejects(
    cellDriver.runDevCell({ ...base(dir), fake: fake() }),
    /already finished/
  );
});

test(
  "the formal evidence root is refused, including through a symlink",
  { skip },
  async (t) => {
    const formal =
      os.homedir() + "/.local/share/qni-evidence/model-effort-matrix-20261104";
    await assert.rejects(
      cellDriver.runDevCell({ ...base(formal + "/dev-test"), fake: fake() }),
      /formal evidence destination forbidden/
    );
    const dir = tmp(t),
      link = dir + "/alias";
    fs.symlinkSync(formal, link);
    await assert.rejects(
      cellDriver.runDevCell({ ...base(link + "/dev-test"), fake: fake() }),
      /formal evidence destination forbidden/
    );
  }
);

test(
  "a live run outside the dev evidence root is refused",
  { skip },
  async (t) => {
    await assert.rejects(
      cellDriver.runDevCell({ ...base(tmp(t)) }),
      /dev evidence root required/
    );
  }
);

test("the variant hash changes when a variant file changes", async (t) => {
  const dir = tmp(t);
  fs.mkdirSync(dir + "/v");
  fs.writeFileSync(dir + "/v/variant.json", '{"name":"v"}');
  const options = { variantsDir: dir, distSha256: "d".repeat(64) };
  const one = cellDriver.variantSha256("v", options);
  fs.writeFileSync(dir + "/v/qni-tool.json", "{}");
  assert.notEqual(cellDriver.variantSha256("v", options), one);
  assert.equal(
    cellDriver.variantSha256("v", options),
    cellDriver.variantSha256("v", options)
  );
});

test("messages-v1 shows its message where the baseline shows the formal one", async () => {
  const run = (name) =>
    cellDriver.variantExecute(name)(
      {},
      "/nonexistent",
      ["gate H 0"],
      undefined,
      {}
    );
  const baseline = await run("baseline"),
    variant = await run("messages-v1");
  assert.equal(baseline.nativeClassification, "ordinary_tool_error");
  assert.equal(variant.nativeClassification, "ordinary_tool_error");
  assert.notEqual(variant.stderr, baseline.stderr);
  assert.match(variant.stderr, /\["add","H","--qubit=0","--step=0"\]/);
});

test(
  "the optional tool can remain unused without disqualifying a correct answer",
  { skip },
  async (t) => {
    const result = await cellDriver.runDevCell({
      ...base(tmp(t), { variant: "optional-tool-v1" }),
      fake: fake({
        verifyRequired: async () => ({ status: "unused", compliant: false }),
      }),
    });
    assert.equal(result.counts.toolAttempts, 0);
    assert.equal(result.kind, "correct");
    assert.equal(result.answerKind, "correct");
    assert.deepEqual(result.verification, {
      status: "unused",
      compliant: false,
      required: false,
    });
  }
);

test(
  "bash-cli-v1 passes its expected qni argv to native execution",
  { skip },
  async (t) => {
    const dir = tmp(t);
    const result = await cellDriver.runDevCell({
      ...base(dir, { variant: "bash-cli-v1" }),
      fake: fake({
        sdk: fakeSdk({
          responses: [
            {
              content: [
                {
                  type: "toolCall",
                  id: "bash-1",
                  name: "bash",
                  arguments: { command: "qni view" },
                },
              ],
            },
            { content: text('{"operations":[]}') },
          ],
        }),
        execute: async (_runtime, _workspace, args) => {
          assert.deepEqual(args, ["view"]);
          return {
            code: 0,
            stdout: "ok\n",
            stderr: "",
            localProcessEnded: true,
            ownedPidNamespaceEnded: true,
          };
        },
      }),
    });
    assert.deepEqual(
      [result.kind, result.verification?.status, result.counts.toolAttempts],
      ["correct", "verified", 1]
    );
  }
);

test(
  "prompt ablations match the no-tools system and change just one input factor",
  { skip },
  async (t) => {
    const dir = tmp(t);
    async function observe(variant, arm) {
      let prompt;
      const result = await cellDriver.runDevCell({
        ...base(dir, { variant, arm }),
        fake: fake({
          sdk: fakeSdk({
            responses: [{ content: text('{"operations":[]}') }],
            onPrompt: (value) => {
              prompt = value;
            },
          }),
          verifyRequired: async () => ({ status: "unused", compliant: false }),
        }),
      });
      assert.equal(result.kind, "correct");
      assert.equal(result.modelRequests, 1);
      return { prompt, result };
    }
    const baseline = await observe("baseline", "no-tools");
    const lineOnly = await observe("prompt-line-only-v1", "no-tools");
    const toolOnly = await observe("tool-decl-only-v1", "qni-assisted");
    const optionalLine = fs
      .readFileSync(
        path.join(
          __dirname,
          "qni_dev_variants/optional-tool-v1/user-verification.txt"
        ),
        "utf8"
      )
      .trimEnd();
    assert.equal(lineOnly.result.variant, "prompt-line-only-v1");
    assert.deepEqual(lineOnly.prompt.tools, []);
    assert.equal(lineOnly.prompt.system, baseline.prompt.system);
    assert.equal(
      lineOnly.prompt.user,
      baseline.prompt.user.replace(
        /^追加の確認手順: [^\r\n]+$/m,
        () => optionalLine
      )
    );
    assert.equal(toolOnly.prompt.system, baseline.prompt.system);
    assert.equal(toolOnly.prompt.user, baseline.prompt.user);
    assert.deepEqual(toolOnly.prompt.tools, ["qni"]);
    const optionalTool = require("./qni_dev_variants/optional-tool-v1/qni-tool.json");
    assert.equal(
      toolOnly.prompt.definition.description,
      optionalTool.description
    );
    assert.deepEqual(
      toolOnly.prompt.definition.parameters,
      optionalTool.parameters
    );
    assert.equal(toolOnly.result.verification.required, false);
  }
);

test(
  "two-stage selection uses conversion and keeps the initial grade",
  { skip },
  async (t) => {
    for (const [final, stopReason, selected] of [
      [Y_CIRCUIT, "stop", 2],
      ["invalid JSON", "stop", 1],
      [Y_CIRCUIT, "length", 1],
    ]) {
      const prompts = [];
      const result = await cellDriver.runDevCell({
        ...base(tmp(t), { variant: "two-stage-v1" }),
        fake: fake({
          sdk: fakeSdk({
            responsesByPrompt: [
              [{ content: text(EMPTY_CIRCUIT) }],
              [
                { content: call("check", ["view"]), stopReason: "toolUse" },
                { content: text(final), stopReason },
              ],
            ],
            onPrompt: (prompt) => prompts.push(prompt),
          }),
          grade: async (task, submission) =>
            submission.includes("--qubit")
              ? gradeAs("passed", 0)(task)
              : gradeAs("failed", 1)(task),
          verifyRequired: async () => ({ status: "unused", compliant: false }),
        }),
      });
      assert.deepEqual(
        prompts.map((prompt) => prompt.tools),
        [[], ["qni"]]
      );
      assert.equal(result.stages.selected, selected);
      assert.equal(
        result.finalText,
        selected === 2 ? Y_CIRCUIT : EMPTY_CIRCUIT
      );
      assert.equal(result.stages.first.answerKind, "incorrect");
      assert.equal(result.answerKind, selected === 2 ? "correct" : "incorrect");
      assert.equal(result.verification.required, true);
      assert.equal(result.stages.first.modelRequests, 1);
      assert.equal(result.stages.second.modelRequests, 2);
      assert.equal(result.stages.second.toolAttempts, 1);
      assert.equal(result.modelRequests, 3);
      assert.equal(
        result.stages.second.failure,
        stopReason === "length" ? "output_limit" : null
      );
    }
  }
);

test(
  "a first-stage tool call cannot execute or start stage two",
  { skip },
  async (t) => {
    let executions = 0;
    const result = await cellDriver.runDevCell({
      ...base(tmp(t), { variant: "two-stage-v1" }),
      fake: fake({
        sdk: fakeSdk({
          responsesByPrompt: [[{ content: call("early", ["view"]) }]],
        }),
        execute: async () => {
          executions++;
        },
      }),
    });
    assert.equal(executions, 0);
    assert.equal(result.stages.second, null);
    assert.equal(result.stages.first.failure, "tool_security_violation");
  }
);

test("both prompts share the 64-request limit", { skip }, async (t) => {
  const result = await cellDriver.runDevCell({
    ...base(tmp(t), { variant: "two-stage-v1" }),
    fake: fake({
      sdk: fakeSdk({
        responsesByPrompt: [
          [{ content: text(EMPTY_CIRCUIT) }],
          Array.from({ length: 64 }, (_, index) => ({
            content: call("budget-" + index, ["view"]),
            stopReason: "toolUse",
          })),
        ],
      }),
    }),
  });
  assert.equal(result.modelRequests, 64);
  assert.equal(result.stages.first.modelRequests, 1);
  assert.equal(result.stages.second.modelRequests, 63);
  assert.equal(result.stages.second.failure, "turn_limit");
  assert.equal(result.stages.selected, 1);
});

test("the bounded request limits are shared between stages", async (t) => {
  const { runDevCell } = require("./qni_dev_cell_bounded");
  for (const [wallMs, modelRequests, toolAttempts] of [
    [1320000, 128, 128],
    [2400000, 192, 256],
  ]) {
    const result = await runDevCell({
      ...base(tmp(t), { variant: "two-stage-v1" }),
      limits: { wallMs, modelRequests, toolAttempts },
      fake: fake({
        sdk: fakeSdk({
          responsesByPrompt: [
            [{ content: text(EMPTY_CIRCUIT) }],
            Array.from({ length: modelRequests }, (_, index) => ({
              content: call("budget-" + index, ["view"]),
              stopReason: "toolUse",
            })),
          ],
        }),
      }),
    });
    assert.equal(result.modelRequests, modelRequests);
    assert.equal(result.stages.first.modelRequests, 1);
    assert.equal(result.stages.second.modelRequests, modelRequests - 1);
    assert.equal(result.stages.second.failure, "turn_limit");
    assert.equal(result.stages.selected, 1);
  }
});

test("the bounded tool limit counts proposed calls even before execution", async (t) => {
  const { runDevCell } = require("./qni_dev_cell_bounded");
  const result = await runDevCell({
    ...base(tmp(t), { variant: "two-stage-v1" }),
    limits: { wallMs: 2400000, modelRequests: 192, toolAttempts: 256 },
    fake: fake({
      sdk: fakeSdk({
        responsesByPrompt: [
          [{ content: text(EMPTY_CIRCUIT) }],
          [
            ...Array.from({ length: 128 }, (_, index) => ({
              content: [
                ...call("a-" + index, ["view"]),
                ...call("b-" + index, ["view"]),
              ],
              stopReason: "toolUse",
            })),
            { content: call("excess", ["view"]), stopReason: "toolUse" },
          ],
        ],
      }),
    }),
  });
  assert.equal(result.modelRequests, 130);
  assert.equal(result.stages.first.toolAttempts, 0);
  assert.equal(result.stages.second.toolAttempts, 257);
  assert.equal(result.stages.second.failure, "tool_budget");
  assert.equal(result.stages.selected, 1);
});

test("the bounded ledger projects transport diagnostics without error text", async (t) => {
  const { runDevCell } = require("./qni_dev_cell_bounded");
  const outRoot = tmp(t);
  const result = await runDevCell({
    ...base(outRoot, { arm: "no-tools", variant: "baseline", effort: "high" }),
    observeTransport: true,
    fake: fake({
      sdk: fakeSdk({
        responses: [
          {
            content: [],
            stopReason: "error",
            errorMessage: "private-transport-fixture",
            providerFrame: {
              type: "response.failed",
              response: {
                error: {
                  code: "deadline_exceeded",
                  message: "private-provider-frame",
                },
              },
            },
          },
        ],
      }),
    }),
  });
  assert.equal(result.kind, "transport_error");
  const ledger = fs.readFileSync(
    path.join(
      outRoot,
      "baseline/rep0/cells/no-tools-high-single-qubit-gates__y-gate/events.jsonl"
    ),
    "utf8"
  );
  assert(!ledger.includes("private-transport-fixture"));
  assert(!ledger.includes("private-provider-frame"));
  const ending = ledger
    .trim()
    .split("\n")
    .map(JSON.parse)
    .find(({ transport }) => transport);
  assert.deepEqual(ending.transport, {
    providerFailure: {
      request: 1,
      event: "response.failed",
      code: "deadline_exceeded",
    },
  });
});

test(
  "submitting without a successful check records only check noncompliance",
  { skip },
  async (t) => {
    const result = await cellDriver.runDevCell({
      ...base(tmp(t), { variant: "two-stage-check-required-v1" }),
      fake: fake({
        variantOptions: { checkDistSha256: "0".repeat(64) },
        sdk: fakeSdk({
          responsesByPrompt: [
            [{ content: text(EMPTY_CIRCUIT) }],
            [{ content: text(EMPTY_CIRCUIT) }],
          ],
        }),
      }),
    });
    assert.equal(result.checkProcedure.status, "protocol_noncompliance");
    assert.equal(result.answerKind, "correct");
    assert.equal(result.kind, "correct");
    assert.equal(result.verification.status, "verified");
  }
);

test(
  "the pinned Codex encoder gives stage one the no-tools payload and adds qni in the same session",
  { skip },
  async (t) => {
    const dir = tmp(t);
    const sdk = await import(paired.SDK);
    const piAi = path.join(path.dirname(paired.SDK), "../../pi-ai/dist");
    const { stream } = await import(piAi + "/api/openai-codex-responses.js");
    const { createAssistantMessageEventStream } = await import(
      piAi + "/utils/event-stream.js"
    );
    const modelRuntime = await sdk.ModelRuntime.create({
      authPath: dir + "/absent",
      modelsPath: null,
      refreshOnCreate: false,
      allowModelNetwork: false,
    });
    const getModel = modelRuntime.getModel.bind(modelRuntime);
    modelRuntime.hasConfiguredAuth = () => true;
    modelRuntime.getModel = (...args) => ({
      ...getModel(...args),
      baseUrl: url,
    });
    const claims = {
      "https://api.openai.com/auth": { chatgpt_account_id: "offline-fixture" },
    };
    const apiKey =
      "x." + Buffer.from(JSON.stringify(claims)).toString("base64") + ".x";
    const payloads = [];
    modelRuntime.streamSimple = (requestModel, context, options) => {
      const fixture = createAssistantMessageEventStream();
      const probe = stream(requestModel, context, {
        ...options,
        apiKey,
        onPayload(body) {
          payloads.push(body);
          throw new Error("offline capture before HTTP");
        },
      });
      void probe.result().then((outcome) => {
        const message = {
          ...outcome,
          content: text(EMPTY_CIRCUIT),
          stopReason: "stop",
          errorMessage: undefined,
        };
        fixture.push({ type: "start", partial: message });
        fixture.push({ type: "done", reason: "stop", message });
      });
      return fixture;
    };
    for (const [variant, arm] of [
      ["baseline", "no-tools"],
      ["two-stage-v1", "qni-assisted"],
      ["two-stage-check-v1", "qni-assisted"],
      ["two-stage-check-required-v1", "qni-assisted"],
      ["two-stage-check-required-v2", "qni-assisted"],
    ]) {
      const result = await cellDriver.runDevCell({
        ...base(dir, { variant, arm }),
        fake: fake({
          sdk,
          modelRuntime,
          variantOptions: {
            checkDistSha256: "0".repeat(64),
            checkV2DistSha256: "1".repeat(64),
          },
        }),
      });
      assert.equal(result.failure, null);
    }
    assert.equal(payloads.length, 9);
    const [
      baseline,
      first,
      second,
      checkFirst,
      checkSecond,
      requiredFirst,
      requiredSecond,
      expandedFirst,
      expandedSecond,
    ] = payloads;
    const digest = ({ prompt_cache_key, ...payload }) =>
      crypto.createHash("sha256").update(JSON.stringify(payload)).digest("hex");
    assert.equal(digest(first), digest(baseline));
    assert.equal(digest(checkFirst), digest(baseline));
    assert.equal(digest(requiredFirst), digest(baseline));
    assert.equal(digest(expandedFirst), digest(baseline));
    assert.equal(
      expandedFirst.prompt_cache_key,
      expandedSecond.prompt_cache_key
    );
    assert.equal(digest(expandedSecond), digest(requiredSecond));
    t.diagnostic("Matched no-tools/stage-one wire SHA-256: " + digest(first));
    assert.equal(first.instructions, second.instructions);
    assert.equal(first.prompt_cache_key, second.prompt_cache_key);
    assert(first.prompt_cache_key);
    assert.equal(first.tools, undefined);
    assert.equal(
      first.input.some((item) => item.type === "additional_tools"),
      false
    );
    const declarations = second.input.filter(
      (item) => item.type === "additional_tools"
    );
    const planTool = JSON.parse(
      fs.readFileSync(planDir + "/qni-tool.json", "utf8")
    );
    assert.deepEqual(
      declarations.flatMap((item) =>
        item.tools.map(({ name, description, parameters }) => ({
          name,
          description,
          parameters,
        }))
      ),
      [planTool]
    );
    const nextText = fs
      .readFileSync(
        path.join(__dirname, "qni_dev_variants/two-stage-v1/stage-two.txt"),
        "utf8"
      )
      .trimEnd();
    const input = second.input.filter(
      (item) => item.type !== "additional_tools"
    );
    assert.deepEqual(input[0], first.input[0]);
    assert.deepEqual(
      input.slice(1).map((item) => item.role),
      ["assistant", "user"]
    );
    assert.equal(
      input[1].content.map((part) => part.text).join(""),
      EMPTY_CIRCUIT
    );
    assert.equal(input[2].content.map((part) => part.text).join(""), nextText);
    const declaredCheck = checkSecond.input.filter(
      (item) => item.type === "additional_tools"
    );
    const extension = fs
      .readFileSync(
        path.join(
          __dirname,
          "qni_dev_variants/two-stage-check-v1/check-description.txt"
        ),
        "utf8"
      )
      .trimEnd();
    assert.equal(checkFirst.prompt_cache_key, checkSecond.prompt_cache_key);
    assert.deepEqual(
      checkSecond.input.filter((item) => item.type !== "additional_tools"),
      input
    );
    assert.deepEqual(
      declaredCheck,
      declarations.map((item) => ({
        ...item,
        tools: item.tools.map((tool) => ({
          ...tool,
          description: tool.description + "\n" + extension,
        })),
      }))
    );
    const requiredText = fs
      .readFileSync(
        path.join(
          __dirname,
          "qni_dev_variants/two-stage-check-required-v1/stage-two.txt"
        ),
        "utf8"
      )
      .trimEnd();
    assert.equal(
      requiredFirst.prompt_cache_key,
      requiredSecond.prompt_cache_key
    );
    const last = requiredSecond.input.findLastIndex(
      (item) => item.role === "user"
    );
    assert.equal(requiredSecond.input[last].content[0].text, requiredText);
    requiredSecond.input[last] = checkSecond.input.findLast(
      (item) => item.role === "user"
    );
    assert.equal(digest(requiredSecond), digest(checkSecond));
  }
);
