const assert = require("node:assert/strict");
const { createHash } = require("node:crypto");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");
const { runCell } = require("./qni_autocheck_v2_cell");
const { checkCandidate } = require("./qni_autocheck_v2_check");
const { SDK } = require("./qni_paired_cell");

const model = {
  id: "gpt-6.2-sol",
  provider: "openai-codex",
  api: "openai-codex-responses",
  baseUrl: "http://127.0.0.1:32199",
};
const sha = (data) => createHash("sha256").update(data).digest("hex");
const right = '{"operations":[{"gate":"X","targets":[0]}]}';
const wrong = '{"operations":[{"gate":"X","targets":[15]}]}';

function mockModel(answers, prompts) {
  let loader, beforeStart;
  class Loader {
    constructor(options) {
      loader = options;
    }
    async reload() {
      loader.extensionFactories[0]({
        on(event, callback) {
          if (event === "before_agent_start") beforeStart = callback;
        },
        registerTool() {},
      });
    }
    getExtensions() {
      return {
        errors: [],
        extensions: [{}],
        runtime: { pendingProviderRegistrations: [] },
      };
    }
  }
  return {
    modelRuntime: { getModel: () => model },
    expectedBaseUrl: model.baseUrl,
    sdk: {
      DefaultResourceLoader: Loader,
      SettingsManager: { inMemory: () => ({}) },
      SessionManager: { inMemory: () => ({}) },
      async createAgentSession(options) {
        const { buildSystemPrompt } = await import(
          path.join(path.dirname(SDK), "core/system-prompt.js")
        );
        let tools = options.tools;
        const subscribers = [];
        function systemPromptOptions() {
          return {
            customPrompt: loader.systemPrompt,
            cwd: loader.cwd,
            selectedTools: tools,
          };
        }
        const session = {
          model,
          thinkingLevel: options.thinkingLevel,
          systemPrompt: buildSystemPrompt(systemPromptOptions()),
          getActiveToolNames: () => tools,
          setActiveToolsByName(names) {
            tools = names;
          },
          agent: {
            async prepareRequest(request) {
              return request;
            },
            subscribe(fn) {
              subscribers.push(fn);
            },
          },
          subscribe(fn) {
            subscribers.push(fn);
          },
          async bindExtensions() {},
          dispose() {},
          abort() {},
          async prompt(user) {
            const override = await beforeStart?.({
              systemPromptOptions: systemPromptOptions(),
            });
            session.systemPrompt =
              override?.systemPrompt ??
              buildSystemPrompt(systemPromptOptions());
            prompts.push({ user, system: session.systemPrompt, tools });
            await session.agent.prepareRequest({ model });
            assert(answers.length, "unexpected model request");
            const message = {
              role: "assistant",
              provider: model.provider,
              model: model.id,
              content: [{ type: "text", text: answers.shift() }],
              stopReason: "stop",
            };
            for (const subscribe of subscribers)
              subscribe({ type: "message_end", message });
          },
        };
        return { session };
      },
    },
  };
}

