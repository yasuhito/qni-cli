const { test: nodeTest } = require("node:test");
const a = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const native = require("./qni_native_tool");
const {
  captureVerification,
  verifyRequired,
  summarizeNative,
} = require("./qni_native_verification");
const ROOT = path.resolve(__dirname, "..");
const EVIDENCE = fs.mkdtempSync(
  path.join(require("node:os").tmpdir(), "qni-native-tests-")
);
const nativeAvailable =
  process.version === "v26.12.1" &&
  fs.existsSync(native.SYMBOLIC_PATHS.python) &&
  fs.existsSync(
    native.SYMBOLIC_PATHS.environment + "/lib/python3.14/site-packages/sympy"
  ) &&
  native.SHARED_LIBRARIES.every((p) => fs.existsSync(p));
const test = nodeTest;
const runtimeTest = (name, fn) =>
  nodeTest(
    name,
    { skip: nativeAvailable ? false : "fixed native runtime unavailable" },
    fn
  );
process.umask(0o077);
fs.mkdirSync(EVIDENCE, { recursive: true, mode: 0o700 });
const runtime = {
  compiled: path.join(ROOT, "dist"),
  modules: path.join(ROOT, "node_modules"),
  package: path.join(ROOT, "package.json"),
};
const finalText = '{"operations":[{"gate":"H","targets":[0]}]}';
function workspace(circuit = { qubits: 1, cols: [["H"]] }) {
  const dir = fs.mkdtempSync(path.join(EVIDENCE, "work-"));
  fs.writeFileSync(path.join(dir, "circuit.json"), JSON.stringify(circuit), {
    mode: 0o600,
  });
  return dir;
}
async function execution(args, circuit = { qubits: 1, cols: [["H"]] }) {
  // Model choices are scripted; collaborators (including the edit) are real.
  const initial = structuredClone(circuit);
  const gate = initial.cols[0][0];
  initial.cols[0][0] = 1;
  const match = /^([^()]+)\((.*)\)$/.exec(gate);
  const editArgs = [
    "add",
    match ? match[1] : gate,
    "--qubit",
    "0",
    "--step",
    "0",
    ...(match ? ["--angle", match[2]] : []),
  ];
  const w = workspace(initial);
  const editResult = await native.runQni(runtime, w, editArgs);
  a.equal(
    native.classifyTool(editResult, null, editArgs),
    "tool_success",
    JSON.stringify(editResult)
  );
  const result = await native.runQni(runtime, w, args);
  a.equal(
    native.classifyTool(result, null, args),
    "tool_success",
    JSON.stringify(result)
  );
  const snapshot = captureVerification(w, args, result);
  const events = [
    { type: "tool_attempt", id: "add", args: { args: editArgs } },
    {
      type: "tool_result",
      id: "add",
      kind: "tool_success",
      result: editResult,
    },
    { type: "tool_attempt", id: "run", args: { args } },
    {
      type: "tool_result",
      id: "run",
      kind: "tool_success",
      result,
      verificationSnapshot: snapshot,
    },
    {
      type: "message_end",
      message: {
        role: "toolResult",
        toolCallId: "run",
        content: [{ type: "text", text: result.displayText }],
      },
    },
    {
      type: "message_end",
      requestAdmitted: true,
      message: {
        role: "assistant",
        stopReason: "stop",
        content: [{ type: "text", text: finalText }],
      },
    },
  ];
  fs.appendFileSync(
    path.join(EVIDENCE, "executions.jsonl"),
    JSON.stringify({ args, result, snapshot }) + "\n",
    { mode: 0o600 }
  );
  return { events, snapshot, result };
}
function verify(events, text = finalText) {
  const artifacts = fs.mkdtempSync(path.join(EVIDENCE, "artifacts-"));
  return verifyRequired({
    events,
    finalText: text,
    availableGates: ["H", "X", "Ry", "S"],
    compiled: runtime.compiled,
    artifacts,
  });
}
runtimeTest(
  "actual symbolic output verifies matching concrete gates, not a general-input proof",
  async () => {
    const x = await execution(["run", "--symbolic"], {
      qubits: 1,
      cols: [["H"]],
      initial_state: {
        format: "ket_sum_v1",
        terms: [
          { basis: "0", coefficient: "alpha" },
          { basis: "1", coefficient: "beta" },
        ],
      },
    });
    a.match(x.result.stdout, /alpha/);
    const r = verify(x.events);
    a.equal(r.compliant, true);
    a.equal(r.checks[0].mode, "symbolic");
    a.equal(r.meaningfulness.symbolicInput, true);
    a.equal(r.meaningfulness.generalInputProof, false);
  }
);

