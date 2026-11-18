// New fixed native policy. The interrupted pilot policy remains unchanged.
const fs = require("node:fs");
const path = require("node:path");
const {
  boundedProcess,
  validateWorkspace,
  PilotSafetyError,
} = require("./qni_pilot_tool");
const ROOT = path.resolve(__dirname, "..");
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
const SHARED_LIBRARIES = Object.freeze([
  "/lib64/ld-linux-x86-64.so.2",
  "/usr/lib/libatomic.so.1",
  "/usr/lib/libbrotlicommon.so.1",
  "/usr/lib/libbrotlidec.so.1",
  "/usr/lib/libbrotlienc.so.1",
  "/usr/lib/libbz2.so.1.0",
  "/usr/lib/libc.so.6",
  "/usr/lib/libcrypto.so.3",
  "/usr/lib/libdl.so.2",
  "/usr/lib/libexpat.so.1",
  "/usr/lib/libffi.so.8",
  "/usr/lib/libgcc_s.so.1",
  "/usr/lib/libgdbm.so.6",
  "/usr/lib/libgdbm_compat.so.4",
  "/usr/lib/liblzma.so.5",
  "/usr/lib/libm.so.6",
  "/usr/lib/libmpdec.so.4",
  "/usr/lib/libncursesw.so.6",
  "/usr/lib/libpanelw.so.6",
  "/usr/lib/libpthread.so.0",
  "/usr/lib/libpython3.14.so.1.0",
  "/usr/lib/libreadline.so.8",
  "/usr/lib/libsqlite3.so.0",
  "/usr/lib/libssl.so.3",
  "/usr/lib/libstdc++.so.6",
  "/usr/lib/libuuid.so.1",
  "/usr/lib/libz.so.1",
  "/usr/lib/libzstd.so.1",
  "/usr/lib64/ld-linux-x86-64.so.2",
]);
const SYMBOLIC_PATHS = Object.freeze({
  python: "/usr/bin/python3.14",
  stdlib: "/usr/lib/python3.14",
  environment: path.join(ROOT, ".python-symbolic"),
  bootstrap: path.join(__dirname, "qni_native_symbolic_bootstrap.py"),
  original: path.join(ROOT, "libexec/qni_symbolic_run.py"),
});
const HELP_SUPPLEMENT =
  "\n[Native profile scope] Unitary circuits only; up to 8 qubits and 256 steps. run supports numeric, symbolic, LaTeX and native symbolic bases (x/y: 1 qubit, bell: 2). Computational-basis symbolic output also supports multiple qubits. expect is numeric: up to 8 explicit Paulis (width <=8), JSON/LaTeX or same-axis correlations K=1..8 within circuit width. No measurement, shots, seed, threshold, named/conditional gates, file/network access or arbitrary code.\n";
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
  // Preserve the old ordinary rejection, including bounded numeric qubit lists.
  if (benignUnsplitRotation([item])) return true;
  if (!/\s/.test(item) || !/^[A-Za-z][A-Za-z-]*$/.test(item.split(/\s+/)[0]))
    return false;
  // Rejection only: never turn captures into argv or evaluate an expression.
  if (
    /[^A-Za-z0-9π .+*\/()=\-]/.test(item) ||
    item.includes("..") ||
    item.includes("//") ||
    item.includes("./") ||
    item.endsWith("/.")
  )
    return false;
  return item.split(/\s+/).every((token) => {
    if (!token.includes("/")) return true;
    let angle = token.replace(/^--[A-Za-z][A-Za-z-]*=/, "");
    const wrapped = /^[A-Za-z][A-Za-z-]*\((.*)\)$/.exec(angle);
    if (wrapped) angle = wrapped[1];
    return (
      !angle.startsWith("/") &&
      !angle.endsWith("/.") &&
      /^(?:[0-9π.+*\/()-]|pi|sqrt|asin|acos|atan)+$/.test(angle)
    );
  });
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
function verificationCommand(args) {
  try {
    validateArguments(args);
    if (
      !["run", "expect"].includes(args[0]) ||
      args.some((x) => ["--help", "-h"].includes(x))
    )
      return null;
    return parseVerification(args);
  } catch {
    return null;
  }
}
// Public readonly closure, exported for the parent's freeze manifest. No runtime-selected Python paths.
function symbolicDependencies() {
  const p = SYMBOLIC_PATHS;
  const maps = SHARED_LIBRARIES.map((source) => ({
    source,
    destination: source,
  }));
  maps.push(
    { source: p.python, destination: p.python },
    { source: "/usr/bin/timeout", destination: "/usr/bin/timeout" }
  );
  for (const name of fs.readdirSync(p.stdlib).sort()) {
    if (
      [
        "site-packages",
        "__pycache__",
        "ensurepip",
        "venv",
        "idlelib",
        "turtledemo",
        "Tools",
      ].includes(name)
    )
      continue;
    maps.push({
      source: path.join(p.stdlib, name),
      destination: path.join(p.stdlib, name),
    });
  }
  maps.push({
    source: path.join(p.environment, "pyvenv.cfg"),
    destination: "/qni/.python-symbolic/pyvenv.cfg",
  });
  for (const name of ["sympy", "mpmath"])
    maps.push({
      source: path.join(p.environment, "lib/python3.14/site-packages", name),
      destination: `/qni/.python-symbolic/lib/python3.14/site-packages/${name}`,
    });
  maps.push(
    { source: p.bootstrap, destination: "/qni/libexec/qni_symbolic_run.py" },
    {
      source: p.original,
      destination: "/qni/libexec/qni_symbolic_run_original.py",
    }
  );
  return maps;
}
function sandboxArguments(runtime, workspace) {
  const a = [
    "--die-with-parent",
    "--new-session",
    "--unshare-all",
    "--clearenv",
    "--proc",
    "/proc",
    "--dev",
    "/dev",
    "--dir",
    "/tmp",
    "--dir",
    "/qni",
    "--dir",
    "/usr/lib",
    "--symlink",
    "usr/lib",
    "/lib",
    "--symlink",
    "usr/lib",
    "/lib64",
    "--symlink",
    "lib",
    "/usr/lib64",
  ];
  const maps = [
    ...symbolicDependencies(),
    { source: process.execPath, destination: "/qni/node" },
    { source: runtime.compiled, destination: "/qni/dist" },
    { source: runtime.modules, destination: "/qni/node_modules" },
    { source: runtime.package, destination: "/qni/package.json" },
  ];
  for (const { source, destination } of maps)
    a.push("--ro-bind", fs.realpathSync(source), destination);
  a.push(
    "--symlink",
    "/usr/bin/python3.14",
    "/qni/.python-symbolic/bin/python",
    "--symlink",
    "python3.14",
    "/usr/bin/python3",
    "--bind",
    validateWorkspace(workspace),
    "/work",
    "--chdir",
    "/work"
  );
  for (const [key, value] of Object.entries({
    PATH: "/usr/bin",
    LANG: "C.UTF-8",
    NODE_OPTIONS: "--max-old-space-size=256",
    PYTHONDONTWRITEBYTECODE: "1",
    PYTHONNOUSERSITE: "1",
    PYTHONSAFEPATH: "1",
  }))
    a.push("--setenv", key, value);
  a.push("--remount-ro", "/");
  return a;
}
function capToolText(text) {
  const chars = Array.from(text);
  const truncated = chars.length > 8000;
  return {
    displayText: truncated
      ? chars.slice(0, 7970).join("") + "\n[tool output truncated]"
      : chars.join(""),
    truncated,
  };
}
function display(result, supplement = "") {
  return {
    ...result,
    ...capToolText(result.stdout + result.stderr + supplement),
  };
}
function argumentResult(message) {
  return display({
    code: 1,
    signal: null,
    reason: null,
    stdout: "",
    stderr: message + "\n",
    elapsedMs: 0,
    observedBytes: 0,
    capturedBytes: 0,
    localProcessEnded: true,
    ownedPidNamespaceEnded: true,
    upstreamBillingStopGuaranteed: false,
    nativeClassification: "ordinary_tool_error",
  });
}
// Watch owned PID namespaces; bwrap's close alone does not confirm asynchronous parent-death cleanup.
function namespaceWatcher(child) {
  const host = fs.readlinkSync("/proc/self/ns/pid"),
    inits = new Map();
  function sample(pid = child.pid) {
    try {
      const ns = fs.readlinkSync(`/proc/${pid}/ns/pid`);
      const status = fs.readFileSync(`/proc/${pid}/status`, "utf8");
      const pids = /^NSpid:\s+(.+)$/m.exec(status)?.[1].trim().split(/\s+/);
      if (ns !== host && pids?.at(-1) === "1") {
        const stat = fs.readFileSync(`/proc/${pid}/stat`, "utf8");
        inits.set(pid, stat.slice(stat.lastIndexOf(")") + 2).split(" ")[19]);
      }
      for (const id of fs
        .readFileSync(`/proc/${pid}/task/${pid}/children`, "utf8")
        .trim()
        .split(/\s+/)
        .filter(Boolean))
        sample(Number(id));
    } catch (e) {
      if (!["ENOENT", "ESRCH"].includes(e.code)) throw e;
    }
  }
  const timer = setInterval(() => {
    try {
      sample();
    } catch {}
  }, 2);
  return async (result) => {
    clearInterval(timer);
    // On ordinary close bwrap has waited for its namespace init. For forced
    // death require the observed namespace PID1 identity to have ended. Linux
    // kills every remaining namespace member when its init dies (including setsid).
    if (!result.reason && !result.signal && [0, 1].includes(result.code))
      return true;
    if (!inits.size) return false;
    for (let attempt = 0; attempt < 100; attempt++) {
      let live = false;
      for (const [pid, start] of inits) {
        try {
          const stat = fs.readFileSync(`/proc/${pid}/stat`, "utf8");
          const fields = stat.slice(stat.lastIndexOf(")") + 2).split(" ");
          if (fields[19] === start && fields[0] !== "Z") live = true;
        } catch (e) {
          if (!["ENOENT", "ESRCH"].includes(e.code)) return false;
        }
      }
      if (!live) return true;
      await new Promise((resolve) => setTimeout(resolve, 10));
    }
    return false;
  };
}
async function runQni(runtime, workspace, args, signal, { deadlineMs } = {}) {
  try {
    validateArguments(args);
  } catch (e) {
    if (e instanceof NativeArgumentError) return argumentResult(e.message);
    throw e;
  }
  validateWorkspace(workspace);
  const remaining = deadlineMs === undefined ? 30000 : deadlineMs - Date.now();
  if (!Number.isFinite(remaining))
    throw new Error("Invalid absolute qni deadline");
  if (remaining <= 0)
    return display({
      ...argumentResult("Operation deadline reached before spawning."),
      reason: "timeout",
      nativeClassification: undefined,
    });
  let sandbox;
  try {
    sandbox = sandboxArguments(runtime, workspace);
  } catch (e) {
    if (e.code === "ENOENT")
      return {
        ...argumentResult(
          "Fixed native runtime dependency missing; stop and repair the runtime."
        ),
        nativeClassification: "tool_unavailable",
      };
    throw e;
  }
  const timeoutMs = Math.min(
    30000,
    deadlineMs === undefined ? 30000 : deadlineMs - Date.now()
  );
  if (timeoutMs <= 0)
    return display({
      ...argumentResult("Operation deadline reached before spawning."),
      reason: "timeout",
      nativeClassification: undefined,
    });
  let confirm;
  const result = await boundedProcess(
    "/usr/bin/bwrap",
    [
      ...sandbox,
      "/usr/bin/timeout",
      "--signal=KILL",
      `${timeoutMs / 1000}s`,
      "/qni/node",
      "/qni/dist/bin/qni.js",
      ...args,
    ],
    {
      timeoutMs,
      maxBytes: 32768,
      signal,
      env: {},
      onSpawn: (child) => {
        confirm = namespaceWatcher(child);
      },
    }
  );
  if (!result.reason && result.code === 137)
    result.reason = "native-os-deadline";
  result.ownedPidNamespaceEnded = await confirm(result);
  validateWorkspace(workspace);
  const operation =
    result.code === 0 && !result.reason ? verificationCommand(args) : null;
  return {
    ...display(
      result,
      args.some((x) => ["--help", "-h"].includes(x)) ? HELP_SUPPLEMENT : ""
    ),
    ...(operation ? { operation } : {}),
  };
}
function classifyTool(result, error, args) {
  if (error) {
    if (error instanceof PilotSafetyError) return "tool_security_violation";
    if (error instanceof NativeArgumentError) return "ordinary_tool_error";
    if (error.code === "ENOENT") return "tool_unavailable";
    return "tool_internal_error";
  }
  if (!result) return "tool_internal_error";
  if (result.reason === "output-limit") return "tool_output_cap";
  if (
    result.localProcessEnded !== true ||
    result.ownedPidNamespaceEnded !== true
  )
    return "tool_internal_error";
  if (result.nativeClassification) return result.nativeClassification;
  if (["timeout", "native-os-deadline"].includes(result.reason))
    return "tool_resource_limit";
  if (result.reason || result.signal) return "tool_internal_error";
  if (
    /^QNI_NATIVE_RESOURCE_(?:MEMORY: fixed Python address-space|CPU: fixed Python CPU) limit reached\s*$/.test(
      result.stderr
    )
  )
    return "tool_resource_limit";
  if (
    /QNI_NATIVE_UNAVAILABLE:|symbolic run requires SymPy runtime/.test(
      result.stderr
    )
  )
    return "tool_unavailable";
  if (
    /^(?:bwrap:|node:|QNI_NATIVE_INTERNAL:)|Traceback \(most recent call last\)|symbolic renderer failed with exit status|ENOMEM|ENOBUFS|EPIPE/m.test(
      result.stderr
    )
  )
    return "tool_internal_error";
  if (result.code === 0) return "tool_success";
  // Unknown native failures pause rather than becoming continuable errors.
  if (
    result.code === 1 &&
    /^(?:unsupported (?:gate|angle|symbolic|initial state|basis|swap|controlled)|invalid (?:angle|initial state|qubit|variable)|unresolved (?:initial state variable|angle variable)|unknown angle function|angle (?:is required|must be|is only)|initial state |variable (?:name|value)|Pauli string |same-axis |symbolic (?:x-basis|y-basis|bell-basis|state exceeds|output exceeds)|circuit.json does not exist|slot (?:is empty|does not exist)|(?:qubit|step|control|target|SWAP) |No value provided|--same-axis-correlations |--basis |--latex |No value provided for required option )/i.test(
      result.stderr
    )
  )
    return "ordinary_tool_error";
  return "tool_internal_error";
}
module.exports = {
  runQni,
  classifyTool,
  verificationCommand,
  validateArguments,
  sandboxArguments,
  symbolicDependencies,
  SYMBOLIC_PATHS,
  SHARED_LIBRARIES,
  HELP_SUPPLEMENT,
  capToolText,
};
