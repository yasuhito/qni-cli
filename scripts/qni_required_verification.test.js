const { test } = require("node:test"),
  a = require("node:assert/strict"),
  fs = require("node:fs"),
  os = require("node:os"),
  path = require("node:path"),
  { verifyRequired, sameCandidate } = require("./qni_required_verification"),
  {
    transform,
    CAPS,
    CONTROL,
    REQUIRED,
  } = require("./prepare_qni_required_pilot");
const compiled = path.resolve("tmp/typescript-tests/src"),
  finalText = '{"operations":[{"gate":"H","targets":[0]}]}',
  circuit = { qubits: 1, cols: [["H"]] },
  stdout = "0.7071067811865476,0.7071067811865476\n";
function fixture(t) {
  const artifacts = fs.mkdtempSync(path.join(os.tmpdir(), "qni-required-"));
  t.after(() => fs.rmSync(artifacts, { recursive: true, force: true }));
  return { artifacts, compiled, availableGates: ["H", "X", "Ry"], finalText };
}
function events({
  feedback = true,
  initial,
  finalFirst = false,
  snapshot = true,
} = {}) {
  const s = { ...circuit, ...(initial ? { initial_state: initial } : {}) };
  const final = {
    type: "message_end",
    requestAdmitted: true,
    message: { role: "assistant", stopReason: "stop" },
  };
  const es = [
    {
      type: "tool_attempt",
      id: "add",
      args: { args: ["add", "H", "--qubit", "0", "--step", "0"] },
    },
    {
      type: "tool_result",
      id: "add",
      kind: "tool_success",
      result: { code: 0, stdout: "" },
    },
    { type: "tool_attempt", id: "run", args: { args: ["run"] } },
    {
      type: "tool_result",
      id: "run",
      kind: "tool_success",
      result: { code: 0, stdout },
      ...(snapshot
        ? {
            verificationSnapshot: {
              command: "run",
              args: ["run"],
              circuit: s,
              circuitSha256: "synthetic",
            },
          }
        : {}),
    },
  ];
  if (finalFirst) es.unshift(final);
  if (feedback)
    es.push({
      type: "message_end",
      message: {
        role: "toolResult",
        toolCallId: "run",
        content: [{ type: "text", text: stdout }],
      },
    });
  if (!finalFirst) es.push(final);
  return es;
}
test("noncompliance stays in primary denominator while answer grade remains separate", () => {
  const { summarizeRequired } = require("./qni_required_verification"),
    s = summarizeRequired(
      [
        { kind: "protocol_noncompliance", answerKind: "correct" },
        { kind: "incorrect", answerKind: "incorrect" },
      ],
      3
    );
  a.equal(s.attempted, 2);
  a.equal(s.passed, 0);
  a.equal(s.countsByKind.protocol_noncompliance, 1);
  a.equal(s.countsByKind.incorrect, 1);
  a.equal(s.answerGrades.correct, 1);
  a.equal(s.secondaryCompletedAnswerRate, 0.5);
  a.equal(s.answerEndToEndAttemptedRate, 0.5);
  a.equal(s.notStarted, 1);
  a.throws(() => summarizeRequired([{ kind: "unknown" }], 1));
});
test("new instructions are workflow-plus-tool, generic and bounded", () => {
  const optional =
      "提示された道具の利用は任意です。道具を使わずに解答してもかまいません。",
    r = transform(
      "system\n" + optional,
      "problem\n提示された道具だけを任意で使えます。",
      {
        description:
          "Optional tool for checking only your own circuit. Tool use is optional; a final answer without tool calls is valid.",
      }
    );
  a.match(r.required, /run または expect/);
  a.match(r.control, /自分の推論/);
  a.doesNotMatch(
    r.system + r.required + r.tool.description,
    /CNOT|add X|qniで検算してから回答する/
  );
  a.doesNotMatch(r.tool.description, /optional/i);
  a.equal(CAPS.aggregateAnswerOsMs, 7200000);
  a.equal(CAPS.cellOsMs, 300000);
  a.equal(CAPS.visibleTurns, 6);
  a.equal(CAPS.qniCalls, 12);
});
test("unused, edit-only and missing actual output are protocol noncompliance", (t) => {
  const opts = fixture(t);
  a.equal(verifyRequired({ ...opts, events: [] }).status, "unused");
  a.equal(
    verifyRequired({ ...opts, events: events().slice(0, 2) }).compliant,
    false
  );
  a.equal(
    verifyRequired({ ...opts, events: events({ snapshot: false }) }).status,
    "no-real-numeric-output"
  );
});
test("successful edit or empty numeric result is not a verification", (t) => {
  const es = events();
  es.find((e) => e.type === "tool_result" && e.id === "run").result.stdout = "";
  const r = verifyRequired({ ...fixture(t), events: es });
  a.equal(r.compliant, false);
  a.equal(r.status, "no-real-numeric-output");
});
test("out-of-budget final targets cannot expand host reconstruction", (t) => {
  const r = verifyRequired({
    ...fixture(t),
    events: events(),
    finalText: '{"operations":[{"gate":"H","targets":[1000000]}]}',
  });
  a.equal(r.compliant, false);
  a.equal(r.status, "final-candidate-unavailable");
});
test("actual output must be returned before final JSON", (t) => {
  a.equal(
    verifyRequired({ ...fixture(t), events: events({ feedback: false }) })
      .status,
    "output-not-observed-before-final"
  );
});
test("output after the final answer is not verification", (t) => {
  a.equal(
    verifyRequired({ ...fixture(t), events: events({ finalFirst: true }) })
      .compliant,
    false
  );
});
test("matching candidate, construction and consumed numeric output verify the workflow", (t) => {
  const r = verifyRequired({ ...fixture(t), events: events() });
  a.equal(r.compliant, true);
  a.equal(r.status, "verified");
  a.equal(r.meaningfulness.classification, "zero-input-only-limited");
  a.equal(r.meaningfulness.generalInputProof, false);
});
test("different checked candidate is noncompliance independent of grade", (t) => {
  const r = verifyRequired({
    ...fixture(t),
    finalText: '{"operations":[{"gate":"X","targets":[0]}]}',
    events: events(),
  });
  a.equal(r.status, "different-candidate");
  a.equal(r.compliant, false);
});
test("nonzero input is recorded separately, never a correctness gate", (t) => {
  const r = verifyRequired({
    ...fixture(t),
    events: events({
      initial: {
        format: "ket_sum_v1",
        terms: [{ basis: "1", coefficient: "1" }],
      },
    }),
  });
  a(r.compliant);
  a.equal(r.meaningfulness.classification, "nonzero-input-recorded");
  a.equal(r.meaningfulness.assessed, false);
});
test("independent gate placement and bounded equivalent angles match structurally", () => {
  a(
    sameCandidate(
      { qubits: 2, cols: [["H", "H"]] },
      {
        qubits: 2,
        cols: [
          [1, "H"],
          ["H", 1],
        ],
      },
      compiled
    )
  );
  a(
    sameCandidate(
      { qubits: 1, cols: [["Ry(pi/2)"]] },
      { qubits: 1, cols: [["Ry(2*asin(1/sqrt(2)))"]] },
      compiled
    )
  );
  a(
    !sameCandidate(
      { qubits: 1, cols: [["H"], ["X"]] },
      { qubits: 1, cols: [["X"], ["H"]] },
      compiled
    )
  );
});