runtimeTest(
  "native numeric run and expect formats preserve mode, ordered duplicates and identity metadata",
  async () => {
    for (const args of [
      ["run"],
      ["run", "--latex"],
      ["expect", "Z", "Z", "I"],
      ["expect", "Z", "Z", "I", "--json"],
      ["expect", "Z", "Z", "I", "--latex"],
    ]) {
      const x = await execution(args);
      const r = verify(x.events);
      a.equal(r.compliant, true, args.join(" "));
      a.equal(r.checks[0].mode, "numeric");
      a.deepEqual(
        r.checks[0].observables,
        args[0] === "run" ? [] : ["Z", "Z", "I"]
      );
      a.equal(r.meaningfulness.classification, "zero-input-only-limited");
    }
    const x = await execution(["expect", "I"]);
    a.equal(verify(x.events).meaningfulness.identityObservableOnly, true);
  }
);
runtimeTest(
  "same-axis full generated set follows explicit duplicates in every format",
  async () => {
    const expected = ["ZI", "ZI", "XI", "IX", "YI", "IY", "ZI", "IZ"];
    for (const format of [[], ["--json"], ["--latex"]]) {
      const x = await execution(
        ["expect", "ZI", "ZI", "--same-axis-correlations", "1", ...format],
        { qubits: 2, cols: [["H", 1]] }
      );
      a.deepEqual(x.snapshot.observables, expected);
      const r = verify(x.events);
      a.equal(r.compliant, true);
      a.deepEqual(r.checks[0].observables, expected);
      a.equal(r.checks[0].correlationOrder, 1);
      const bad = structuredClone(x.events);
      bad[3].verificationSnapshot.observables.pop();
      a.equal(verify(bad).compliant, false);
      const reordered = structuredClone(x.events);
      if (format[0] === "--json") {
        const json = JSON.parse(reordered[3].result.stdout);
        json.expectations.reverse();
        reordered[3].result.stdout = JSON.stringify(json);
      } else
        reordered[3].result.stdout = reordered[3].result.stdout
          .trim()
          .split("\n")
          .reverse()
          .join("\n");
      reordered[4].message.content[0].text = reordered[3].result.stdout;
      a.equal(verify(reordered).compliant, false);
    }
  }
);
runtimeTest(
  "actual native symbolic LaTeX and each supported basis are consumable",
  async () => {
    for (const args of [
      ["run", "--symbolic", "--latex"],
      ["run", "--symbolic", "--basis", "x"],
      ["run", "--symbolic", "--basis=y"],
      ["run", "--symbolic", "--basis", "bell"],
    ]) {
      // Existing native named-basis renderer cannot format complex numeric coefficients.
      // A y eigenstate has real coefficients in that basis; keep the final candidate identical.
      const yBasis = args.includes("--basis=y");
      const circuit = args.includes("bell")
        ? { qubits: 2, cols: [["H", 1]] }
        : yBasis
          ? { qubits: 1, cols: [["H"], ["S"]] }
          : { qubits: 1, cols: [["H"]] };
      const x = await execution(args, circuit);
      const text = yBasis
        ? '{"operations":[{"gate":"H","targets":[0]},{"gate":"S","targets":[0]}]}'
        : finalText;
      a.equal(verify(x.events, text).compliant, true, args.join(" "));
      a.equal(x.snapshot.mode, "symbolic");
    }
  }
);
runtimeTest(
  "actual output must reach a subsequent admitted assistant, not a claim, escaped body or synthetic response",
  async () => {
    const x = await execution(["expect", "Z", "I", "--latex"]);
    const mutate = (fn) => {
      const es = structuredClone(x.events);
      fn(es);
      return verify(es);
    };
    a.equal(
      mutate((es) => es.splice(4, 1)).status,
      "output-not-observed-before-final"
    );
    a.equal(
      mutate((es) => {
        es[4].message.content[0].text = "I checked the output";
      }).compliant,
      false
    );
    a.equal(
      mutate((es) => {
        es[4].message.content[0].text = JSON.stringify({
          stdout: x.result.stdout,
        });
      }).compliant,
      false
    );
    a.equal(
      mutate((es) => {
        es[5].requestAdmitted = false;
      }).compliant,
      false
    );
    a.equal(
      mutate((es) => {
        delete es[5].requestAdmitted;
      }).compliant,
      false
    );
    a.equal(
      mutate((es) => {
        es[5].message.stopReason = "error";
      }).compliant,
      false
    );
    a.equal(
      mutate((es) => {
        const response = es.pop();
        es.splice(4, 0, response);
      }).compliant,
      false
    );
    a.equal(
      mutate((es) => {
        es[4].message.toolCallId = "wrong";
      }).compliant,
      false
    );
    a.equal(
      mutate((es) => {
        es[4].message.isError = true;
      }).compliant,
      false
    );
    a.equal(
      mutate((es) => {
        es[3].result.stdout = "";
      }).status,
      "no-real-native-output"
    );
    a.equal(
      mutate((es) => {
        delete es[3].verificationSnapshot;
      }).compliant,
      false
    );
    a.equal(
      mutate((es) => {
        es[3].result.code = 1;
      }).compliant,
      false
    );
    a.equal(
      mutate((es) => {
        es[3].result.signal = "SIGTERM";
      }).compliant,
      false
    );
    a.equal(
      mutate((es) => {
        es[3].result.operation.mode = "symbolic";
      }).compliant,
      false
    );
    a.equal(
      mutate((es) => {
        es[2].args.args = ["run"];
      }).compliant,
      false
    );
  }
);
runtimeTest(
  "truncated real output counts only its delivered native prefix and remains partial evidence",
  async () => {
    const text = JSON.stringify({
      operations: Array.from({ length: 8 }, (_, q) => ({
        gate: "H",
        targets: [q],
      })),
    });
    const x = await execution(["run", "--symbolic"], {
      qubits: 8,
      cols: [Array(8).fill("H")],
      initial_state: {
        format: "ket_sum_v1",
        terms: [
          {
            basis: "00000000",
            coefficient:
              "amplitude_with_a_long_symbolic_name_for_bounded_output",
          },
        ],
      },
    });
    a.equal(x.result.truncated, true);
    x.events.at(-1).message.content = [{ type: "text", text }];
    const r = verify(x.events, text);
    a.equal(r.compliant, true);
    a.equal(r.checks[0].outputTruncated, true);
    a.equal(r.meaningfulness.generalInputProof, false);
    const forged = structuredClone(x.events);
    forged.find((e) => e.message?.role === "toolResult").message.content = [
      { type: "text", text: "unrelated [tool output truncated]" },
    ];
    a.equal(verify(forged, text).compliant, false);
  }
);
runtimeTest(
  "unused, help-only and edits do not count, even with nonempty help stdout",
  async () => {
    a.equal(verify([]).status, "unused");
    const x = await execution(["run"]);
    a.equal(verify(x.events.slice(0, 2)).compliant, false);
    const help = await execution(["run", "--help"]);
    a.equal(help.snapshot, null);
    a.equal(verify(help.events).compliant, false);
    a.equal(
      captureVerification(workspace(), [
        "add",
        "H",
        "--qubit",
        "0",
        "--step",
        "0",
      ]),
      null
    );
    a.equal(
      captureVerification(workspace(), ["expect", "Z", "--symbolic"]),
      null
    );
    a.equal(captureVerification(workspace(), ["run"], { code: 1 }), null);
  }
);
runtimeTest(
  "different candidates, unresolved gate angles, invalid and oversized final candidates fail separately",
  async () => {
    const x = await execution(["run", "--symbolic"]);
    a.equal(
      verify(x.events, '{"operations":[{"gate":"X","targets":[0]}]}').status,
      "different-candidate"
    );
    a.equal(
      verify(x.events, '{"operations":[{"gate":"H","targets":[1000000]}]}')
        .status,
      "final-candidate-unavailable"
    );
    a.equal(
      verify(x.events, " ".repeat(65537)).status,
      "final-candidate-unavailable"
    );
    const symbolicAngle = await execution(["run", "--symbolic"], {
      qubits: 1,
      cols: [["Ry(theta)"]],
    });
    a.equal(
      verify(
        symbolicAngle.events,
        '{"operations":[{"gate":"Ry","targets":[0],"angle":"pi/2"}]}'
      ).compliant,
      false
    );
  }
);
test("old structural matching preserves independent placement and numeric tolerance, not decompositions", () => {
  // Pure matching needs only the portable test build, not the fixed native sandbox.
  const runtime = { compiled: path.join(ROOT, "tmp/typescript-tests/src") };
  const { sameCandidate } = require("./qni_required_verification");
  const c = (cols) => ({ qubits: 2, cols });
  a(
    sameCandidate(
      c([["H", "X"]]),
      c([
        ["H", 1],
        [1, "X"],
      ]),
      runtime.compiled
    )
  );
  a(!sameCandidate(c([["H"], ["X"]]), c([["X"], ["H"]]), runtime.compiled));
  a(!sameCandidate(c([["H"], ["H"]]), c([]), runtime.compiled));
  a(
    sameCandidate(
      c([["Ry(pi/2)"]]),
      c([["Ry(1.5707963267949966)"]]),
      runtime.compiled
    )
  );
  a(
    !sameCandidate(
      c([["Ry(pi/2)"]]),
      c([["Ry(1.5707963268)"]]),
      runtime.compiled
    )
  );
  a(!sameCandidate(c([["•", "X"]]), c([["X", "•"]]), runtime.compiled));
});
runtimeTest(
  "nonzero input and identity-only observations remain metadata, never compliance gates",
  async () => {
    const x = await execution(["expect", "I"], {
      qubits: 1,
      cols: [["H"]],
      initial_state: {
        format: "ket_sum_v1",
        terms: [{ basis: "1", coefficient: "1" }],
      },
    });
    const r = verify(x.events);
    a.equal(r.compliant, true);
    a.equal(r.meaningfulness.classification, "nonzero-input-recorded");
    a.equal(r.meaningfulness.identityObservableOnly, true);
    a.equal(r.meaningfulness.generalInputProof, false);
  }
);
test("owned snapshots enforce file and circuit bounds and copy args", () => {
  const args = ["run"];
  const w = workspace();
  const s = captureVerification(w, args);
  args.push("--latex");
  a.deepEqual(s.args, ["run"]);
  a.match(s.circuitSha256, /^[a-f0-9]{64}$/);
  for (const circuit of [
    { qubits: 9, cols: [] },
    { qubits: 1, cols: Array(257).fill([1]) },
    { qubits: 1, cols: [], padding: "a".repeat(65536) },
  ])
    a.throws(() => captureVerification(workspace(circuit), ["run"]));
  const linked = workspace();
  fs.unlinkSync(path.join(linked, "circuit.json"));
  fs.symlinkSync(
    path.join(w, "circuit.json"),
    path.join(linked, "circuit.json")
  );
  a.throws(() => captureVerification(linked, ["run"]));
  a.throws(() =>
    captureVerification(w, ["run"], {
      code: 0,
      operation: { command: "expect" },
    })
  );
});
test("native summaries retain every failure, two labeled attempted rates, and not-applicable control", () => {
  const s = summarizeNative(
    [
      {
        kind: "protocol_noncompliance",
        answerKind: "correct",
        verification: { compliant: false },
      },
      {
        kind: "correct",
        answerKind: "correct",
        verification: { compliant: true },
      },
      {
        kind: "correct",
        answerKind: "correct",
        verification: { compliant: null, status: "not-applicable" },
      },
      {
        kind: "incorrect",
        answerKind: "incorrect",
        verification: { compliant: true },
      },
      { kind: "invalid_submission" },
      { kind: "wall_timeout" },
      { kind: "tool_unavailable" },
      { kind: "tool_resource_limit" },
    ],
    10
  );
  a.equal(s.attempted, 8);
  a.equal(s.notStarted, 2);
  a.equal(s.answerGrades.correct, 3);
  a.equal(s.answerGrades.notGraded, 3);
  a.equal(s.passed, 2);
  a.equal(
    summarizeNative(
      [{ kind: "correct", answerKind: "correct", arm: "qni-assisted" }],
      1
    ).passed,
    0
  );
  a.equal(s.answerEndToEndAttemptedRate, 3 / 8);
  a.equal(s.compliantEndToEndAttemptedRate, 2 / 8);
  a.equal(s.completedAnswerDenominator, 5);
  a.equal(s.countsByKind.protocol_noncompliance, 1);
  a.equal(s.countsByKind.tool_unavailable, 1);
  a.equal(s.plannedSuccessUpperBound, 4 / 10);
  a.equal(summarizeNative([], 24).answerEndToEndAttemptedRate, null);
  a.throws(() => summarizeNative([{ kind: "unknown" }], 1));
  a.throws(() =>
    summarizeNative([{ kind: "correct", answerKind: "unknown" }], 1)
  );
});

