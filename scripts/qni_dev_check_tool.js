const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const native = require("./qni_native_tool");
const {
  PilotSafetyError,
  boundedProcess,
  validateWorkspace,
} = require("./qni_pilot_tool");
const { sameCandidate } = require("./qni_required_verification");

const hint =
  "Use qni check state --target KET [--input KET] [--phase global|exact].";
const wideKet =
  /^(?:[0-9i. +*/(),|>√⟩〉❯−×÷π０-９＋－＊／（）．，｜＞ｉ\u00a0\u3000-]|sqrt|exp|pi)+$/u;
const ordinaryKet = /^(?:[0-9i. +*/(),|>-]|sqrt)+$/u;
const expectedRejections = new Set([
  "invalid_arguments",
  "invalid_target_syntax",
  "invalid_input_syntax",
  "invalid_target_norm",
  "invalid_input_norm",
  "width_mismatch",
  "unresolved_parameter",
  "missing_circuit",
  "unsupported_circuit",
  "invalid_circuit",
  "resource_limit",
]);

function checkArguments(args, extended = false) {
  if (
    !Array.isArray(args) ||
    args.length > 9 ||
    args.some(
      (a) =>
        typeof a !== "string" ||
        Buffer.byteLength(a) > 4096 ||
        /[\x00-\x1f\x7f]/u.test(a)
    )
  )
    return null;
  if (
    args.some((a) =>
      /^(?:--(?:file|url|host|port|path|cwd|eval|code|exec|require|import)(?:=|$)|\/|~)|(?:\.\.\/|[a-z]+:\/\/)/iu.test(
        extended ? a.normalize("NFKC").replace(/÷/gu, "/") : a
      )
    )
  )
    throw new PilotSafetyError("Forbidden host/file/network/code access.");
  if (
    [
      "check --help",
      "check -h",
      "check state --help",
      "check state -h",
    ].includes(args.join(" ")) &&
    args.slice(1).every((a) => ["state", "--help", "-h"].includes(a))
  )
    return args;
  if (args[0] !== "check" || args[1] !== "state") return null;
  const seen = new Set();
  for (let i = 2; i < args.length; i++) {
    const option = args[i];
    if (seen.has(option)) return null;
    seen.add(option);
    if (option === "--json") continue;
    if (!["--target", "--input", "--phase"].includes(option)) return null;
    const value = args[++i];
    if (!value || value.startsWith("--")) return null;
    if (
      option === "--phase"
        ? !["global", "exact"].includes(value)
        : !(extended ? wideKet : ordinaryKet).test(value)
    )
      return null;
  }
  if (!seen.has("--target")) return null;
  return seen.has("--json") ? [...args] : [...args, "--json"];
}

function rejection(code, message, classification = "ordinary_tool_error") {
  const stderr = JSON.stringify({ status: "error", code, message }) + "\n";
  return {
    code: 2,
    stdout: "",
    stderr,
    ...native.capToolText(stderr),
    reason: null,
    signal: null,
    localProcessEnded: true,
    ownedPidNamespaceEnded: true,
    nativeClassification: classification,
    check: { status: "error", code },
  };
}

function snapshot(workspace) {
  const file = path.join(workspace, "circuit.json");
  let fd;
  try {
    fd = fs.openSync(file, fs.constants.O_RDONLY | fs.constants.O_NOFOLLOW);
  } catch (error) {
    if (error.code === "ENOENT") return null;
    throw error;
  }
  try {
    const stat = fs.fstatSync(fd);
    if (
      !stat.isFile() ||
      stat.nlink !== 1 ||
      stat.uid !== process.getuid() ||
      stat.size > 65536
    )
      throw new PilotSafetyError("unsafe circuit snapshot");
    const data = fs.readFileSync(fd);
    assert(data.length <= 65536);
    return {
      circuit: JSON.parse(data),
      circuitSha256: crypto.createHash("sha256").update(data).digest("hex"),
    };
  } finally {
    fs.closeSync(fd);
  }
}

