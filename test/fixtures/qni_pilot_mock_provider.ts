// Explicit, request-free integration fixture only. Never loaded by live runner.
import {
  createAssistantMessageEventStream,
  getCurrentTools,
} from "@earendil-works/pi-ai";
export default function (pi) {
  let serial = 0;
  pi.registerProvider("openai-codex", {
    api: "openai-codex-responses",
    apiKey: "request-free-fixture-not-a-secret",
    baseUrl: "https://chatgpt.com/backend-api",
    models: ["gpt-6-luna", "gpt-6.1-sol"].map((id) => ({
      id,
      name: id,
      reasoning: true,
      input: ["text"],
      cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
      contextWindow: 200000,
      maxTokens: 16000,
    })),
    streamSimple(model, context) {
      const stream = createAssistantMessageEventStream();
      queueMicrotask(() => {
        const toolAvailable = getCurrentTools(context.messages).some(
          (t) => t.name === "qni"
        );
        const toolUsed =
          process.env.QNI_PILOT_FIXTURE_LOOP === "1"
            ? false
            : context.messages.some((m) => m.role === "toolResult");
        const block =
          toolAvailable && !toolUsed
            ? {
                type: "toolCall",
                id: "request-free-qni-call-" + ++serial,
                name: "qni",
                arguments: {
                  args: ["add", "H", "--qubit", "0", "--step", "0"],
                },
              }
            : { type: "text", text: '{"operations":[]}' };
        const message = {
          role: "assistant",
          provider: model.provider,
          model: model.id,
          api: model.api,
          content: [block],
          usage: {
            input: 10,
            output: 5,
            cacheRead: 2,
            cacheWrite: 1,
            totalTokens: 18,
            cost: {
              input: 0,
              output: 0,
              cacheRead: 0,
              cacheWrite: 0,
              total: 0,
            },
          },
          stopReason: block.type === "toolCall" ? "toolUse" : "stop",
          timestamp: Date.now(),
        };
        stream.push({ type: "start", partial: message });
        if (block.type === "toolCall")
          stream.push({
            type: "toolcall_end",
            contentIndex: 0,
            toolCall: block,
            partial: message,
          });
        else
          stream.push({
            type: "text_end",
            contentIndex: 0,
            content: block.text,
            partial: message,
          });
        stream.push({ type: "done", reason: message.stopReason, message });
        stream.end();
      });
      return stream;
    },
  });
}