runtimeTest(
  "genuine native output followed by empty final is unavailable",
  async () => {
    const x = await execution(["run"]);
    const artifacts = fs.mkdtempSync(path.join(EVIDENCE, "empty-artifacts-"));
    const result = verifyRequired({
      events: x.events,
      finalText: '{"operations":[]}',
      availableGates: ["H", "X", "Ry", "S"],
      compiled: runtime.compiled,
      artifacts,
    });
    a.equal(result.status, "final-candidate-unavailable");
    a.equal(result.compliant, false);
    a.equal(
      fs.existsSync(path.join(artifacts, "required-final-candidate")),
      false
    );
  }
);

runtimeTest(
  "finishCell empty native final preserves grade and continues without failure",
  async () => {
    const caller = require("./qni_paired_cell");
    const profile = require("./qni_native_luna_remaining_v7_profile");
    const x = await execution(["run"]);
    const root = fs.mkdtempSync(path.join(EVIDENCE, "finish-empty-"));
    const output = root + "/cells",
      workspace = root + "/work",
      id = "508";
    const artifacts = output + "/" + id;
    fs.mkdirSync(artifacts, { recursive: true });
    fs.mkdirSync(workspace);
    const s = fs.statSync(workspace);
    fs.writeFileSync(
      artifacts + "/claim.json",
      JSON.stringify({
        id,
        validationOnly: true,
        workspace,
        conditionName: profile.name,
        planSha256: profile.planSha,
        sourceSha256: caller.sourceSha(),
        ownedIdentity: { dev: s.dev, ino: s.ino },
        cell: { taskId: "synthetic", arm: "qni-assisted" },
      })
    );
    fs.writeFileSync(
      artifacts + "/result.json",
      JSON.stringify({
        id,
        failure: null,
        finalText: '{"operations":[]}',
      })
    );
    fs.writeFileSync(
      artifacts + "/events.jsonl",
      x.events.map((e) => JSON.stringify(e)).join("\n") + "\n"
    );
    const result = await caller.finishCell(id, {
      profileName: profile.name,
      validationOnly: true,
      output,
      workspace,
      fixturePlan: {
        fixtureOnly: true,
        tasks: [{ taskId: "synthetic", availableGates: ["H", "X", "Ry", "S"] }],
      },
      consumersEnded: () => ({ status: 1, stdout: "", stderr: "" }),
      grade: async () => ({
        code: 1,
        stdout: JSON.stringify({
          taskId: "synthetic",
          status: "failed",
          exitCode: 1,
        }),
      }),
    });
    a.equal(result.answerKind, "incorrect");
    a.equal(result.verification.status, "final-candidate-unavailable");
    a.equal(result.kind, "protocol_noncompliance");
    a.equal(result.failure, null);
    a.equal(result.continuation, "continue-unstarted");
    a.equal(fs.existsSync(output + "/pause.json"), false);
  }
);