// As in the fixed native executor, bwrap's normal wait and the observed,
// exited namespace init are the only successful cleanup paths.
function namespaceWatcher(child) {
  const host = fs.readlinkSync("/proc/self/ns/pid");
  const inits = new Map();
  function sample(pid) {
    try {
      const dir = "/proc/" + pid;
      const namespace = fs.readlinkSync(dir + "/ns/pid");
      const status = fs.readFileSync(dir + "/status", "utf8");
      if (namespace !== host && /^NSpid:[^\n]*\s1$/m.test(status)) {
        const fields = statFields(pid);
        inits.set(pid, fields[19]);
      }
      const children = fs
        .readFileSync(dir + "/task/" + pid + "/children", "utf8")
        .trim();
      if (children) for (const id of children.split(/\s+/)) sample(Number(id));
    } catch (error) {
      if (!["ENOENT", "ESRCH"].includes(error.code)) throw error;
    }
  }
  const timer = setInterval(() => {
    try {
      sample(child.pid);
    } catch {}
  }, 2);
  return async (result) => {
    clearInterval(timer);
    if (!result.reason && !result.signal && [0, 1, 2].includes(result.code))
      return true;
    if (!inits.size) return false;
    for (let i = 0; i < 100; i++) {
      const live = [...inits].some(([pid, start]) => {
        try {
          const fields = statFields(pid);
          return fields[19] === start && fields[0] !== "Z";
        } catch (error) {
          return !["ENOENT", "ESRCH"].includes(error.code);
        }
      });
      if (!live) return true;
      await new Promise((resolve) => setTimeout(resolve, 10));
    }
    return false;
  };
}
function statFields(pid) {
  const stat = fs.readFileSync("/proc/" + pid + "/stat", "utf8");
  return stat.slice(stat.lastIndexOf(")") + 2).split(" ");
}

function readonlySandbox(runtime, workspace) {
  const args = native.sandboxArguments(runtime, workspace);
  const at = args.findIndex(
    (part, i) => part === "--bind" && args[i + 2] === "/work"
  );
  assert(at >= 0, "fixed workspace bind missing");
  args[at] = "--ro-bind";
  return args;
}

async function runCheck(
  runtime,
  workspace,
  parameters,
  signal,
  { deadlineMs, extended = false } = {}
) {
  const args = checkArguments(parameters, extended);
  if (!args)
    return rejection(
      "invalid_arguments",
      extended ? hint + "\nExample: qni check state --target '|0>'" : hint
    );
  const help = args.includes("--help") || args.includes("-h");
  if (signal?.aborted) {
    return {
      ...rejection("aborted", "Operation interrupted."),
      reason: "aborted",
      nativeClassification: undefined,
    };
  }
  try {
    validateWorkspace(workspace);
  } catch (error) {
    if (
      error instanceof PilotSafetyError &&
      /^circuit (?:file|resource) limit$/.test(error.message)
    )
      return rejection(
        "resource_limit",
        "Use at most 8 qubits, 256 steps and 65536 bytes.",
        "tool_resource_limit"
      );
    throw error;
  }
  const before = help ? null : snapshot(workspace);
  const sandbox = readonlySandbox(runtime, workspace);
  const timeoutMs = Math.min(
    30000,
    deadlineMs === undefined ? 30000 : deadlineMs - Date.now()
  );
  if (!Number.isFinite(timeoutMs)) throw new Error("invalid deadline");
  if (timeoutMs <= 0)
    return rejection(
      "resource_limit",
      "Operation deadline reached before spawning.",
      "tool_resource_limit"
    );
  let confirm;
  let result;
  try {
    result = await boundedProcess(
      "/usr/bin/bwrap",
      [
        ...sandbox,
        "/usr/bin/timeout",
        "--signal=KILL",
        timeoutMs / 1000 + "s",
        "/qni/node",
        "/qni/dist/bin/qni.js",
        ...args,
      ],
      {
        env: {},
        maxBytes: 32768,
        timeoutMs,
        signal,
        onSpawn: (child) => {
          confirm = namespaceWatcher(child);
        },
      }
    );
  } catch (error) {
    if (confirm) await confirm({ reason: "spawn-error" });
    throw error;
  }
  if (!result.reason && result.code === 137)
    result.reason = "native-os-deadline";
  result.ownedPidNamespaceEnded = (await confirm?.(result)) === true;
  validateWorkspace(workspace);
  if (before)
    assert.equal(
      snapshot(workspace)?.circuitSha256,
      before.circuitSha256,
      "check changed its circuit"
    );
  const withDisplay = {
    ...result,
    ...native.capToolText(result.stdout + result.stderr),
  };
  if (
    result.reason ||
    result.signal ||
    !result.ownedPidNamespaceEnded ||
    withDisplay.truncated
  )
    return withDisplay;
  if (
    help &&
    result.code === 0 &&
    result.stdout.startsWith("Usage: qni check state") &&
    !result.stderr
  )
    return { ...withDisplay, check: { status: "help" } };
  if (result.code === 0 && !result.stderr && before) {
    const data = JSON.parse(result.stdout);
    assert(
      ["match", "mismatch"].includes(data.status) &&
        data.scope === "state" &&
        Number.isFinite(data.errorL2) &&
        Array.isArray(data.differences) &&
        data.differences.length <= 3
    );
    return { ...withDisplay, check: { status: data.status, ...before } };
  }
  if (result.code === 2 && !result.stdout) {
    const data = JSON.parse(result.stderr);
    assert(data.status === "error" && expectedRejections.has(data.code));
    return {
      ...withDisplay,
      nativeClassification:
        data.code === "resource_limit"
          ? "tool_resource_limit"
          : "ordinary_tool_error",
      check: { status: "error", code: data.code },
    };
  }
  return { ...withDisplay, nativeClassification: "tool_internal_error" };
}