test("empty final is unavailable without creating a candidate directory", (t) => {
  const options = { ...fixture(t), finalText: '{"operations":[]}' };
  a.equal(
    require("./qni_required_verification").reconstructFinal(options),
    null
  );
  const result = verifyRequired({ ...options, events: events() });
  a.equal(result.status, "final-candidate-unavailable");
  a.equal(result.compliant, false);
  a.equal(
    fs.existsSync(path.join(options.artifacts, "required-final-candidate")),
    false
  );
});

test("blank conversion is unavailable but malformed nonempty conversion still throws", (t) => {
  const options = fixture(t);
  const converter = require(
    path.join(compiled, "evaluation_runner/neutral_circuit_json_submission.js")
  );
  const original = converter.convertNeutralCircuitJsonToQniSubmission;
  t.after(() => {
    converter.convertNeutralCircuitJsonToQniSubmission = original;
  });
  converter.convertNeutralCircuitJsonToQniSubmission = () => " \n\t ";
  a.equal(
    require("./qni_required_verification").reconstructFinal(options),
    null
  );
  a.equal(
    fs.existsSync(path.join(options.artifacts, "required-final-candidate")),
    false
  );
  converter.convertNeutralCircuitJsonToQniSubmission = () => "not-qni add H";
  a.throws(
    () => require("./qni_required_verification").reconstructFinal(options),
    { code: "ERR_ASSERTION" }
  );
});

test("nonempty finals retain full pre-change verification results", (t) => {
  const Module = require("node:module");
  const source = require("node:child_process").execFileSync(
    "git",
    ["show", "1df3e269:scripts/qni_required_verification.js"],
    { encoding: "utf8" }
  );
  const temp = fixture(t).artifacts;
  const file = path.join(temp, "previous.cjs");
  fs.writeFileSync(file, source);
  const previous = new Module(file, module);
  previous.filename = file;
  previous.require = require;
  previous._compile(fs.readFileSync(file, "utf8"), file);
  const finals = [
    finalText,
    '{"operations":[{"gate":"X","targets":[0]}]}',
    '{"operations":[{"gate":"Ry","targets":[0],"angle":0.5}]}',
    "not json",
    "{}",
    " ".repeat(65537),
    '{"operations":[{"gate":"X","targets":[0],"controls":[8]}]}',
  ];
  for (const text of finals) {
    const oldOptions = { ...fixture(t), finalText: text, events: events() };
    const newOptions = { ...fixture(t), finalText: text, events: events() };
    a.deepEqual(
      verifyRequired(newOptions),
      previous.exports.verifyRequired(oldOptions)
    );
  }
});

test("differential empty finals alone change from assertion to unavailable", (t) => {
  const Module = require("node:module");
  const source = require("node:child_process").execFileSync(
    "git",
    ["show", "1df3e269:scripts/qni_required_verification.js"],
    { encoding: "utf8" }
  );
  const file = path.join(fixture(t).artifacts, "previous-empty.cjs");
  fs.writeFileSync(file, source);
  const previous = new Module(file, module);
  previous.filename = file;
  previous.require = require;
  previous._compile(source, file);
  const converter = require(
    path.join(compiled, "evaluation_runner/neutral_circuit_json_submission.js")
  );
  const original = converter.convertNeutralCircuitJsonToQniSubmission;
  t.after(() => {
    converter.convertNeutralCircuitJsonToQniSubmission = original;
  });
  for (const blank of [false, true]) {
    if (blank)
      converter.convertNeutralCircuitJsonToQniSubmission = () => " \n\t ";
    const options = {
      ...fixture(t),
      events: events(),
      finalText: '{"operations":[]}',
    };
    a.throws(() => previous.exports.verifyRequired(options), {
      code: "ERR_ASSERTION",
    });
    a.equal(verifyRequired(options).status, "final-candidate-unavailable");
  }
});
