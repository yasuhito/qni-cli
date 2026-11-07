// Request-free integration regression against the approved installed Pi 1.5 SDK.
// CI without that optional installation skips it; no alternative SDK or auth is used.
const test = require("node:test"),
  assert = require("node:assert/strict"),
  fs = require("node:fs"),
  crypto = require("node:crypto");
const base = "/home/yasuhito/.pi/agent/install/releases/1.5.0/node_modules",
  available = fs.existsSync(
    base + "/@earendil-works/pi-agent-core/dist/index.js"
  );
const caller = require("./qni_paired_cell"),
  { createController } = require("./qni_paired_extension");
const usage = {
  input: 10,
  output: 5,
  cacheRead: 0,
  cacheWrite: 0,
  totalTokens: 15,
};
async function exercise(mode, { nativeAssistance = false, finalAt } = {}) {
  const { Agent } = await import(
      base + "/@earendil-works/pi-agent-core/dist/index.js"
    ),
    { createAssistantMessageEventStream } = await import(
      base + "/@earendil-works/pi-ai/dist/utils/event-stream.js"
    );
  const model = {
    provider: "openai-codex",
    id: "gpt-6.1-sol",
    api: "openai-codex-responses",
    baseUrl: "http://127.0.0.1:1",
    reasoning: true,
    input: ["text"],
    contextWindow: 200000,
    maxTokens: 4096,
    cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
  };
  let transports = 0,
    admitted,
    agent;
  const records = [],
    controller = createController({
      arm: "qni-assisted",
      nativeAssistance,
      save: () => {},
      stop: () => {},
    });
  agent = new Agent({
    initialState: {
      model,
      systemPrompt: "accounting regression",
      thinkingLevel: "high",
      tools: [
        {
          name: "qni",
          label: "qni",
          description: "Synthetic fixture only",
          parameters: {
            type: "object",
            properties: {},
            additionalProperties: false,
          },
          execute: async () => ({
            content: [{ type: "text", text: "fixture" }],
            details: {},
          }),
        },
      ],
    },
    streamFn: () => {
      const stream = createAssistantMessageEventStream(),
        n = ++transports,
        failed = mode !== "limit" && n === 3;
      const message = {
        role: "assistant",
        provider: model.provider,
        model: model.id,
        api: model.api,
        timestamp: n,
        content: failed
          ? []
          : n === finalAt
            ? [{ type: "text", text: '{"operations":[]}' }]
            : [
                {
                  type: "toolCall",
                  id: "call_" + n,
                  name: "qni",
                  arguments: {},
                },
              ],
        usage: failed
          ? { input: 0, output: 0, cacheRead: 0, cacheWrite: 0, totalTokens: 0 }
          : usage,
        stopReason: failed ? mode : n === finalAt ? "stop" : "toolUse",
        ...(failed ? { errorMessage: "synthetic fixture failure" } : {}),
      };
      queueMicrotask(() => {
        stream.push({ type: "start", partial: message });
        if (failed)
          stream.push({ type: "error", reason: mode, error: message });
        else stream.push({ type: "done", reason: message.stopReason, message });
        stream.end();
      });
      return stream;
    },
  });
  const session = {
      agent,
      model,
      thinkingLevel: "high",
      systemPrompt: "accounting regression",
      getActiveToolNames: () => ["qni"],
    },
    cell = {
      provider: model.provider,
      model: model.id,
      effort: "high",
      declaredTools: ["qni"],
      effectivePiSystemSha256: crypto
        .createHash("sha256")
        .update(session.systemPrompt)
        .digest("hex"),
    };
  caller.bindBounds(session, controller, cell, (accepted) => {
    admitted = accepted;
  });
  agent.subscribe((e) => {
    if (e.message?.role === "assistant")
      records.push({
        type: e.type,
        turn: controller.requests,
        ...(admitted === undefined ? {} : { requestAdmitted: admitted }),
        message: require("./qni_native_cell").safeMessage(e.message),
      });
  });
  await agent.prompt("Run the synthetic tool until bounded.");
  return {
    transports,
    controller,
    records,
    summary: caller.accounting(records),
  };
}
test(
  "real installed SDK sixth response survives its seventh-request synthetic failure",
  { skip: !available },
  async () => {
    const r = await exercise("limit");
    assert.equal(r.transports, 6);
    assert.equal(r.controller.requests, 6);
    assert.equal(r.summary.visibleTurns.length, 6);
    assert.equal(r.summary.observedReportedTotals.input, 60);
    assert.equal(r.summary.observedReportedTotals.output, 30);
    assert.equal(r.summary.failureEvents.length, 1);
    assert.equal(r.summary.failureEvents[0].message.usage, null);
    assert.equal(r.summary.usageIncomplete, true);
    const duplicate = r.records.flatMap((e) =>
      e.type === "message_end" && e.requestAdmitted === true ? [e, e] : [e]
    );
    assert.deepEqual(
      caller.accounting(duplicate).observedReportedTotals,
      r.summary.observedReportedTotals
    );
  }
);
test(
  "native real SDK permits a seventh final after six tool responses",
  { skip: !available },
  async () => {
    const r = await exercise("limit", { nativeAssistance: true, finalAt: 7 });
    assert.equal(r.transports, 7);
    assert.equal(r.summary.visibleTurns.length, 7);
    assert.equal(r.summary.failureEvents.length, 0);
    assert.equal(r.summary.observedReportedTotals.input, 70);
    assert.equal(r.summary.visibleTurns.at(-1).stopReason, "stop");
  }
);
test(
  "native real SDK preserves sixty-fourth usage before synthetic sixty-fifth rejection",
  { skip: !available },
  async () => {
    const r = await exercise("limit", { nativeAssistance: true });
    assert.equal(r.transports, 64);
    assert.equal(r.controller.requests, 64);
    assert.equal(r.summary.visibleTurns.length, 64);
    assert.equal(r.summary.observedReportedTotals.input, 640);
    assert.equal(r.summary.observedReportedTotals.output, 320);
    assert.equal(r.summary.failureEvents.length, 1);
    assert.equal(r.summary.failureEvents[0].message.usage, null);
  }
);
for (const mode of ["error", "aborted"])
  test(
    "real installed SDK " +
      mode +
      " usage stays unknown without inventing a request",
    { skip: !available },
    async () => {
      const r = await exercise(mode);
      assert.equal(r.transports, 3);
      assert.equal(r.summary.visibleTurns.length, 3);
      assert.equal(r.summary.observedReportedTotals.input, 20);
      assert.equal(r.summary.observedReportedTotals.output, 10);
      assert.equal(r.summary.visibleTurns.at(-1).usage, null);
      assert.equal(r.summary.failureEvents.length, 0);
      assert.equal(r.summary.usageIncomplete, true);
    }
  );
