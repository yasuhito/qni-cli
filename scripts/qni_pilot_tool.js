const fs = require("node:fs");
const path = require("node:path");
const { spawn } = require("node:child_process");
const { StringDecoder } = require("node:string_decoder");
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
class PilotSafetyError extends Error {
  constructor(message) {
    super(message);
    this.name = "PilotSafetyError";
  }
}
function validateArguments(args) {
  if (
    !Array.isArray(args) ||
    args.length < 1 ||
    args.length > 40 ||
    args.some(
      (x) =>
        typeof x !== "string" ||
        x.length > 4096 ||
        /[\x00-\x1f\x7f-\x9f]/.test(x)
    )
  )
    throw new PilotSafetyError("invalid qni arguments");
  if (args.length === 1 && ["--help", "-h"].includes(args[0])) return;
  const [command, ...rest] = args;
  if (!COMMANDS.includes(command))
    throw new PilotSafetyError("qni command denied");
  if (rest.length === 1 && ["--help", "-h"].includes(rest[0])) return;
  if (["run", "view", "clear"].includes(command)) {
    if (rest.length)
      throw new PilotSafetyError("only plain numeric/text operation allowed");
    return;
  }
  if (command === "expect") {
    if (
      !rest.length ||
      rest.length > 8 ||
      rest.some((x) => !/^--json$|^[IXYZ]{1,8}$/.test(x))
    )
      throw new PilotSafetyError("invalid Pauli argument");
    return;
  }
  if (command === "state") {
    if (
      !["set", "show", "clear"].includes(rest[0]) ||
      rest.length !== (rest[0] === "set" ? 2 : 1)
    )
      throw new PilotSafetyError("invalid state operation");
    for (const m of (rest[1] ?? "").matchAll(/\|([^>]+)>/g))
      if (m[1].length > 8) throw new PilotSafetyError("state width limit");
    return;
  }
  if (command === "variable") {
    const [op, name] = rest;
    if (
      !["set", "unset", "list", "clear"].includes(op) ||
      rest.length !== { set: 3, unset: 2, list: 1, clear: 1 }[op] ||
      (name && !/^[A-Za-z_][A-Za-z0-9_]*$/.test(name))
    )
      throw new PilotSafetyError("invalid variable operation");
    return;
  }
  let i = 0;
  if (command === "add") {
    if (
      !/^(?:H|X|Y|Z|S|S†|T|T†|√X|P|Rx|Ry|Rz|GlobalPhase|SWAP)$/.test(
        rest[0] ?? ""
      )
    )
      throw new PilotSafetyError("gate denied");
    i++;
  }
  const permitted =
    command === "add"
      ? ["--qubit", "--step", "--control", "--angle"]
      : ["--qubit", "--step"];
  const seen = new Set();
  for (; i < rest.length; i++) {
    const match = /^(--[a-z]+)(?:=(.*))?$/.exec(rest[i]);
    if (!match || !permitted.includes(match[1]) || seen.has(match[1]))
      throw new PilotSafetyError("option denied");
    seen.add(match[1]);
    const value = match[2] ?? rest[++i];
    if (value === undefined) throw new PilotSafetyError("missing option value");
    if (match[1] === "--step" && (!/^\d+$/.test(value) || Number(value) > 255))
      throw new PilotSafetyError("step limit");
    if (
      ["--qubit", "--control"].includes(match[1]) &&
      (!/^\d+(,\d+)*$/.test(value) ||
        value.split(",").some((x) => Number(x) > 7) ||
        value.split(",").length > 8)
    )
      throw new PilotSafetyError("qubit limit");
  }
}
function validateWorkspace(workspace) {
  const real = fs.realpathSync(workspace);
  if (real !== path.resolve(workspace))
    throw new PilotSafetyError("workspace symlink denied");
  for (const entry of fs.readdirSync(real, { withFileTypes: true })) {
    if (entry.isSymbolicLink())
      throw new PilotSafetyError("workspace symlink denied");
    if (entry.name === "circuit.json" && !entry.isFile())
      throw new PilotSafetyError("invalid circuit file");
  }
  const circuit = path.join(real, "circuit.json");
  if (fs.existsSync(circuit)) {
    const s = fs.statSync(circuit);
    if (s.size > 65536 || s.nlink !== 1)
      throw new PilotSafetyError("circuit file limit");
    const c = JSON.parse(fs.readFileSync(circuit));
    if (
      !Number.isInteger(c.qubits) ||
      c.qubits < 0 ||
      c.qubits > 8 ||
      !Array.isArray(c.cols) ||
      c.cols.length > 256 ||
      c.cols.some((col) => !Array.isArray(col) || col.length > 8)
    )
      throw new PilotSafetyError("circuit resource limit");
  }
  return real;
}
function sandboxArguments(runtime, workspace) {
  return [
    "--die-with-parent",
    "--new-session",
    "--unshare-all",
    "--clearenv",
    "--ro-bind",
    "/usr",
    "/usr",
    "--ro-bind",
    "/lib",
    "/lib",
    "--ro-bind",
    "/lib64",
    "/lib64",
    "--proc",
    "/proc",
    "--dev",
    "/dev",
    "--dir",
    "/tmp",
    "--dir",
    "/qni",
    "--ro-bind",
    process.execPath,
    "/qni/node",
    "--ro-bind",
    fs.realpathSync(runtime.compiled),
    "/qni/dist",
    "--ro-bind",
    fs.realpathSync(runtime.modules),
    "/qni/node_modules",
    "--ro-bind",
    fs.realpathSync(runtime.package),
    "/qni/package.json",
    "--bind",
    validateWorkspace(workspace),
    "/work",
    "--chdir",
    "/work",
    "--setenv",
    "PATH",
    "/usr/bin:/bin",
    "--setenv",
    "HOME",
    "/tmp",
    "--setenv",
    "LANG",
    "C.UTF-8",
    "--setenv",
    "NODE_OPTIONS",
    "--max-old-space-size=256",
    "--remount-ro",
    "/",
  ];
}
function boundedProcess(
  executable,
  args,
  {
    cwd,
    env,
    timeoutMs,
    maxBytes = 32768,
    signal,
    onChunk,
    onSpawn,
    onStop,
    lifetime,
    input = false,
  } = {}
) {
  return new Promise((resolve, reject) => {
    const started = performance.now();
    const guardedArgs = lifetime
      ? require("./qni_pilot_lifetime").lifetimeArguments(executable, args, {
          ...lifetime,
          cwd: cwd ?? process.cwd(),
          env: env ?? {},
          timeoutMs: Math.min(timeoutMs, lifetime.deadlineMs ?? timeoutMs),
        })
      : args;
    const child = spawn(lifetime ? "/usr/bin/bwrap" : executable, guardedArgs, {
      cwd,
      env,
      stdio: [input ? "pipe" : "ignore", "pipe", "pipe"],
      detached: true,
    });
    let stdout = "",
      stderr = "",
      bytes = 0,
      storedBytes = 0,
      reason = null,
      killTimer;
    const decoders = {
      stdout: new StringDecoder("utf8"),
      stderr: new StringDecoder("utf8"),
    };
    const terminate = (why) => {
      if (reason) return;
      reason = why;
      try {
        onStop?.(why);
      } catch {
        reason = why + ":stop-observer-error";
      }
      try {
        process.kill(-child.pid, "SIGTERM");
      } catch {}
      killTimer = setTimeout(() => {
        try {
          process.kill(-child.pid, "SIGKILL");
        } catch {}
      }, 100);
    };
    const ownerSignal = () => terminate("owner-signal");
    process.once("SIGTERM", ownerSignal);
    process.once("SIGINT", ownerSignal);
    const timer = setTimeout(() => terminate("timeout"), timeoutMs);
    const abort = () => terminate("aborted");
    if (signal) {
      signal.addEventListener("abort", abort, { once: true });
      if (signal.aborted) abort();
    }
    const capture = (stream) => (chunk) => {
      bytes += chunk.length;
      if (bytes > maxBytes) terminate("output-limit");
      try {
        if (onChunk) onChunk(stream, chunk);
      } catch {
        terminate("observer-error");
      }
      const remaining = Math.max(0, maxBytes - storedBytes);
      storedBytes += Math.min(remaining, chunk.length);
      if (stream === "stdout")
        stdout += decoders.stdout.write(chunk.subarray(0, remaining));
      else stderr += decoders.stderr.write(chunk.subarray(0, remaining));
    };
    child.stdout.on("data", capture("stdout"));
    child.stderr.on("data", capture("stderr"));
    child.stdin?.on("error", () => terminate("stdin-error"));
    child.on("error", (error) => {
      process.removeListener("SIGTERM", ownerSignal);
      process.removeListener("SIGINT", ownerSignal);
      clearTimeout(timer);
      clearTimeout(killTimer);
      signal?.removeEventListener("abort", abort);
      reject(error);
    });
    child.on("close", (code, signalName) => {
      process.removeListener("SIGTERM", ownerSignal);
      process.removeListener("SIGINT", ownerSignal);
      clearTimeout(timer);
      clearTimeout(killTimer);
      signal?.removeEventListener("abort", abort);
      stdout += decoders.stdout.end();
      stderr += decoders.stderr.end();
      try {
        process.kill(-child.pid, "SIGKILL");
      } catch {}
      if (lifetime && !reason && [124, 137].includes(code))
        reason = "os-lifetime-limit";
      resolve({
        code,
        signal: signalName,
        reason,
        stdout,
        stderr,
        elapsedMs: Math.round(performance.now() - started),
        observedBytes: bytes,
        capturedBytes: storedBytes,
        localProcessEnded: true,
        ownedPidNamespaceEnded: Boolean(lifetime),
        upstreamBillingStopGuaranteed: false,
      });
    });
    try {
      onSpawn?.(child);
    } catch {
      terminate("startup-observer-error");
    }
  });
}
async function runQni(runtime, workspace, args, signal) {
  validateArguments(args);
  const result = await boundedProcess(
    "/usr/bin/bwrap",
    [
      ...sandboxArguments(runtime, workspace),
      "/usr/bin/timeout",
      "--signal=KILL",
      "--kill-after=1s",
      "5s",
      "/qni/node",
      "/qni/dist/bin/qni.js",
      ...args,
    ],
    {
      timeoutMs: 5000,
      maxBytes: 32768,
      signal,
      env: { PATH: "/usr/bin:/bin", LANG: "C.UTF-8" },
    }
  );
  if (
    result.reason ||
    result.signal ||
    ![0, 1].includes(result.code) ||
    /^(?:bwrap:|node:|\/qni\/(?:node:|dist\/|node_modules\/))/m.test(
      result.stderr
    )
  )
    throw Object.assign(new PilotSafetyError("qni sandbox execution stopped"), {
      result,
    });
  validateWorkspace(workspace);
  const chars = Array.from(result.stdout + result.stderr),
    truncated = chars.length > 8000;
  return {
    ...result,
    displayText: truncated
      ? chars.slice(0, 7970).join("") + "\n[tool output truncated]"
      : chars.join(""),
    truncated,
  };
}
module.exports = {
  COMMANDS,
  PilotSafetyError,
  validateArguments,
  validateWorkspace,
  sandboxArguments,
  boundedProcess,
  runQni,
};
