// Loaded explicitly in each private Pi process. No global installation.
const fs = require("node:fs");
const path = require("node:path");
const { runQni, COMMANDS } = require("./qni_pilot_tool");
module.exports = function pilotExtension(pi) {
  const config = JSON.parse(
    fs.readFileSync(path.join(process.cwd(), ".pi/pilot-cell.json"), "utf8")
  );
  let calls = 0,
    turns = 0;
  const save = (name, value) =>
    fs.appendFileSync(
      path.join(config.artifacts, name),
      JSON.stringify(value) + "\n",
      { mode: 0o600 }
    );
  const stop = (kind) =>
    fs.writeFileSync(
      path.join(config.artifacts, "tool-stop.json"),
      JSON.stringify({ kind, calls, turns }) + "\n",
      { mode: 0o600 }
    );
  pi.registerCommand("qni-pilot-ready", {
    description: "Private pilot startup assertion; never calls a model.",
    handler: async (_args, ctx) => {
      const expected = config.arm === "qni-assisted" ? ["qni"] : [];
      const settings = pi.getSettings();
      if (
        settings.retry?.enabled !== false ||
        settings.compaction?.enabled !== false ||
        settings.retry?.provider?.maxRetries !== 0
      )
        throw new Error("pilot recovery settings not isolated");
      if (
        JSON.stringify(pi.getActiveTools().slice().sort()) !==
          JSON.stringify(expected) ||
        ctx.model?.provider !== config.provider ||
        ctx.model?.id !== config.model ||
        ctx.thinkingLevel !== "high"
      )
        throw new Error("pilot startup identity or tool isolation failed");
    },
  });
  pi.on("turn_start", (event, ctx) => {
    turns = event.turnIndex + 1;
    save("system-prompts.jsonl", {
      turn: turns,
      systemPrompt: ctx.getSystemPrompt?.() ?? null,
    });
    if (turns > 6) {
      stop("visible-turn-limit");
      ctx.abort();
    }
  });
  pi.registerTool({
    name: "qni",
    label: "qni",
    description:
      "Operate only your own quantum circuit. Commands: " +
      COMMANDS.join(", ") +
      '. Pass separate argv strings. Use ["--help"] or ["-h"] for global help, or ["add", "--help"] for command syntax. Help may list other commands; only the Commands list above is permitted. Build CNOT with ["add", "X", "--control", "0", "--qubit", "1", "--step", "0"]. Inspect using ["view"], ["run"], or ["expect", "ZZ"]. Successful add/rm/clear is silent; "(no output)" is normal. Gates such as H may prepare exploratory test states; final JSON must obey the task available_gates. gate reads a cell using --qubit and --step. run is numeric, view is text. expect accepts Pauli strings. No shell/files/network/benchmark/research. At most 8 qubits, 256 steps, 5s and 8000 returned Unicode characters per call.',
    defaultActive: config.arm === "qni-assisted",
    executionMode: "sequential",
    parameters: {
      type: "object",
      properties: {
        args: {
          type: "array",
          items: { type: "string" },
          minItems: 1,
          maxItems: 40,
        },
      },
      required: ["args"],
      additionalProperties: false,
    },
    async execute(id, params, signal, _onUpdate, ctx) {
      const started = Date.now();
      calls++;
      save("tools.jsonl", {
        type: "start",
        id,
        args: params.args,
        calls,
        turns,
        started,
      });
      if (config.arm !== "qni-assisted" || calls > 12) {
        save("tools.jsonl", {
          type: "blocked",
          id,
          calls,
          turns,
          ended: Date.now(),
        });
        stop("tool-limit");
        ctx.abort();
        return {
          content: [{ type: "text", text: "Pilot tool limit reached." }],
          details: { stopped: true },
          isError: true,
          terminate: true,
        };
      }
      try {
        const result = await runQni(
          config.runtime,
          config.workspace,
          params.args,
          signal
        );
        save("tools.jsonl", { type: "end", id, result, ended: Date.now() });
        const terminate = calls === 12 || turns >= 6;
        if (terminate) stop(calls === 12 ? "tool-limit" : "visible-turn-limit");
        return {
          content: [
            { type: "text", text: result.displayText || "(no output)" },
          ],
          details: result,
          isError: result.code !== 0,
          terminate,
        };
      } catch (error) {
        stop("tool-safety-or-execution-error");
        save("tools.jsonl", {
          type: "error",
          id,
          error: error.message,
          result: error.result ?? null,
          ended: Date.now(),
        });
        ctx.abort();
        return {
          content: [
            {
              type: "text",
              text: "Pilot tool stopped for a safety or execution error.",
            },
          ],
          details: { stopped: true },
          isError: true,
          terminate: true,
        };
      }
    },
  });
};
