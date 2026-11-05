// Test-only wrapper around the approved real Bridge and real SDK/native CLI.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
export default async function (pi) {
  const fixture = JSON.parse(
    fs.readFileSync(".pi/native-fixture.json", "utf8")
  );
  if (fixture.validationOnly !== true) throw new Error("fixture only");
  if (
    crypto
      .createHash("sha256")
      .update(fs.readFileSync(fixture.bridge))
      .digest("hex") !==
    "459a92770980e877e6ab0f742f62b93edba0138ad672ef9855e6f133643b511a"
  )
    throw new Error("unapproved Bridge fixture source");
  const bridge = await import(fixture.bridge);
  const sdk = await import(fixture.sdk);
  const cell = JSON.parse(fs.readFileSync(".pi/pilot-cell.json", "utf8"));
  bridge.__test.setQuery((input) => {
    fs.appendFileSync(
      path.join(cell.artifacts, "native-bridge-options.jsonl"),
      JSON.stringify({
        model: input.options.model,
        effort: input.options.effort,
        nativeTools: input.options.tools,
        mcpServers: Object.keys(input.options.mcpServers ?? {}),
        allowedTools: input.options.allowedTools,
        settingSources: input.options.settingSources,
        strictMcpConfig:
          input.options.extraArgs?.["strict-mcp-config"] === null,
        transport: "real-sdk-native-cli-loopback-only",
      }) + "\n",
      { mode: 0o600 }
    );
    return sdk.query({
      ...input,
      options: {
        ...input.options,
        pathToClaudeCodeExecutable: fixture.native,
        env: {
          ...input.options.env,
          ANTHROPIC_API_KEY: "synthetic-fixture-not-a-secret",
          ANTHROPIC_BASE_URL: fixture.endpoint,
          CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC: "1",
          ENABLE_CLAUDEAI_MCP_SERVERS: "0",
          DISABLE_AUTO_COMPACT: "1",
          MAX_RETRIES: "0",
        },
      },
    });
  });
  return bridge.default(pi);
}
