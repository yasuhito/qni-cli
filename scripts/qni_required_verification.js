// Workflow evidence only. Never reads reference answers or calls a model.
const fs = require("node:fs"),
  path = require("node:path"),
  crypto = require("node:crypto"),
  assert = require("node:assert/strict");
const hash = (x) => crypto.createHash("sha256").update(x).digest("hex");
function numericCommand(args) {
  try {
    require("./qni_pilot_tool").validateArguments(args);
  } catch {
    return null;
  }
  if (args[0] === "run" && args.length === 1)
    return { command: "run", observables: [], outputFormat: "statevector" };
  if (args[0] !== "expect") return null;
  const observables = args.slice(1).filter((x) => x !== "--json");
  if (!observables.length || observables.some((x) => !/^[IXYZ]{1,8}$/.test(x)))
    return null;
  return {
    command: "expect",
    observables,
    outputFormat: args.includes("--json") ? "json" : "plain",
  };
}
function numericOutput(snapshot, stdout) {
  const command = numericCommand(snapshot.args);
  if (!command || command.command !== snapshot.command || !stdout?.trim())
    return false;
  if (command.command === "run") return true;
  if (command.outputFormat === "json") {
    let data;
    try {
      data = JSON.parse(stdout);
    } catch {
      return false;
    }
    return (
      Array.isArray(data?.expectations) &&
      data.expectations.length === command.observables.length &&
      data.expectations.every(
        (e, i) =>
          e?.pauli === command.observables[i] &&
          typeof e.value === "number" &&
          Number.isFinite(e.value)
      )
    );
  }
  const lines = stdout.trim().split(/\r?\n/);
  return (
    lines.length === command.observables.length &&
    lines.every((line, i) => {
      const prefix = command.observables[i] + "=";
      const value = line.slice(prefix.length);
      return (
        line.startsWith(prefix) &&
        /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(value) &&
        Number.isFinite(Number(value))
      );
    })
  );
}
function toolText(content) {
  return Array.isArray(content)
    ? content
        .filter((c) => c?.type === "text" && typeof c.text === "string")
        .map((c) => c.text)
        .join("")
    : typeof content === "string"
      ? content
      : "";
}
function captureVerification(workspace, args) {
  const numeric = numericCommand(args);
  if (!numeric) return null;
  const file = path.join(workspace, "circuit.json"),
    s = fs.lstatSync(file);
  assert(
    s.isFile() &&
      !s.isSymbolicLink() &&
      s.uid === process.getuid() &&
      s.size <= 65536,
    "verification snapshot unsafe"
  );
  const bytes = fs.readFileSync(file),
    circuit = JSON.parse(bytes);
  assert(
    Array.isArray(circuit.cols) &&
      circuit.cols.length <= 256 &&
      circuit.qubits <= 8
  );
  return {
    ...numeric,
    args,
    circuit,
    circuitSha256: hash(bytes),
    source: "owned circuit after successful native numeric command",
  };
}
function traces(circuit, compiled, maxSteps = 256) {
  const { AngleExpression } = require(
    path.join(compiled, "angle_expression.js")
  );
  assert(Array.isArray(circuit.cols) && circuit.cols.length <= maxSteps);
  const out = Array.from({ length: 8 }, () => []);
  for (const col of circuit.cols) {
    assert(Array.isArray(col) && col.length <= 8);
    const controls = [],
      swaps = [];
    col.forEach((x, i) => {
      if (x === "•") controls.push(i);
      if (x === "Swap") swaps.push(i);
    });
    const ops = [];
    if (swaps.length) {
      assert.equal(swaps.length, 2);
      ops.push({ gate: "Swap", controls, targets: swaps });
    }
    col.forEach((value, i) => {
      if (value === 1 || value === "•" || value === "Swap") return;
      assert.equal(typeof value, "string");
      const m = /^([^()]+)\((.*)\)$/.exec(value);
      const op = { gate: m ? m[1] : value, controls, targets: [i] };
      if (m)
        op.angle = new AngleExpression(m[2]).radians(circuit.variables ?? {});
      ops.push(op);
    });
    for (const op of ops)
      for (const q of [...op.controls, ...op.targets]) out[q].push(op);
  }
  return out;
}
function sameCandidate(a, b, compiled) {
  const x = traces(a, compiled),
    y = traces(b, compiled, 2048);
  return x.every(
    (trace, q) =>
      trace.length === y[q].length &&
      trace.every((op, i) => {
        const other = y[q][i];
        return (
          op.gate === other.gate &&
          JSON.stringify(op.controls) === JSON.stringify(other.controls) &&
          JSON.stringify(op.targets) === JSON.stringify(other.targets) &&
          (op.angle === undefined
            ? other.angle === undefined
            : Number.isFinite(other.angle) &&
              Math.abs(op.angle - other.angle) <= 1e-12)
        );
      })
  );
}
function reconstructFinal({ finalText, availableGates, compiled, artifacts }) {
  if (Buffer.byteLength(finalText) > 65536) return null;
  let parsed;
  try {
    parsed = JSON.parse(finalText);
  } catch {
    return null;
  }
  if (!Array.isArray(parsed?.operations) || parsed.operations.length > 2048)
    return null;
  for (const op of parsed.operations) {
    if (!op || typeof op !== "object") return null;
    for (const key of ["controls", "targets"])
      if (
        op[key] !== undefined &&
        (!Array.isArray(op[key]) ||
          op[key].some((q) => !Number.isInteger(q) || q < 0 || q >= 8))
      )
        return null;
  }
  let submission;
  try {
    submission = require(
      path.join(
        compiled,
        "evaluation_runner/neutral_circuit_json_submission.js"
      )
    ).convertNeutralCircuitJsonToQniSubmission({
      availableGates,
      submissionText: finalText,
    });
  } catch {
    return null;
  }
  if (submission.trim() === "") return null;
  const lines = submission.trim().split("\n");
  if (lines.length > 2049) return null;
  const dir = path.join(artifacts, "required-final-candidate");
  fs.mkdirSync(dir, { mode: 0o700 });
  const { splitCommandLine } = require(
      path.join(compiled, "qni_command_line.js")
    ),
    { runAddCommand } = require(path.join(compiled, "commands/add_command.js"));
  for (const line of lines) {
    const [qni, command, ...args] = splitCommandLine(line);
    assert.equal(qni, "qni");
    if (command === "clear") {
      assert.equal(args.length, 0);
      continue;
    }
    assert.equal(
      command,
      "add",
      "converter may only produce gate construction"
    );
    const code = runAddCommand(["add", ...args], {
      cwd: dir,
      env: {},
      projectRoot: path.dirname(compiled),
    });
    if (code !== 0) return null;
  }
  const file = path.join(dir, "circuit.json");
  return fs.existsSync(file)
    ? JSON.parse(fs.readFileSync(file))
    : { qubits: 0, cols: [] };
}
function inputLabel(circuit) {
  const state = circuit.initial_state;
  if (state === undefined || state === null) return "default-zero";
  if (state?.format === "ket_sum_v1" && Array.isArray(state.terms))
    return state.terms.some(
      (t) => typeof t.basis === "string" && !/^0+$/.test(t.basis)
    )
      ? "includes-nonzero-basis"
      : "zero-support-only";
  return "unknown";
}
function verifyRequired({
  events,
  finalText,
  availableGates,
  compiled,
  artifacts,
}) {
  const attempts = new Map(),
    checks = [];
  let construction = false,
    lastAssistant = -1;
  for (let i = 0; i < events.length; i++) {
    const e = events[i];
    if (
      e.type === "message_end" &&
      e.message?.role === "assistant" &&
      e.requestAdmitted !== false
    )
      lastAssistant = i;
    if (e.type === "tool_attempt") attempts.set(e.id, e.args?.args ?? e.args);
    if (e.type !== "tool_result" || e.kind !== "tool_success") continue;
    const args = attempts.get(e.id) ?? [];
    if (["add", "state", "variable"].includes(args[0])) construction = true;
    if (args[0] === "clear") construction = false;
    const s = e.verificationSnapshot;
    if (
      !s ||
      !construction ||
      !e.result ||
      e.result.code !== 0 ||
      e.result.reason ||
      e.result.signal ||
      !numericOutput(s, e.result.stdout)
    )
      continue;
    const feedback = events.findIndex(
      (v, j) =>
        j > i &&
        v.type === "message_end" &&
        v.message?.role === "toolResult" &&
        v.message.toolCallId === e.id &&
        toolText(v.message.content).includes(e.result.stdout.trim())
    );
    checks.push({
      event: i,
      feedback,
      toolCallId: e.id,
      snapshot: s,
      numericOutput: e.result.stdout,
      input: inputLabel(s.circuit),
      observables: numericCommand(s.args).observables,
      outputFormat: numericCommand(s.args).outputFormat,
    });
  }
  const delivered = checks.filter(
    (x) => x.feedback > x.event && x.feedback < lastAssistant
  );
  if (!events.some((e) => e.type === "tool_attempt"))
    return {
      compliant: false,
      status: "unused",
      checks: [],
      meaningfulness: { assessed: false, generalInputProof: false },
    };
  if (!construction && !checks.length)
    return {
      compliant: false,
      status: "no-candidate-construction",
      checks: [],
      meaningfulness: { assessed: false, generalInputProof: false },
    };
  if (!delivered.length)
    return {
      compliant: false,
      status: checks.length
        ? "output-not-observed-before-final"
        : "no-real-numeric-output",
      checks: [],
      meaningfulness: { assessed: false, generalInputProof: false },
    };
  const finalCircuit = reconstructFinal({
    finalText,
    availableGates,
    compiled,
    artifacts,
  });
  const matched = finalCircuit
    ? delivered.filter((x) =>
        sameCandidate(x.snapshot.circuit, finalCircuit, compiled)
      )
    : [];
  const detail = delivered.map((x) => ({
    toolCallId: x.toolCallId,
    command: x.snapshot.command,
    circuitSha256: x.snapshot.circuitSha256,
    input: x.input,
    observables: x.observables,
    outputFormat: x.outputFormat,
    candidateMatches: matched.includes(x),
    outputObservedBeforeFinal: true,
  }));
  return {
    compliant: matched.length > 0,
    status: !finalCircuit
      ? "final-candidate-unavailable"
      : matched.length
        ? "verified"
        : "different-candidate",
    checks: detail,
    meaningfulness: {
      assessed: false,
      classification: matched.length
        ? matched.every((x) =>
            ["default-zero", "zero-support-only"].includes(x.input)
          )
          ? "zero-input-only-limited"
          : "nonzero-input-recorded"
        : "unassessed",
      identityObservableOnly:
        matched.length > 0 &&
        matched.every(
          (x) =>
            x.observables.length > 0 &&
            x.observables.every((p) => /^I+$/.test(p))
        ),
      generalInputProof: false,
      note: "Numeric evidence is not a general-input proof; meaningfulness is not an answer-correctness or compliance gate.",
    },
  };
}
function summarizeRequired(rows, planned) {
  const noncompliance = rows.filter(
    (r) => r.kind === "protocol_noncompliance"
  ).length;
  const summary = require("./prepare_qni_paired_pilot").summarizeSlots(
    rows.map((r) => ({
      kind: r.kind === "protocol_noncompliance" ? "incorrect" : r.kind,
    })),
    planned
  );
  summary.countsByKind.incorrect -= noncompliance;
  summary.countsByKind.protocol_noncompliance = noncompliance;
  summary.answerGrades = {
    correct: 0,
    incorrect: 0,
    invalid_submission: 0,
    notGraded: 0,
  };
  for (const row of rows) {
    const answer =
      row.answerKind ??
      (Object.hasOwn(summary.answerGrades, row.kind) ? row.kind : null);
    if (
      answer &&
      ["correct", "incorrect", "invalid_submission"].includes(answer)
    )
      summary.answerGrades[answer]++;
    else summary.answerGrades.notGraded++;
  }
  summary.completedAnswerDenominator =
    summary.answerGrades.correct +
    summary.answerGrades.incorrect +
    summary.answerGrades.invalid_submission;
  summary.secondaryCompletedAnswerRate = summary.completedAnswerDenominator
    ? summary.answerGrades.correct / summary.completedAnswerDenominator
    : null;
  summary.answerEndToEndAttemptedRate = summary.attempted
    ? summary.answerGrades.correct / summary.attempted
    : null;
  return summary;
}
module.exports = {
  captureVerification,
  verifyRequired,
  sameCandidate,
  inputLabel,
  reconstructFinal,
  summarizeRequired,
};
