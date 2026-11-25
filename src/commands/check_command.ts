import { AngleExpression, AngleExpressionError } from "../angle_expression";
import { CircuitFileError, currentCircuitFile } from "../circuit_file";
import { Complex } from "../complex";
import type { CommandHandlerContext } from "../dispatcher";
import {
  circuitContainsMeasurements,
  Simulator,
  SimulatorError,
} from "../simulator";

const TOLERANCE = 1e-8;
const MAX_KET_BYTES = 4096;
const HELP = `Usage: qni check state --target KET [--input KET] [--phase global|exact] [--json]

Compare the numeric circuit output with a normalized target in the computational basis.
Use one argument per ket expression. Join terms with +, with optional signed
decimal, imaginary, or (real,imag) coefficients. The pair permits arithmetic
and sqrt. Qubits are written from q0 on the left. Absent terms have amplitude zero.
By default, use the saved input and ignore global phase. --input applies only
to this comparison. --phase exact includes global phase in the comparison.
match and mismatch both exit 0. Invalid inputs exit 2.`;

class CheckInputError extends Error {
  constructor(
    readonly code: string,
    message: string
  ) {
    super(message);
  }
}

export function runCheckCommand(
  argv: string[],
  context: CommandHandlerContext
): number {
  const args = argv.slice(1);
  if (
    args.length === 0 ||
    (["--help", "-h"].includes(args.at(-1) ?? "") &&
      (args.length === 1 || (args.length === 2 && args[0] === "state")))
  ) {
    process.stdout.write(HELP + "\n");
    return 0;
  }
  const json = args.includes("--json");
  try {
    const { target, input, phase } = parseOptions(args);
    const circuit = currentCircuitFile(context.cwd).load();
    if (circuit.qubits > 8 || circuit.cols.length > 256)
      throw new CheckInputError(
        "resource_limit",
        "Use at most 8 qubits and 256 steps."
      );
    if (circuitContainsMeasurements(circuit))
      throw new CheckInputError(
        "unsupported_circuit",
        "Compare a circuit without measurements or classical conditions."
      );
    const expected = parseKet(target, circuit.qubits, "target");
    const initial =
      input === undefined
        ? undefined
        : parseKet(input, circuit.qubits, "input");
    const actual = new Simulator(circuit).numericAmplitudes(initial);
    const result = compare(expected, actual, circuit.qubits, phase);
    process.stdout.write(
      (json ? JSON.stringify(result) : formatResult(result)) + "\n"
    );
    return 0;
  } catch (error) {
    const diagnostic = classifyError(error);
    process.stderr.write(
      (json
        ? JSON.stringify({
            status: "error",
            code: diagnostic.code,
            message: diagnostic.message,
          })
        : diagnostic.code + ": " + diagnostic.message) + "\n"
    );
    return diagnostic.code === "internal_error" ? 1 : 2;
  }
}

function classifyError(error: unknown): CheckInputError {
  if (error instanceof CheckInputError) return error;
  if (
    error instanceof CircuitFileError &&
    error.message === "circuit.json does not exist"
  )
    return new CheckInputError(
      "missing_circuit",
      "Create a circuit before comparing its output."
    );
  if (error instanceof SimulatorError) {
    if (
      /^(?:unresolved (?:angle|initial state) variable|variable value must be concrete):/u.test(
        error.message
      )
    )
      return new CheckInputError(
        "unresolved_parameter",
        "Set the circuit variable to a numeric value before comparing."
      );
    return new CheckInputError(
      "invalid_circuit",
      "Check that the circuit and its saved input support numeric simulation."
    );
  }
  return new CheckInputError(
    "internal_error",
    "The comparison could not be completed."
  );
}

function parseOptions([subcommand, ...args]: string[]): {
  target: string;
  input?: string;
  phase: "global" | "exact";
} {
  const invalid = () =>
    new CheckInputError(
      "invalid_arguments",
      "Use check state --target KET [--input KET] [--phase global|exact] [--json]."
    );
  if (subcommand !== "state") throw invalid();
  const seen = new Map<string, string>();
  for (let i = 0; i < args.length; i++) {
    const option = args[i];
    if (
      !["--target", "--input", "--phase", "--json"].includes(option) ||
      seen.has(option)
    )
      throw invalid();
    const value = option === "--json" ? "" : args[++i];
    if (value === undefined || value.startsWith("--")) throw invalid();
    seen.set(option, value);
  }
  const target = seen.get("--target");
  const phase = seen.get("--phase") ?? "global";
  if (target === undefined || (phase !== "global" && phase !== "exact"))
    throw invalid();
  return { target, input: seen.get("--input"), phase };
}

