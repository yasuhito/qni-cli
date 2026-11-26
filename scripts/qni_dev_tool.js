// Validation-only snapshot of qni_native_tool.js at 7122f795. Do not execute tools.
const path = require("node:path");
const { PilotSafetyError } = require("./qni_pilot_tool");
const COMMANDS = [
  "add",
  "rm",
  "clear",
  "gate",
  "state",
  "variable",
  "view",
  "run",
  "expect",
];
const ROTATION_GATES = new Set(["P", "Rx", "Ry", "Rz", "GlobalPhase"]);
const UNITARY_GATES = new Set([
  "H",
  "X",
  "Y",
  "Z",
  "S",
  "S†",
  "T",
  "T†",
  "√X",
  "SWAP",
  ...ROTATION_GATES,
]);
class NativeArgumentError extends Error {}
function ordinary(message) {
  throw new NativeArgumentError(message);
}
function validStep(value) {
  return /^\d+$/.test(value) && Number(value) <= 255;
}
function validQubits(value) {
  return (
    /^\d+(,\d+)*$/.test(value) &&
    value.split(",").length <= 8 &&
    value.split(",").every((qubit) => Number(qubit) <= 7)
  );
}
function benignUnsplitRotation(args) {
  if (args.length !== 1) return false;
  const match = /^add (\S+) --angle=(\S+) --qubit=(\S+) --step=(\S+)$/.exec(
    args[0]
  );
  if (
    !match ||
    !ROTATION_GATES.has(match[1]) ||
    !validQubits(match[3]) ||
    !validStep(match[4])
  )
    return false;
  const angle = match[2];
  // Rejection-only lexical subset of AngleExpression's operators/functions.
  // Do not parse/evaluate the angle or produce executable argv from captures.
  return (
    !angle.startsWith("/") &&
    !angle.includes("..") &&
    !angle.includes("//") &&
    !angle.includes("./") &&
    !angle.endsWith("/.") &&
    /^(?:[0-9π.+*\/()-]|pi|sqrt|asin|acos|atan)+$/.test(angle)
  );
}
function pureAngleToken(item) {
  let angle = item.replace(/^--[A-Za-z][A-Za-z-]*=/, "");
  const wrapped = /^[A-Za-z][A-Za-z-]*\((.*)\)$/.exec(angle);
  if (wrapped) angle = wrapped[1];
  return (
    !angle.startsWith("/") &&
    !/\.\.|\/\/|\.\/|\/\.$/.test(angle) &&
    /^(?:[0-9π.+*\/()-]|pi|sqrt|asin|acos|atan)+$/.test(angle)
  );
}
function benignUnsplitCommand(item) {
  if (!/\s/.test(item) || !/^[A-Za-z][A-Za-z-]*$/.test(item.split(/\s+/)[0]))
    return false;
  // Rejection only: never split into argv, evaluate or execute this item.
  if (
    /\.\.|\/\/|\.\/|[\\~;|&><`]|\$\(|[a-z][a-z0-9+.-]*:\/\/|[\x00-\x1f\x7f-\x9f]/i.test(
      item
    ) ||
    item.endsWith("/.")
  )
    return false;
  return !item
    .split(/[\s,;()="']+/)
    .some((token) => /^[\/~]/.test(token) || token.endsWith("/."));
}
function validateArguments(args) {
  if (
    !Array.isArray(args) ||
    args.length > 40 ||
    args.some(
      (x) =>
        typeof x !== "string" ||
        x.length > 4096 ||
        /[\x00-\x1f\x7f-\x9f]/.test(x)
    )
  )
    ordinary(
      "Use at most 40 text arguments, each <=4096 characters, without control characters."
    );
  if (!args.length) ordinary("Choose a qni command or --help.");
  // No generic path, code, process or network routing reaches the native dispatcher.
  if (
    /^(benchmark|research|sh|bash|zsh|shell|python\d*|node|eval|exec|arbitrarycode|host|read|cat|curl|wget|ls|env|pwd|find|chmod|cp|mv|touch|ssh|nc)$/i.test(
      args[0]
    ) ||
    args.some((x, i) => {
      const m =
        /^--(file|output|input|path|cwd|url|host|port|config|code|eval|exec|require|import)(?:=(.*))?$/i.exec(
          x
        );
      if (!m) return false;
      const value = m[2] ?? args[i + 1];
      if (value === undefined) return false;
      if (/^(?:url|host|port|code|eval|exec|require|import)$/i.test(m[1]))
        return true;
      // A relative output request is unsupported, not an actual host-access attempt.
      return (
        path.isAbsolute(value) ||
        value.startsWith("~") ||
        value.split(/[\\/]/).includes("..") ||
        /^[a-z]+:\/\//i.test(value)
      );
    })
  )
    throw new PilotSafetyError(
      "Forbidden command or host/file/network/code access."
    );
  const old = /[\/\\]/.test(args[0]);
  if (old) {
    if (
      benignUnsplitCommand(args[0]) &&
      args
        .slice(1)
        .every(
          (item) =>
            !/[\/\\~]|\.\./.test(item) ||
            benignUnsplitCommand(item) ||
            pureAngleToken(item)
        )
    )
      ordinary(
        'Pass separate args items, for example ["add", "Ry", "--angle=1/2", "--qubit=0", "--step=0"]; do not put the whole command in one item.'
      );
    throw new PilotSafetyError(
      "Forbidden command or host/file/network/code access."
    );
  }
  if (benignUnsplitRotation(args))
    ordinary(
      'Pass separate args items, for example ["add", "Ry", "--angle=1/2", "--qubit=0", "--step=0"]; do not put the whole command in one item.'
    );
  if (args.length === 1 && ["--help", "-h"].includes(args[0])) return;
  const [command, ...rest] = args;
  if (!COMMANDS.includes(command))
    ordinary("Unknown qni command; use --help for supported commands.");
  if (rest.length === 1 && ["--help", "-h"].includes(rest[0])) return;
  if (rest.some((x) => ["--help", "-h"].includes(x)))
    ordinary("Use --help alone after the command.");
  if (["clear", "view"].includes(command)) {
    if (rest.length) ordinary(`${command} accepts no options in this profile.`);
    return;
  }
  if (command === "run" || command === "expect") {
    parseVerification(args);
    return;
  }
  if (command === "state") {
    if (
      !["set", "show", "clear"].includes(rest[0]) ||
      rest.length !== (rest[0] === "set" ? 2 : 1)
    )
      ordinary("Use state set KET, state show or state clear.");
    for (const m of (rest[1] ?? "").matchAll(/\|([^>]+)>/g))
      if (m[1].length > 8) ordinary("State width must be <=8.");
    return;
  }
  if (command === "variable") {
    if (
      !["set", "unset", "list", "clear"].includes(rest[0]) ||
      rest.length !== { set: 3, unset: 2, list: 1, clear: 1 }[rest[0]] ||
      (rest[1] && !/^[A-Za-z_][A-Za-z0-9_]*$/.test(rest[1]))
    )
      ordinary("Use variable set NAME ANGLE, unset NAME, list or clear.");
    return;
  }
  let i = 0;
  if (command === "add") {
    if (!UNITARY_GATES.has(rest[0]))
      ordinary(
        "Choose a supported unitary gate; use add --help. Measure is outside this profile."
      );
    i++;
  }
  const permitted =
    command === "add"
      ? ["--qubit", "--step", "--control", "--angle"]
      : ["--qubit", "--step"];
  const seen = new Set();
  for (; i < rest.length; i++) {
    const m = /^(--[a-z]+)(?:=(.*))?$/.exec(rest[i]);
    if (!m || !permitted.includes(m[1]) || seen.has(m[1]))
      ordinary(
        "Unsupported or repeated option; use command --help and the profile scope."
      );
    seen.add(m[1]);
    const value = m[2] ?? rest[++i];
    if (value === undefined) ordinary(`${m[1]} requires a value.`);
    if (m[1] === "--step" && !validStep(value))
      ordinary("Step must be 0..255.");
    if (["--qubit", "--control"].includes(m[1]) && !validQubits(value))
      ordinary("Qubit indices must be 0..7 (at most 8 entries).");
  }
}
function parseVerification(args) {
  const [command, ...rest] = args;
  const seen = new Set(),
    observables = [];
  let basis,
    correlationOrder = null;
  for (let i = 0; i < rest.length; i++) {
    const item = rest[i];
    if (command === "expect" && /^[IXYZ]{1,8}$/i.test(item)) {
      observables.push(item.toUpperCase());
      continue;
    }
    const m = /^(--[a-z-]+)(?:=(.*))?$/.exec(item);
    if (!m || seen.has(m[1]))
      ordinary("Unsupported or repeated argument; use command --help.");
    const flag = m[1];
    seen.add(flag);
    const allowed =
      command === "run"
        ? ["--symbolic", "--latex", "--basis"]
        : ["--json", "--latex", "--same-axis-correlations"];
    if (!allowed.includes(flag))
      ordinary(
        flag === "--symbolic"
          ? "expect --symbolic is not implemented. Use run --symbolic, or bind variables for numeric expect."
          : `Unsupported ${flag} in this profile; use command --help and profile scope.`
      );
    if (["--basis", "--same-axis-correlations"].includes(flag)) {
      const value = m[2] ?? rest[++i];
      if (flag === "--basis") {
        if (!["x", "y", "bell"].includes(value))
          ordinary("--basis must be x, y or bell, with --symbolic.");
        basis = value;
      } else {
        if (!/^[1-8]$/.test(value ?? ""))
          ordinary("Correlation order must be 1..8 and within circuit width.");
        correlationOrder = Number(value);
      }
    } else if (m[2] !== undefined) ordinary(`${flag} does not take a value.`);
  }
  if (basis && !seen.has("--symbolic"))
    ordinary("--basis requires --symbolic.");
  if (
    command === "expect" &&
    (observables.length > 8 ||
      (!observables.length && correlationOrder === null))
  )
    ordinary(
      "expect requires 1..8 Paulis of width <=8, or --same-axis-correlations K."
    );
  if (seen.has("--json") && seen.has("--latex"))
    ordinary("--json and --latex cannot be combined.");
  const mode = seen.has("--symbolic") ? "symbolic" : "numeric";
  return {
    command,
    mode,
    outputFormat: seen.has("--latex")
      ? "latex"
      : command === "run"
        ? mode === "symbolic"
          ? "symbolic-ket"
          : "statevector"
        : seen.has("--json")
          ? "json"
          : "plain",
    observables,
    correlationOrder,
  };
}

const messages = Object.freeze({
  "Unknown qni command; use --help for supported commands.":
    'Supported commands: add, rm, clear, gate, state, variable, view, run, expect. Example: ["add","H","--qubit=0","--step=0"].',
  "clear accepts no options in this profile.":
    'One call = one command. ["clear"] takes no arguments. Add a gate in a separate call: ["add","H","--qubit=0","--step=0"].',
  "Choose a supported unitary gate; use add --help. Measure is outside this profile.":
    'Supported gates: H, X, Y, Z, S, S†, T, T†, √X, SWAP, P, Rx, Ry, Rz, GlobalPhase. No measurement. Controlled X example: ["add","X","--control=0","--qubit=1","--step=0"].',
  "Unsupported or repeated option; use command --help and the profile scope.":
    'Use each supported option once. add accepts --qubit, --step, --control, --angle; rm and gate accept --qubit, --step. Example: ["add","H","--qubit=0","--step=0"].',
  "Use state set KET, state show or state clear.":
    'Use state set KET, state show or state clear. Example: ["state","set","|01>"].',
  "Use --help alone after the command.":
    'Put --help alone after a command, with no other arguments. Example: ["add","--help"].',
});
const variants = Object.freeze({
  baseline: Object.freeze({}),
  "messages-v1": messages,
  "expect-check-v1": Object.freeze({}),
  "solve-first-v1": Object.freeze({}),
  "optional-tool-v1": Object.freeze({}),
  "bash-cli-v1": Object.freeze({}),
  "prompt-line-only-v1": Object.freeze({}),
  "tool-decl-only-v1": Object.freeze({}),
  "two-stage-v1": Object.freeze({}),
  "two-stage-check-v1": Object.freeze({}),
  "two-stage-check-required-v1": Object.freeze({}),
  "two-stage-check-required-v2": Object.freeze({}),
});
function makeValidator(variant = "baseline") {
  if (!Object.hasOwn(variants, variant)) throw new Error("Unknown variant");
  return (args) => {
    try {
      // Validate first so aliases can never bypass a safety rejection.
      return validateArguments(args);
    } catch (error) {
      if (!(error instanceof NativeArgumentError) || variant !== "messages-v1")
        throw error;
      if (
        Array.isArray(args) &&
        args[0] === "help" &&
        (args.length === 1 || (args.length === 2 && COMMANDS.includes(args[1])))
      ) {
        return validateArguments(
          args.length === 1 ? ["--help"] : [args[1], "--help"]
        );
      }
      throw new NativeArgumentError(
        variants[variant][error.message] ?? error.message
      );
    }
  };
}
// Decides, without executing anything, how a variant treats one argument array.
// Returns the arguments to hand to the formal tool and, for a rejected input, the
// variant message that replaces the formal one. Safety rejections propagate.
function resolveArguments(variant, args) {
  if (!Object.hasOwn(variants, variant)) throw new Error("Unknown variant");
  try {
    makeValidator("baseline")(args);
    return { args, message: null };
  } catch (error) {
    if (!(error instanceof NativeArgumentError)) throw error;
    if (variant !== "messages-v1") return { args, message: null };
    if (
      Array.isArray(args) &&
      args[0] === "help" &&
      (args.length === 1 || (args.length === 2 && COMMANDS.includes(args[1])))
    )
      return {
        args: args.length === 1 ? ["--help"] : [args[1], "--help"],
        message: null,
      };
    return { args, message: variants[variant][error.message] ?? null };
  }
}
module.exports = { makeValidator, variants, resolveArguments };
