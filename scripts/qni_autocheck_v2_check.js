const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { reconstructFinal } =
  require("./qni_dev_tool_16").dependencies["./qni_required_verification"];

const tolerance = 1e-8;

function emptyCircuit(candidate, task, compiled) {
  if (Buffer.byteLength(candidate) > 65536) return null;
  try {
    const submission = JSON.parse(candidate);
    if (!Array.isArray(submission?.operations) || submission.operations.length)
      return null;
    const { convertNeutralCircuitJsonToQniSubmission } = require(
      path.join(
        compiled,
        "evaluation_runner/neutral_circuit_json_submission.js"
      )
    );
    if (
      convertNeutralCircuitJsonToQniSubmission({
        availableGates: task.availableGates,
        submissionText: candidate,
      }) === ""
    )
      return { qubits: task.qubits, cols: [] };
  } catch {
    return null;
  }
  return null;
}

function validateProbes(probes, width) {
  assert(Array.isArray(probes) && probes.length >= 1 && probes.length <= 4);
  assert.equal(new Set(probes.map(({ input }) => input)).size, probes.length);
  const basis = new RegExp(`^[01]{${width}}$`, "u");
  for (const { input, target } of probes) {
    assert.match(input, basis);
    assert.equal(new Set(target.map(([bits]) => bits)).size, target.length);
    let normSquared = 0;
    for (const [bits, real, imag] of target) {
      assert.match(bits, basis);
      assert(Number.isFinite(real) && Number.isFinite(imag));
      normSquared += real ** 2 + imag ** 2;
    }
    assert(
      Math.abs(normSquared - 1) <= 1e-12,
      "public target is not normalized"
    );
  }
}

function checkCandidate({
  candidate,
  task,
  compiled,
  artifacts,
  round,
  deadline,
  target,
}) {
  if (candidate === null) return { status: "invalid_submission" };
  const directory = path.join(artifacts, `auto-check-${round}`);
  fs.mkdirSync(directory, { mode: 0o700 });
  const circuit =
    reconstructFinal({
      finalText: candidate,
      availableGates: task.availableGates,
      compiled,
      artifacts: directory,
    }) ?? emptyCircuit(candidate, task, compiled);
  if (!circuit || circuit.qubits > task.qubits)
    return { status: "invalid_submission" };
  circuit.qubits = task.qubits;
  const { Simulator } = require(path.join(compiled, "simulator.js"));
  const { Complex } = require(path.join(compiled, "complex.js"));
  const simulator = new Simulator(circuit);
  const states = [];
  let overlapReal = 0;
  let overlapImag = 0;
  for (const { input, target: amplitudes } of target.probes) {
    if (Date.now() >= deadline) return { status: "wall_timeout" };
    const size = 2 ** task.qubits;
    const zero = new Complex(0);
    const initial = Array(size).fill(zero);
    initial[parseInt(input, 2)] = new Complex(1);
    const actual = simulator.numericAmplitudes(initial);
    const expected = new Map(
      amplitudes.map(([bits, re, im]) => [parseInt(bits, 2), [re, im]])
    );
    if (target.phase === "global") {
      for (const [index, [re, im]] of expected) {
        const { real, imaginary } = actual[index];
        overlapReal += re * real + im * imaginary;
        overlapImag += re * imaginary - im * real;
      }
    }
    states.push({ input, expected, actual });
  }
  const angle =
    Math.hypot(overlapReal, overlapImag) > 1e-15
      ? Math.atan2(overlapImag, overlapReal)
      : 0;
  const cos = Math.cos(angle),
    sin = Math.sin(angle);
  const results = [];
  for (const { input, expected, actual } of states) {
    const differences = [];
    let sumSquared = 0;
    for (const [index, amplitude] of actual.entries()) {
      const [re, im] = expected.get(index) ?? [0, 0];
      const target = [re * cos - im * sin, re * sin + im * cos];
      const value = [amplitude.real, amplitude.imaginary];
      const absDelta = Math.hypot(value[0] - target[0], value[1] - target[1]);
      sumSquared += absDelta ** 2;
      if (absDelta > 0)
        differences.push({ index, expected: target, actual: value, absDelta });
    }
    const errorL2 = Math.sqrt(sumSquared);
    assert(Number.isFinite(errorL2));
    results.push({
      input,
      errorL2,
      differences:
        errorL2 <= tolerance
          ? []
          : differences
              .sort((a, b) => b.absDelta - a.absDelta)
              .slice(0, 3)
              .map(({ index, ...values }) => ({
                outputBasis: index.toString(2).padStart(task.qubits, "0"),
                ...values,
              })),
    });
  }
  return {
    status: results.every(({ errorL2 }) => errorL2 <= tolerance)
      ? "match"
      : "mismatch",
    phase: target.phase,
    tolerance,
    probes: results,
  };
}

module.exports = { validateProbes, checkCandidate };
