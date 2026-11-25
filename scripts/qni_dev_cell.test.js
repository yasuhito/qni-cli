const test = require("node:test"),
  assert = require("node:assert/strict"),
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
function fakeSdk({ responses, onTool, onPrompt }) {
  let tool, options, beforeAgentStart;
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
          assert.equal(name, "before_agent_start");
          beforeAgentStart = handler;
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
      let abort = false;
      const session = {
        model,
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
        getActiveToolNames: () => o.tools,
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
            selectedTools: o.tools,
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
            tools: o.tools,
            definition: tool,
          });
          for (const response of responses) {
            if (abort) break;
            await session.agent.prepareRequest({ model });
            const message = {
              role: "assistant",
              provider: model.provider,
              model: model.id,
              content: response.content,
              stopReason: response.stopReason ?? "stop",
            };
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
