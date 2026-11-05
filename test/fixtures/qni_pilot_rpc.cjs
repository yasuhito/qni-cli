// Request-free Pi RPC double. Not a model and never accepted by the live CLI.
const fs = require("node:fs"),
  path = require("node:path"),
  { StringDecoder } = require("node:string_decoder");
if (process.argv.includes("--version")) {
  console.log("1.5.0");
  process.exit(0);
}
const extension = path.resolve(
  __dirname,
  "../../scripts/qni_pilot_extension.js"
);
const mode = process.argv[2],
  c = JSON.parse(fs.readFileSync(".pi/pilot-cell.json")),
  handlers = {},
  commands = {},
  tools = {};
if (mode === "home-canary")
  fs.writeFileSync(
    path.join(process.env.HOME, "auth-canary.json"),
    "SYNTHETIC_CANARY_NOT_RETAINED",
    { mode: 0o600 }
  );
const pi = {
  on(n, h) {
    handlers[n] = h;
  },
  registerCommand(n, d) {
    commands[n] = d;
  },
  registerTool(d) {
    tools[d.name] = d;
  },
  getActiveTools() {
    return c.arm === "qni-assisted" ? ["qni"] : [];
  },
  getSettings() {
    return JSON.parse(fs.readFileSync(".pi/settings.json"));
  },
};
require(extension)(pi);
const ctx = {
  model: { provider: c.provider, id: c.model },
  thinkingLevel: "high",
  abort() {},
};
const emit = (x) => process.stdout.write(JSON.stringify(x) + "\n");
let buffer = "";
const decoder = new StringDecoder("utf8");
async function handle(x) {
  const reply = (data) =>
    emit({ type: "response", command: x.type, id: x.id, success: true, data });
  if (x.type === "get_commands" && mode === "burst") {
    const response = (id, data) => ({
      type: "response",
      id,
      success: true,
      data,
    });
    const frames = [
      response("commands", {
        commands: [
          {
            name: "qni-pilot-ready",
            source: "extension",
            sourceInfo: { path: extension },
          },
        ],
      }),
      response("unrequested", {}),
      response("state", {
        model: {
          provider: c.provider,
          id: c.model,
          baseUrl: "https://chatgpt.com/backend-api",
          api: "openai-codex-responses",
        },
        thinkingLevel: "high",
        autoCompactionEnabled: false,
      }),
      response("ready", { disposition: "handled" }),
      {
        type: "message_end",
        message: {
          role: "assistant",
          provider: c.provider,
          model: c.model,
          content: [{ type: "text", text: "synthetic late event" }],
          stopReason: "aborted",
          usage: { input: 7, output: 3, cacheRead: 0, cacheWrite: 0 },
        },
      },
    ];
    process.stdout.write(frames.map(JSON.stringify).join("\n") + "\n");
    return;
  }
  if (x.type === "get_commands")
    return reply({
      commands:
        mode === "missing"
          ? []
          : [
              {
                name: "qni-pilot-ready",
                source: "extension",
                sourceInfo: { path: extension },
              },
            ],
    });
  if (x.type === "get_state")
    return reply({
      model: {
        provider: c.provider,
        id: mode === "wrong" ? "wrong-model" : c.model,
        baseUrl:
          mode === "endpoint"
            ? "https://invalid.example"
            : c.provider === "openai-codex"
              ? "https://chatgpt.com/backend-api"
              : "claude-bridge",
        api:
          c.provider === "openai-codex"
            ? "openai-codex-responses"
            : "claude-bridge",
      },
      thinkingLevel: "high",
      autoCompactionEnabled: false,
    });
  if (x.message === "/qni-pilot-ready") {
    await commands["qni-pilot-ready"].handler("", ctx);
    reply({ disposition: "handled" });
    if (mode === "duplicate") reply({ disposition: "handled" });
    return;
  }
  fs.writeFileSync(path.join(c.artifacts, "ordinary-prompt-sent"), "yes");
  if (mode === "timeout") return;
  reply({ disposition: "started" });
  handlers.turn_start({ turnIndex: 0 }, ctx);
  if (c.arm === "qni-assisted")
    await tools.qni.execute(
      "fixture-call",
      { args: ["add", "H", "--qubit", "0", "--step", "0"] },
      undefined,
      undefined,
      ctx
    );
  if (mode === "recovery") return emit({ type: "auto_retry_start" });
  if (mode === "malformed") {
    process.stdout.write("not-json\n");
    return;
  }
  if (mode === "ui")
    return emit({ type: "extension_ui_request", method: "confirm" });
  const m = {
    role: "assistant",
    provider: c.provider,
    model: mode === "response-wrong" ? "wrong-model" : c.model,
    stopReason: mode === "error" ? "error" : "stop",
    content: [{ type: "text", text: '{"operations":[]}' }],
    usage:
      mode === "missing-usage"
        ? undefined
        : { input: 10, output: 5, cacheRead: 2, cacheWrite: 1 },
  };
  emit({ type: "message_end", message: m });
  emit({ type: "agent_end", messages: [m] });
  emit({ type: "agent_settled", aborted: false });
}
process.stdin.on("data", (chunk) => {
  buffer += decoder.write(chunk);
  let n;
  while ((n = buffer.indexOf("\n")) >= 0) {
    const x = JSON.parse(buffer.slice(0, n));
    buffer = buffer.slice(n + 1);
    handle(x).catch((e) => {
      emit({
        type: "response",
        id: x.id,
        command: x.type,
        success: false,
        error: e.message,
      });
    });
  }
});
