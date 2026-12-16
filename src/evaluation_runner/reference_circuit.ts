import { createHash } from "node:crypto";
import type { CircuitData } from "../circuit_file";
import { Complex } from "../complex";
import { parseInitialState } from "../initial_state";
import { circuitContainsMeasurements, Simulator } from "../simulator";
import type { ComplexAmplitude } from "./benchmark_task";

const MAX_UNITARY_QUBITS = 8;
const MAX_DETAILS = 16;

export interface RandomProbes {
  readonly seed: string;
  readonly count: number;
}

export function validateRandomProbeTolerance(tolerance: number): void {
  if (!(tolerance > 0 && tolerance <= 1e-8)) {
    throw new Error("randomized unitary tolerance must be in (0, 1e-8]");
  }
}

export interface UnitaryMismatch {
  readonly input: string;
  readonly output: string;
  readonly expected: ComplexAmplitude;
  readonly actual: ComplexAmplitude;
}

export interface ReferenceCircuitComparison {
  readonly status: "passed" | "failed";
  readonly reason?: string;
  readonly mismatches: {
    readonly displayed: readonly UnitaryMismatch[];
    readonly omittedCount: number;
  };
}

export function validateUnitaryTolerance(tolerance: number): void {
  if (!Number.isFinite(tolerance) || tolerance < 0) {
    throw new Error(
      "unitary checks.tolerance must be a finite non-negative number"
    );
  }
}

export function validateReferenceCircuit(
  circuit: CircuitData,
  probes?: RandomProbes
): void {
  validateUnitaryCircuit(
    circuit,
    "reference",
    probes ? 16 : MAX_UNITARY_QUBITS
  );
}

function validateUnitaryCircuit(
  circuit: CircuitData,
  side: string,
  maxQubits = MAX_UNITARY_QUBITS
): void {
  if (
    !Number.isInteger(circuit.qubits) ||
    circuit.qubits < 1 ||
    circuit.qubits > maxQubits
  ) {
    throw new Error(`${side} unitary circuit must have 1..${maxQubits} qubits`);
  }
  if (circuitContainsMeasurements(circuit)) {
    throw new Error(
      `${side} unitary circuit must not contain measurements or classical conditions`
    );
  }
  // Stored initial states are not part of the transformation being graded.
  new Simulator({
    ...circuit,
    initial_state: undefined,
  }).validateStateVectorInput();
}

/** Compares all basis inputs using one common matrix-wide phase, without mutating either circuit. */
export function compareReferenceCircuit(
  actual: CircuitData,
  reference: CircuitData,
  tolerance: number,
  upToGlobalPhase = false,
  probes?: RandomProbes
): ReferenceCircuitComparison {
  validateUnitaryTolerance(tolerance);
  validateReferenceCircuit(reference, probes);
  validateUnitaryCircuit(actual, "submitted", probes ? 16 : MAX_UNITARY_QUBITS);
  if (actual.qubits !== reference.qubits) {
    return {
      status: "failed",
      reason: `qubit count mismatch: submitted ${actual.qubits}, reference ${reference.qubits}`,
      mismatches: { displayed: [], omittedCount: 0 },
    };
  }
  if (probes)
    return compareRandomProbes(
      actual,
      reference,
      tolerance,
      upToGlobalPhase,
      probes
    );
  const expectedColumns = unitaryColumns(reference);
  const actualColumns = unitaryColumns(actual);
  const phase = upToGlobalPhase
    ? matrixPhase(actualColumns, expectedColumns)
    : { real: 1, imaginary: 0 };
  const displayed: UnitaryMismatch[] = [];
  let count = 0;
  for (const [input, column] of expectedColumns.entries()) {
    for (const [output, amplitude] of column.entries()) {
      const expected = multiply(amplitude, phase);
      const measured = actualColumns[input][output];
      if (
        Math.abs(measured.real - expected.real) <= tolerance &&
        Math.abs(measured.imaginary - expected.imaginary) <= tolerance
      ) {
        continue;
      }
      count += 1;
      if (displayed.length < MAX_DETAILS) {
        displayed.push({
          input: basis(input, reference.qubits),
          output: basis(output, reference.qubits),
          expected,
          actual: measured,
        });
      }
    }
  }
  return {
    status: count === 0 ? "passed" : "failed",
    mismatches: { displayed, omittedCount: count - displayed.length },
  };
}