function parseKet(
  source: string,
  qubits: number,
  label: "input" | "target"
): Complex[] {
  const syntax = () =>
    new CheckInputError(
      "invalid_" + label + "_syntax",
      "Use a sum of computational-basis kets with numeric coefficients."
    );
  if (Buffer.byteLength(source, "utf8") > MAX_KET_BYTES)
    throw new CheckInputError(
      "resource_limit",
      "Use at most 4096 bytes per ket argument."
    );
  const trim = source.trim();
  const term = /\s*(?<coefficient>[^|>]*)\|(?<bits>[01]+)>/uy;
  const seen = new Set<string>();
  const amplitudes = Array.from({ length: 2 ** qubits }, () => new Complex(0));
  while (true) {
    const match = term.exec(trim);
    if (!match?.groups) throw syntax();
    const { bits, coefficient } = match.groups;
    if (bits.length !== qubits)
      throw new CheckInputError(
        "width_mismatch",
        "Use " + qubits + " bits in every ket."
      );
    if (seen.has(bits)) throw syntax();
    seen.add(bits);
    try {
      amplitudes[Number.parseInt(bits, 2)] = parseCoefficient(
        coefficient.trim()
      );
    } catch (error) {
      if (error instanceof AngleExpressionError) throw syntax();
      throw error;
    }
    const tail = trim.slice(term.lastIndex);
    if (!tail) break;
    const separator = /^\s*\+\s*/u.exec(tail);
    if (!separator) throw syntax();
    term.lastIndex += separator[0].length;
  }
  const normSquared = amplitudes.reduce((sum, a) => sum + a.absSquared(), 0);
  if (!Number.isFinite(normSquared) || Math.abs(normSquared - 1) > TOLERANCE)
    throw new CheckInputError(
      "invalid_" + label + "_norm",
      "Normalize the ket so its squared amplitudes sum to 1."
    );
  return amplitudes;
}

function parseCoefficient(source: string): Complex {
  const real = /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/u;
  if (!source) return new Complex(1);
  if (real.test(source)) return new Complex(Number(source));
  if (source.endsWith("i")) {
    const magnitude = source.slice(0, -1);
    if (magnitude === "" || magnitude === "+") return new Complex(0, 1);
    if (magnitude === "-") return new Complex(0, -1);
    if (real.test(magnitude)) return new Complex(0, Number(magnitude));
  }
  const pair = /^\(([^,]+),([^,]+)\)$/u.exec(source);
  if (pair) return new Complex(constant(pair[1]), constant(pair[2]));
  throw new AngleExpressionError("invalid coefficient");
}

function constant(expression: string): number {
  if (!/^(?:[0-9.+*/() -]|sqrt)+$/u.test(expression))
    throw new AngleExpressionError("invalid coefficient");
  return new AngleExpression(expression).radians();
}

function compare(
  expected: readonly Complex[],
  actual: readonly Complex[],
  qubits: number,
  phase: "global" | "exact"
) {
  const overlap =
    phase === "global"
      ? actual.reduce(
          (sum, a, i) => sum.add(expected[i].conjugate().multiply(a)),
          new Complex(0)
        )
      : new Complex(1);
  const magnitude = Math.hypot(overlap.real, overlap.imaginary);
  const rotation =
    magnitude > 1e-15 ? overlap.multiply(1 / magnitude) : new Complex(1);
  const toPair = (z: Complex) => ({ real: z.real, imag: z.imaginary });
  const rows = actual.map((a, i) => {
    const t = expected[i].multiply(rotation);
    const delta = a.subtract(t);
    const phaseDifference = a.multiply(t.conjugate());
    return {
      outputBasis: i.toString(2).padStart(qubits, "0"),
      expected: toPair(t),
      actual: toPair(a),
      absDelta: Math.hypot(delta.real, delta.imaginary),
      ...(a.absSquared() > TOLERANCE ** 2 && t.absSquared() > TOLERANCE ** 2
        ? {
            phaseDeltaRad: Math.atan2(
              phaseDifference.imaginary,
              phaseDifference.real
            ),
          }
        : {}),
    };
  });
  const errorL2 = Math.sqrt(
    rows.reduce((sum, row) => sum + row.absDelta ** 2, 0)
  );
  if (!Number.isFinite(errorL2)) throw new Error("non-finite computed error");
  const status = errorL2 <= TOLERANCE ? "match" : "mismatch";
  const differences =
    status === "match"
      ? []
      : rows
          .filter((row) => row.absDelta > 0)
          .sort((a, b) => b.absDelta - a.absDelta);
  return {
    status,
    scope: "state",
    phase,
    qubits,
    errorL2,
    tolerance: TOLERANCE,
    differences: differences.slice(0, 3),
    omittedDifferences: Math.max(0, differences.length - 3),
  };
}

function formatResult(result: ReturnType<typeof compare>): string {
  const format = (z: { real: number; imag: number }) =>
    `(${z.real.toPrecision(7)},${z.imag.toPrecision(7)})`;
  const lines = [
    `${result.status}  scope=state  phase=${result.phase}  errorL2=${result.errorL2.toPrecision(7)}  tolerance=1e-8`,
  ];
  for (const {
    outputBasis,
    expected,
    actual,
    absDelta,
    phaseDeltaRad,
  } of result.differences) {
    const angle =
      phaseDeltaRad === undefined
        ? ""
        : `  phaseDeltaRad=${phaseDeltaRad.toPrecision(7)}`;
    lines.push(
      `${outputBasis}  expected=${format(expected)}  actual=${format(actual)}  absDelta=${absDelta.toPrecision(7)}${angle}`
    );
  }
  if (result.omittedDifferences)
    lines.push(`${result.omittedDifferences} more differences`);
  return lines.join("\n");
}
