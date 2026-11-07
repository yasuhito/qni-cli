// Fixed benchmark policies. Legacy numeric behavior stays selected by default.
const { runQni, PilotSafetyError } = require("./qni_pilot_tool");

const ORDINARY_VALIDATION = new Set([
  "missing option value",
  "gate denied",
  "option denied",
  "only plain numeric/text operation allowed",
  "invalid qni arguments",
  "invalid Pauli argument",
  "invalid state operation",
  "invalid variable operation",
]);
function knownDiagnostic(text, args) {
  // Full diagnostics only, never arbitrary stderr substring promotion.
  if (!Array.isArray(args)) return false;
  if (
    text === "circuit.json does not exist\n" &&
    ["run", "view", "gate", "rm", "state", "variable", "expect"].includes(
      args[0]
    )
  )
    return true;
  const option = args.findIndex(
    (arg) => arg === "--angle" || arg.startsWith("--angle=")
  );
  if (option < 0) return false;
  const angle =
    args[option] === "--angle" ? args[option + 1] : args[option].slice(8);
  const normalized = String(angle)
    .replaceAll(" ", "")
    .replaceAll("θ", "theta")
    .replace(/(?<=\d)theta/gu, "*theta");
  return (
    new Set([
      "angle is required\n",
      "angle must be finite\n",
      "angle must be finite: division by zero\n",
      "sqrt domain error: argument must be non-negative\n",
      "asin domain error: argument must be in [-1,1]\n",
      "acos domain error: argument must be in [-1,1]\n",
      `invalid angle: ${normalized}\n`,
    ]).has(text) ||
    /^(?:unknown angle function|unresolved angle variable|variable value must be concrete): [A-Za-z_][A-Za-z0-9_]*\n$/.test(
      text
    ) ||
    /^angle expression exceeds (?:4096 characters|256 nodes|depth 64)\n$/.test(
      text
    )
  );
}
function classifyTool(result, error, args) {
  if (error) {
    const r = error.result;
    if (r?.reason === "output-limit") return "tool_output_cap";
    if (r?.reason === "timeout" || r?.code === 124 || r?.signal === "SIGKILL")
      return "tool_timeout";
    if (error instanceof PilotSafetyError && !r) {
      if (ORDINARY_VALIDATION.has(error.message)) return "ordinary_tool_error";
      if (
        [
          "qubit limit",
          "step limit",
          "state width limit",
          "circuit resource limit",
          "circuit file limit",
        ].includes(error.message)
      )
        return "tool_resource_limit";
      return "tool_security_violation";
    }
    return "tool_internal_error";
  }
  if (
    result?.truncated ||
    Array.from((result?.stdout ?? "") + (result?.stderr ?? "")).length > 8000
  )
    return "tool_output_cap";
  if (result?.reason || result?.signal) return "tool_internal_error";
  if (result?.code === 0) return "tool_success";
  if (
    result?.code === 1 &&
    !result.stdout &&
    knownDiagnostic(result.stderr, args)
  )
    return "ordinary_tool_error";
  return "tool_internal_error";
}
function createController({ arm, save, stop, nativeAssistance = false }) {
  let calls = 0,
    requests = 0,
    terminal = null;
  const permitted = new Set();
  function fail(kind) {
    terminal ??= kind;
    stop(terminal);
  }
  return {
    get calls() {
      return calls;
    },
    get requests() {
      return requests;
    },
    get terminal() {
      return terminal;
    },
    fail,
    beforeRequest() {
      if (terminal) throw new Error("paired cell stopped");
      if (requests === (nativeAssistance ? 64 : 6)) {
        fail("turn_limit");
        throw new Error("paired turn limit");
      }
      requests++;
      save({ type: "request", request: requests });
    },
    observeAssistant(message) {
      // Runs at message_end before SDK schema validation / tool execution.
      for (const call of (message.content ?? []).filter(
        (c) => c.type === "toolCall"
      )) {
        calls++;
        save({
          type: "tool_attempt",
          id: call.id,
          name: call.name,
          args: call.arguments,
          calls,
        });
        if (arm !== "qni-assisted" || call.name !== "qni")
          fail("tool_security_violation");
        else if (calls > (nativeAssistance ? 128 : 12)) fail("tool_budget");
        else permitted.add(call.id);
      }
    },
    permit(id) {
      return !terminal && permitted.delete(id);
    },
  };
}
function pairedExtension(pi, { config, controller, save, execute }) {
  const native = config.nativeAssistance ? require("./qni_native_tool") : null;
  execute ??= native?.runQni ?? runQni;
  // The tool definition is read and SHA-checked by the host, not rewritten here.
  pi.registerTool({
    ...config.tool,
    label: "qni",
    executionMode: "sequential",
    defaultActive: config.arm === "qni-assisted",
    async execute(id, params, signal) {
      if (!controller.permit(id)) {
        controller.fail(controller.terminal ?? "tool_security_violation");
        return {
          content: [{ type: "text", text: "Cell stopped." }],
          isError: true,
          terminate: true,
        };
      }
      const started = Date.now();
      let result, error;
      try {
        if (
          !native &&
          Array.isArray(params.args) &&
          params.args.some((arg) => {
            const value =
              typeof arg === "string" ? arg.replace(/^--[a-z]+=/, "") : "";
            return (
              /[\x00-\x1f\x7f]/.test(arg) ||
              /^--(?:file|output|input|url|host|port|proxy|network|session|cwd|config|load|save|export|import|eval|command|script|symbolic)(?:=|$)/.test(
                arg
              ) ||
              value.startsWith("/") ||
              value.startsWith("~/") ||
              value.includes("../") ||
              /[a-z]+:\/\//i.test(value)
            );
          })
        )
          throw new PilotSafetyError("path/network denied");
        result = await execute(
          config.runtime,
          config.workspace,
          params.args,
          signal,
          ...(native ? [{ deadlineMs: config.deadlineMs }] : [])
        );
      } catch (e) {
        error = e;
      }
      // An owner abort (wall/ledger/identity stop) is not a fresh tool fault.
      // Keep that owner's terminal cause rather than promoting its cancellation.
      if (signal?.aborted) {
        save({
          type: "tool_interrupted",
          id,
          result: result ?? error?.result ?? null,
          elapsedMs: Date.now() - started,
        });
        return {
          content: [{ type: "text", text: "Cell interrupted." }],
          details: { interrupted: true },
          isError: true,
          terminate: true,
        };
      }
      let kind = (native?.classifyTool ?? classifyTool)(
          result,
          error,
          params.args
        ),
        verificationSnapshot = null;
      if (
        kind === "tool_success" &&
        config.requiredVerification &&
        result.stdout?.trim()
      ) {
        try {
          verificationSnapshot = require(
            native ? "./qni_native_verification" : "./qni_required_verification"
          ).captureVerification(
            config.workspace,
            params.args,
            ...(native ? [result] : [])
          );
        } catch {
          kind = "tool_internal_error";
        }
      }
      const ordinary =
          kind === "ordinary_tool_error" ||
          (native && kind === "tool_resource_limit"),
        success = kind === "tool_success";
      // Only a trusted ordinary validator diagnostic may be exposed from an exception.
      const rawText =
        result && (ordinary || success)
          ? (native && kind === "tool_resource_limit"
              ? "Operation resource limit reached; choose a smaller check within the remaining cell budget.\n"
              : "") +
            (result.displayText ||
              result.stdout + result.stderr ||
              "(no output)")
          : ordinary
            ? error.message
            : "Cell stopped for a tool failure.";
      const chars = native ? Array.from(rawText) : null;
      const text =
        chars && chars.length > 8000
          ? chars.slice(0, 7970).join("") + "\n[tool output truncated]"
          : rawText;
      save({
        type: "tool_result",
        id,
        kind,
        ...(verificationSnapshot ? { verificationSnapshot } : {}),
        code: result?.code ?? error?.result?.code ?? null,
        result: result ?? error?.result ?? null,
        validationMessage:
          error instanceof PilotSafetyError ? error.message : null,
        text,
        elapsedMs: Date.now() - started,
      });
      if (!ordinary && !success) controller.fail(kind);
      return {
        content: [{ type: "text", text }],
        details: { kind },
        isError: !success,
        terminate: !ordinary && !success,
      };
    },
  });
}
module.exports = pairedExtension;
module.exports.createController = createController;
module.exports.classifyTool = classifyTool;
module.exports.knownDiagnostic = knownDiagnostic;