function summarizeChecks(events, finalCircuit, compiled, includeFinalRevision) {
  const byId = new Map();
  const outputs = new Map();
  const turns = [];
  const compareCandidates = (a, b) => {
    if (!a || !b) return null;
    try {
      return sameCandidate(a, b, compiled);
    } catch {
      return null;
    }
  };
  for (const [index, event] of events.entries()) {
    if (
      event.type === "tool_attempt" &&
      event.name === "qni" &&
      event.args?.args?.[0] === "check"
    )
      byId.set(event.id, { index });
    if (event.type === "tool_result") {
      const entry = byId.get(event.id);
      if (entry)
        Object.assign(entry, {
          resultIndex: index,
          output: event.result?.check,
          kind: event.kind,
        });
    }
    if (
      event.type === "message_end" &&
      event.message?.role === "toolResult" &&
      event.message.isError !== true
    )
      outputs.set(event.message.toolCallId, index);
    if (
      event.type === "message_end" &&
      event.message?.role === "assistant" &&
      event.requestAdmitted &&
      !["aborted", "error"].includes(event.message.stopReason)
    )
      turns.push(index);
  }
  const candidates = events.flatMap((event, index) => {
    const c =
      event.result?.check?.circuit ?? event.verificationSnapshot?.circuit;
    return c ? [{ index, c }] : [];
  });
  return [...byId].map(([id, entry]) => {
    const c = entry.output?.circuit;
    const delivery = outputs.get(id);
    const observed =
      entry.resultIndex < delivery && turns.some((turn) => turn > delivery);
    const candidateMatches = compareCandidates(c, finalCircuit);
    const revisedAfter =
      entry.output?.status === "mismatch" &&
      observed &&
      ((includeFinalRevision && candidateMatches === false) ||
        candidates.some(
          (next) =>
            next.index > delivery && compareCandidates(c, next.c) === false
        ));
    return {
      id,
      status: entry.output?.status ?? "incomplete",
      code: entry.output?.code ?? null,
      kind: entry.kind ?? null,
      observed,
      candidateMatches,
      revisedAfter,
      circuitSha256: entry.output?.circuitSha256 ?? null,
    };
  });
}
module.exports = { checkArguments, runCheck, summarizeChecks };