function compareRandomProbes(
  actual: CircuitData,
  reference: CircuitData,
  tolerance: number,
  upToGlobalPhase: boolean,
  probes: RandomProbes
): ReferenceCircuitComparison {
  validateRandomProbeTolerance(tolerance);
  const candidate = new Simulator(actual);
  const target = new Simulator(reference);
  let phase = upToGlobalPhase ? undefined : new Complex(1);
  const mismatches = { displayed: [], omittedCount: 0 };
  for (let probe = 0; probe < probes.count; probe++) {
    const input = probeState(2 ** reference.qubits, probes.seed, probe);
    const measured = candidate.numericAmplitudes(input);
    const expected = target.numericAmplitudes(input);
    // The overlap fixes a common phase. Compare residuals directly to avoid
    // losing precision by subtracting an overlap close to 1 from 1.
    if (!phase) {
      const overlap = expected.reduce(
        (sum, value, i) => sum.add(value.conjugate().multiply(measured[i])),
        new Complex(0)
      );
      const magnitude = Math.hypot(overlap.real, overlap.imaginary);
      phase = magnitude > 0 ? overlap.multiply(1 / magnitude) : new Complex(1);
    }
    const rotation = phase;
    const error = Math.sqrt(
      expected.reduce(
        (sum, value, i) =>
          sum + measured[i].subtract(value.multiply(rotation)).absSquared(),
        0
      )
    );
    if (!Number.isFinite(error))
      throw new Error("unitary circuit produced a non-finite amplitude");
    if (error > tolerance) {
      return {
        status: "failed",
        reason: `randomized unitary probe ${probe + 1}: residual L2 ${error} exceeds ${tolerance}`,
        mismatches,
      };
    }
  }
  return { status: "passed", mismatches };
}

function probeState(size: number, seed: string, probe: number): Complex[] {
  // Independent complex normal amplitudes, normalized to a unit vector.
  const bytes = createHash("shake256", { outputLength: size * 8 })
    .update(JSON.stringify(["qni-unitary-probe-v1", seed, probe]))
    .digest();
  const amplitudes = Array.from({ length: size }, (_, i) => {
    const u = (bytes.readUInt32LE(i * 8) + 0.5) / 2 ** 32;
    const v = (bytes.readUInt32LE(i * 8 + 4) + 0.5) / 2 ** 32;
    const radius = Math.sqrt(-2 * Math.log(u));
    const angle = 2 * Math.PI * v;
    return new Complex(radius * Math.cos(angle), radius * Math.sin(angle));
  });
  const scale =
    1 / Math.sqrt(amplitudes.reduce((sum, a) => sum + a.absSquared(), 0));
  return amplitudes.map((amplitude) => amplitude.multiply(scale));
}

function unitaryColumns(circuit: CircuitData): ComplexAmplitude[][] {
  return Array.from({ length: 2 ** circuit.qubits }, (_, input) => {
    const payload = new Simulator({
      ...circuit,
      initial_state: parseInitialState(`1${basis(input, circuit.qubits)}`),
    }).exportPayload();
    return payload.amplitudes.map(({ real, imag }) => {
      if (!Number.isFinite(real) || !Number.isFinite(imag)) {
        throw new Error("unitary circuit produced a non-finite amplitude");
      }
      return { real, imaginary: imag };
    });
  });
}

function basis(index: number, qubits: number): string {
  return `|${index.toString(2).padStart(qubits, "0")}>`;
}

function matrixPhase(
  actual: ComplexAmplitude[][],
  expected: ComplexAmplitude[][]
): ComplexAmplitude {
  let largest = 0;
  let pivotInput = 0;
  let pivotOutput = 0;
  for (const [input, column] of expected.entries()) {
    for (const [output, value] of column.entries()) {
      const magnitude = Math.hypot(value.real, value.imaginary);
      if (magnitude > largest) {
        largest = magnitude;
        pivotInput = input;
        pivotOutput = output;
      }
    }
  }
  const measured = actual[pivotInput][pivotOutput];
  const magnitude = Math.hypot(measured.real, measured.imaginary);
  if (largest === 0 || magnitude === 0) {
    return { real: 1, imaginary: 0 };
  }
  const target = expected[pivotInput][pivotOutput];
  return multiply(
    {
      real: measured.real / magnitude,
      imaginary: measured.imaginary / magnitude,
    },
    { real: target.real / largest, imaginary: -target.imaginary / largest }
  );
}

function multiply(a: ComplexAmplitude, b: ComplexAmplitude): ComplexAmplitude {
  return {
    real: a.real * b.real - a.imaginary * b.imaginary,
    imaginary: a.real * b.imaginary + a.imaginary * b.real,
  };
}