test("both mock arms receive the same initial prompt and only auto-check revises", async (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "qni-autocheck-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const user = "Prepare the basis state with only q0 set.";
  const system = "Return circuit JSON.";
  const taskId = "mock-autocheck";
  const zeros = "0".repeat(16);
  const target = "1" + zeros.slice(1);
  const taskFile = path.join(dir, "task.md");
  const task = {
    id: taskId,
    title: taskId,
    qubits: 16,
    available_gates: ["X(target)"],
    allowed_commands: ["qni add"],
    checks: {
      tolerance: 1e-8,
      items: [{ type: "state_vector", expected: `|${target}>` }],
    },
  };
  fs.writeFileSync(taskFile, `---\n${JSON.stringify(task)}\n---\n${user}\n`);
  fs.writeFileSync(path.join(dir, "user.txt"), user);
  fs.writeFileSync(path.join(dir, "system.txt"), system);
  fs.writeFileSync(path.join(dir, "qni-tool.json"), '{"name":"qni"}');
  fs.writeFileSync(
    path.join(dir, "plan.json"),
    JSON.stringify({
      caps: { ledgerBytes: 20 * 1024 * 1024 },
      systemSha256: sha(system),
      cells: ["no-tools", "qni-assisted"].map((arm) => ({
        arm,
        model: model.id,
        provider: model.provider,
        declaredTools: arm === "no-tools" ? [] : ["qni"],
      })),
      tasks: [
        {
          taskId,
          qubits: 16,
          availableGates: task.available_gates,
          systemFile: "system.txt",
          armUserFiles: { "no-tools": "user.txt" },
          userSha256ByArm: { "no-tools": sha(user) },
          taskFileSha256: sha(fs.readFileSync(taskFile)),
        },
      ],
    })
  );
  const targetFile = path.join(dir, "target.json");
  fs.writeFileSync(
    targetFile,
    JSON.stringify({
      phase: "exact",
      promptSha256: sha(user),
      probes: [{ input: zeros, target: [[target, 1, 0]] }],
    })
  );
  const mock = async (arm, answers, rep) => {
    const prompts = [];
    const fake = mockModel(answers, prompts);
    fake.grade = async (task, submission) => {
      const correct = /--qubit 0\b/u.test(submission);
      const code = correct ? 0 : 1;
      return {
        code,
        stdout: JSON.stringify({
          taskId,
          status: correct ? "passed" : "failed",
          exitCode: code,
        }),
      };
    };
    const result = await runCell({
      planDir: dir,
      taskId,
      arm,
      rep,
      targetFile,
      outRoot: path.join(dir, arm),
      confirmatory: { taskFile, submissionDomainSha256: {} },
      fake,
    });
    return { result, prompts };
  };
  const baseline = await mock("no-tools", [wrong], 0);
  const auto = await mock("qni-assisted", [wrong, right], 0);
  assert.deepEqual(baseline.prompts, auto.prompts.slice(0, 1));
  assert.deepEqual(baseline.result.autoChecks, []);
  assert.equal(baseline.result.answerKind, "incorrect");
  assert.equal(auto.result.answerKind, "correct");
  assert.deepEqual(
    auto.prompts.map(({ tools }) => tools),
    [[], []]
  );
  assert.match(auto.prompts[1].user, /"status":"mismatch"/u);
  assert.deepEqual(auto.result.autoChecks, ["mismatch", "match"]);
  assert.equal(auto.result.modelRequests, 2);
  assert.equal(auto.result.toolAttempts, 0);
  const unchanged = await mock("qni-assisted", [wrong, wrong, wrong], 1);
  assert.deepEqual(unchanged.result.autoChecks, [
    "mismatch",
    "mismatch",
    "mismatch",
  ]);
  assert.equal(unchanged.result.modelRequests, 3);
});

test("global phase is shared across the public probe inputs", (t) => {
  const artifacts = fs.mkdtempSync(
    path.join(os.tmpdir(), "qni-autocheck-phase-")
  );
  t.after(() => fs.rmSync(artifacts, { recursive: true, force: true }));
  const zero = "0".repeat(16);
  const one = "1" + zero.slice(1);
  const probes = [zero, one].map((input) => ({
    input,
    target: [[input, -1, 0]],
  }));
  const evaluate = (phase, candidate, round) =>
    checkCandidate({
      candidate,
      target: { phase, probes },
      task: { qubits: 16, availableGates: ["Z(target)"] },
      compiled: path.resolve(__dirname, "../dist"),
      artifacts,
      round,
      deadline: Date.now() + 30_000,
    }).status;
  const identity =
    '{"operations":[{"gate":"Z","targets":[0]},{"gate":"Z","targets":[0]}]}';
  const z = '{"operations":[{"gate":"Z","targets":[0]}]}';
  assert.equal(evaluate("global", identity, 1), "match");
  assert.equal(evaluate("exact", identity, 2), "mismatch");
  assert.equal(evaluate("global", z, 3), "mismatch");
});

test("an empty operation list is checked as identity on the task width", (t) => {
  const artifacts = fs.mkdtempSync(
    path.join(os.tmpdir(), "qni-autocheck-empty-")
  );
  t.after(() => fs.rmSync(artifacts, { recursive: true, force: true }));
  const evaluate = (candidate, output, round) =>
    checkCandidate({
      candidate,
      task: { qubits: 4, availableGates: ["X(target)"] },
      compiled: path.resolve(__dirname, "../dist"),
      artifacts,
      round,
      deadline: Date.now() + 30_000,
      target: {
        phase: "exact",
        probes: [{ input: "1001", target: [[output, 1, 0]] }],
      },
    });
  const identity = '{"operations":[]}';
  const match = evaluate(identity, "1001", 1);
  assert.equal(match.status, "match");
  assert.equal(match.probes[0].errorL2, 0);
  const mismatch = evaluate(identity, "0001", 2);
  assert.equal(mismatch.status, "mismatch");
  assert.equal(mismatch.probes[0].errorL2, Math.SQRT2);
  assert.equal(evaluate(null, "1001", 3).status, "invalid_submission");
  assert.equal(
    evaluate('{"operations":[],"extra":true}', "1001", 4).status,
    "invalid_submission"
  );
});
