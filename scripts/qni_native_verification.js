// Workflow evidence only: no reference answers, oracles, or provider calls.
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const assert = require("node:assert/strict");
const { verificationCommand, capToolText } = require("./qni_native_tool");
const {
  sameCandidate,
  reconstructFinal,
  inputLabel,
} = require("./qni_required_verification");
const hash = (bytes) => crypto.createHash("sha256").update(bytes).digest("hex");
const equal = (a, b) => JSON.stringify(a) === JSON.stringify(b);
function boundedCircuit(circuit) {
  return (
    circuit &&
    Number.isInteger(circuit.qubits) &&
    circuit.qubits >= 0 &&
    circuit.qubits <= 8 &&
    Array.isArray(circuit.cols) &&
    circuit.cols.length <= 256 &&
    circuit.cols.every((col) => Array.isArray(col) && col.length <= 8) &&
    Buffer.byteLength(JSON.stringify(circuit)) <= 65536
  );
}
function fullObservables(command, circuit) {
  const generated =
    command.correlationOrder === null
      ? []
      : require("../dist/same_axis_correlations").sameAxisCorrelationPauliStrings(
          circuit.qubits,
          command.correlationOrder
        );
  return [...command.observables, ...generated];
}
// Called only by the trusted native-success path, never on model-supplied results.
function captureVerification(workspace, args, result) {
  const command = verificationCommand(args);
  if (!command) return null;
  if (result && (result.code !== 0 || result.reason || result.signal))
    return null;
  if (result?.operation)
    assert.deepEqual(
      result.operation,
      command,
      "native operation disagrees with validated arguments"
    );
  const fd = fs.openSync(
    path.join(workspace, "circuit.json"),
    fs.constants.O_RDONLY | fs.constants.O_NOFOLLOW
  );
  let bytes;
  try {
    const stat = fs.fstatSync(fd);
    assert(
      stat.isFile() &&
        stat.uid === process.getuid() &&
        stat.nlink === 1 &&
        stat.size <= 65536,
      "verification snapshot unsafe"
    );
    bytes = fs.readFileSync(fd);
    assert(bytes.length <= 65536, "verification snapshot too large");
  } finally {
    fs.closeSync(fd);
  }
  const circuit = JSON.parse(bytes);
  assert(boundedCircuit(circuit), "verification circuit exceeds limits");
  return {
    ...command,
    observables: fullObservables(command, circuit),
    args: [...args],
    circuit,
    circuitSha256: hash(bytes),
    source: "owned circuit after successful native command",
  };
}
const NUMBER = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/;
function realOutput(snapshot, args, stdout) {
  const command = verificationCommand(args);
  if (
    !command ||
    !equal(args, snapshot.args) ||
    !boundedCircuit(snapshot.circuit) ||
    typeof stdout !== "string" ||
    !stdout.trim()
  )
    return null;
  let observables;
  try {
    observables = fullObservables(command, snapshot.circuit);
  } catch {
    return null;
  }
  for (const key of ["command", "mode", "outputFormat", "correlationOrder"])
    if (snapshot[key] !== command[key]) return null;
  if (!equal(observables, snapshot.observables)) return null;
  if (command.command === "run") return { ...command, observables };
  let entries;
  if (command.outputFormat === "json") {
    try {
      entries = JSON.parse(stdout)?.expectations;
    } catch {
      return null;
    }
  } else {
    entries = stdout
      .trim()
      .split(/\r?\n/)
      .map((line) => {
        const m =
          command.outputFormat === "latex"
            ? /^\\langle ([IXYZ]+) \\rangle = (.+)$/.exec(line)
            : /^([IXYZ]+)=(.+)$/.exec(line);
        return m && NUMBER.test(m[2])
          ? { pauli: m[1], value: Number(m[2]) }
          : null;
      });
  }
  if (
    !Array.isArray(entries) ||
    entries.length !== observables.length ||
    !entries.every(
      (e, i) =>
        e?.pauli === observables[i] &&
        typeof e.value === "number" &&
        Number.isFinite(e.value)
    )
  )
    return null;
  return { ...command, observables };
}
function toolText(content) {
  return Array.isArray(content)
    ? content
        .filter((x) => x?.type === "text" && typeof x.text === "string")
        .map((x) => x.text)
        .join("")
    : typeof content === "string"
      ? content
      : "";
}
function symbolicInput(circuit) {
  return (
    circuit.initial_state?.terms?.some((term) => {
      const coefficient = String(term.coefficient ?? "");
      return (
        /^[+-]?[a-zA-Z_][a-zA-Z0-9_]*$/.test(coefficient) &&
        coefficient.replace(/^[+-]/, "") !== "i"
      );
    }) ?? false
  );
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
  let construction = false;
  for (let i = 0; i < events.length; i++) {
    const e = events[i];
    if (e.type === "tool_attempt") attempts.set(e.id, e.args?.args ?? e.args);
    if (e.type !== "tool_result" || e.kind !== "tool_success") continue;
    const args = attempts.get(e.id) ?? [];
    if (!e.result || e.result.code !== 0 || e.result.reason || e.result.signal)
      continue;
    if (["add", "state", "variable"].includes(args[0])) construction = true;
    if (args[0] === "clear") construction = false;
    const snapshot = e.verificationSnapshot;
    if (!construction || !snapshot) continue;
    const command = realOutput(snapshot, args, e.result.stdout);
    if (!command) continue;
    if (
      e.result.operation &&
      !equal(e.result.operation, verificationCommand(args))
    )
      continue;
    // Successful output may be visibly truncated by the approved 8000-character cap.
    // Count only the exact native prefix actually returned, never a fabricated claim.
    const capped = e.result.truncated
      ? capToolText(e.result.stdout + (e.result.stderr ?? ""))
      : null;
    if (
      capped &&
      (!capped.truncated || capped.displayText !== e.result.displayText)
    )
      continue;
    const receivedText = capped ? capped.displayText : e.result.stdout.trim();
    const feedback = events.findIndex(
      (v, j) =>
        j > i &&
        v.type === "message_end" &&
        v.message?.role === "toolResult" &&
        v.message.isError !== true &&
        v.message.toolCallId === e.id &&
        toolText(v.message.content).includes(receivedText)
    );
    const response = events.findIndex(
      (v, j) =>
        j > feedback &&
        feedback > i &&
        v.type === "message_end" &&
        v.requestAdmitted === true &&
        v.message?.role === "assistant" &&
        !["error", "aborted"].includes(v.message.stopReason)
    );
    checks.push({
      snapshot,
      command,
      feedback,
      response,
      toolCallId: e.id,
      input: inputLabel(snapshot.circuit),
      symbolicInput: symbolicInput(snapshot.circuit),
      outputTruncated: Boolean(capped),
    });
  }
  const delivered = checks.filter(
    (x) => x.feedback >= 0 && x.response > x.feedback
  );
  const unavailable = (status) => ({
    compliant: false,
    status,
    checks: [],
    meaningfulness: { assessed: false, generalInputProof: false },
  });
  if (!events.some((e) => e.type === "tool_attempt"))
    return unavailable("unused");
  if (!construction && !checks.length)
    return unavailable("no-candidate-construction");
  if (!delivered.length)
    return unavailable(
      checks.length
        ? "output-not-observed-before-final"
        : "no-real-native-output"
    );
  const finalCircuit = reconstructFinal({
    finalText,
    availableGates,
    compiled,
    artifacts,
  });
  const matched = finalCircuit
    ? delivered.filter((x) => {
        try {
          return sameCandidate(x.snapshot.circuit, finalCircuit, compiled);
        } catch {
          return false;
        }
      })
    : [];
  return {
    compliant: matched.length > 0,
    status: !finalCircuit
      ? "final-candidate-unavailable"
      : matched.length
        ? "verified"
        : "different-candidate",
    checks: delivered.map((x) => ({
      toolCallId: x.toolCallId,
      command: x.command.command,
      mode: x.command.mode,
      outputFormat: x.command.outputFormat,
      observables: x.command.observables,
      correlationOrder: x.command.correlationOrder,
      circuitSha256: x.snapshot.circuitSha256,
      input: x.input,
      symbolicInput: x.symbolicInput,
      candidateMatches: matched.includes(x),
      outputObservedBeforeFinal: true,
      outputTruncated: x.outputTruncated,
    })),
    meaningfulness: {
      assessed: false,
      classification: !matched.length
        ? "unassessed"
        : matched.some((x) => x.symbolicInput)
          ? "symbolic-input-recorded"
          : matched.every((x) =>
                ["default-zero", "zero-support-only"].includes(x.input)
              )
            ? "zero-input-only-limited"
            : "nonzero-input-recorded",
      symbolicInput: matched.some((x) => x.symbolicInput),
      identityObservableOnly:
        matched.length > 0 &&
        matched.every(
          (x) =>
            x.command.observables.length > 0 &&
            x.command.observables.every((p) => /^I+$/.test(p))
        ),
      generalInputProof: false,
      partialOutput: matched.some((x) => x.outputTruncated),
      note: "Native numeric or symbolic output is not a general-input proof; meaningfulness is not an answer-correctness or compliance gate.",
    },
  };
}
// Explicit native terminal vocabulary; unknown kinds must never disappear or be coerced.
const NATIVE_KINDS = Object.freeze([
  "correct",
  "incorrect",
  "invalid_submission",
  "protocol_noncompliance",
  "wall_timeout",
  "output_limit",
  "turn_limit",
  "tool_budget",
  "auth_error",
  "identity_error",
  "transport_error",
  "quota_error",
  "security_error",
  "unexpected_recovery",
  "ledger_error",
  "grader_error",
  "cleanup_error",
  "tool_security_violation",
  "tool_internal_error",
  "tool_output_cap",
  "tool_timeout",
  "tool_resource_limit",
  "tool_unavailable",
]);
function summarizeNative(rows, planned) {
  assert(Number.isInteger(planned) && planned > 0 && rows.length <= planned);
  const countsByKind = Object.fromEntries(
    NATIVE_KINDS.map((kind) => [kind, 0])
  );
  const answerGrades = {
    correct: 0,
    incorrect: 0,
    invalid_submission: 0,
    notGraded: 0,
  };
  let passed = 0;
  for (const row of rows) {
    assert(NATIVE_KINDS.includes(row.kind), "unknown native terminal kind");
    countsByKind[row.kind]++;
    const answer =
      row.answerKind ??
      (["correct", "incorrect", "invalid_submission"].includes(row.kind)
        ? row.kind
        : null);
    assert(
      answer === null || Object.hasOwn(answerGrades, answer),
      "unknown native answer kind"
    );
    answerGrades[answer ?? "notGraded"]++;
    const compliance = row.verification
      ? row.verification.compliant
      : row.compliant;
    // Control rows have null/not-applicable compliance. Their valid correct answers count.
    const verified =
      compliance === true ||
      (compliance === null && row.verification?.status === "not-applicable") ||
      (row.arm === "no-tools" && compliance !== false);
    if (answer === "correct" && row.kind === "correct" && verified) passed++;
  }
  const attempted = rows.length,
    notStarted = planned - attempted;
  const completedAnswerDenominator = attempted - answerGrades.notGraded;
  return {
    planned,
    attempted,
    notStarted,
    countsByKind,
    passed,
    answerGrades,
    timeouts: countsByKind.wall_timeout,
    endToEndAttemptedRate: attempted ? passed / attempted : null,
    compliantEndToEndAttemptedRate: attempted ? passed / attempted : null,
    answerEndToEndAttemptedRate: attempted
      ? answerGrades.correct / attempted
      : null,
    rates: {
      answerCorrectPerAttempted: attempted
        ? answerGrades.correct / attempted
        : null,
      compliantCorrectPerAttempted: attempted ? passed / attempted : null,
    },
    answerPlannedSuccessLowerBound: answerGrades.correct / planned,
    answerPlannedSuccessUpperBound:
      (answerGrades.correct + notStarted) / planned,
    plannedSuccessLowerBound: passed / planned,
    plannedSuccessUpperBound: (passed + notStarted) / planned,
    completedAnswerDenominator,
    secondaryCompletedAnswerRate: completedAnswerDenominator
      ? answerGrades.correct / completedAnswerDenominator
      : null,
  };
}
module.exports = { captureVerification, verifyRequired, summarizeNative };
