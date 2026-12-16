import {
  KetCoefficientError,
  normalizeKet,
  parseKetCoefficient,
} from "../check_ket";
import {
  CircuitFileError,
  currentCircuitFile,
  normalizeCircuit,
} from "../circuit_file";
import { Complex } from "../complex";
import type { CommandHandlerContext } from "../dispatcher";
import {
  circuitContainsMeasurements,
  Simulator,
  SimulatorError,
} from "../simulator";

const TOLERANCE = 1e-8;
const MAX_KET_BYTES = 4096;
const MAX_QUBITS = 16;
const USAGE =
  "qni check state (--target KET | --target-circuit JSON) [--input KET] [--phase global|exact] [--json]";
const HELP = `Usage: ${USAGE}

Compare the numeric circuit output with a normalized target in the computational basis.
Use one argument per ket expression. Join terms with + or -. Coefficients
can use arithmetic, sqrt, pi, i, exp(i*angle), or (real,imag). Qubits are written from q0 on the left. Absent terms have amplitude zero.
For a dense target, give an inline circuit JSON object (qubits, cols, optional variables).
Both circuits use the same input and must have the same width. Each argument
is limited to 4096 bytes. Compare up to 16 qubits and 256 steps per circuit.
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
    const { target, targetCircuit, input, phase } = parseOptions(args);
    const circuit = currentCircuitFile(context.cwd).load();
    if (circuit.qubits > MAX_QUBITS || circuit.cols.length > 256)
      throw new CheckInputError(
        "resource_limit",
        "Use at most 16 qubits and 256 steps."
      );
    if (circuitContainsMeasurements(circuit))
      throw new CheckInputError(
        "unsupported_circuit",
        "Compare a circuit without measurements or classical conditions."
      );
    const initial =
      input === undefined
        ? undefined
        : parseKet(input, circuit.qubits, "input");
    const simulator = new Simulator(circuit);
    const expected =
      target === undefined
        ? referenceState(
            targetCircuit!,
            circuit.qubits,
            initial ?? simulator.numericInitialAmplitudes()
          )
        : parseKet(target, circuit.qubits, "target");
    const actual = simulator.numericAmplitudes(initial);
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
  target?: string;
  targetCircuit?: string;
  input?: string;
  phase: "global" | "exact";
} {
  const invalid = () =>
    new CheckInputError("invalid_arguments", "Use " + USAGE + ".");
  if (subcommand !== "state") throw invalid();
  const seen = new Map<string, string>();
  for (let i = 0; i < args.length; i++) {
    const option = args[i];
    if (
      ![
        "--target",
        "--target-circuit",
        "--input",
        "--phase",
        "--json",
      ].includes(option) ||
      seen.has(option)
    )
      throw invalid();
    const value = option === "--json" ? "" : args[++i];
    if (value === undefined || value.startsWith("--")) throw invalid();
    seen.set(option, value);
  }
  const target = seen.get("--target");
  const targetCircuit = seen.get("--target-circuit");
  const phase = seen.get("--phase") ?? "global";
  if (
    (target === undefined) === (targetCircuit === undefined) ||
    (phase !== "global" && phase !== "exact")
  )
    throw invalid();
  return { target, targetCircuit, input: seen.get("--input"), phase };
}

function referenceState(
  source: string,
  qubits: number,
  initial: readonly Complex[]
): readonly Complex[] {
  if (Buffer.byteLength(source, "utf8") > MAX_KET_BYTES)
    throw new CheckInputError(
      "resource_limit",
      "Use at most 4096 bytes for the reference circuit."
    );
  const circuit = (() => {
    try {
      const data = JSON.parse(source);
      if (
        data == null ||
        Object.keys(data).some(
          (key) => !["qubits", "cols", "variables"].includes(key)
        )
      ) {
        throw new Error("unexpected reference circuit fields");
      }
      return normalizeCircuit(data);
    } catch {
      throw new CheckInputError(
        "invalid_target_circuit",
        "Provide inline JSON with qubits, cols and optional variables."
      );
    }
  })();
  if (circuit.qubits !== qubits)
    throw new CheckInputError(
      "width_mismatch",
      "Use the same width in both circuits."
    );
  if (circuit.cols.length > 256)
    throw new CheckInputError(
      "resource_limit",
      "Use at most 256 reference circuit steps."
    );
  if (circuitContainsMeasurements(circuit))
    throw new CheckInputError(
      "unsupported_circuit",
      "Compare a reference circuit without measurements or classical conditions."
    );
  return new Simulator(circuit).numericAmplitudes(initial);
}

function parseKet(
  source: string,
  qubits: number,
  label: "input" | "target"
): Complex[] {
  const syntax = () =>
    new CheckInputError(
      "invalid_" + label + "_syntax",
      "Use a sum of computational-basis kets with numeric coefficients.\n" +
        "Example: qni check state --target '|0>'"
    );
  if (Buffer.byteLength(source, "utf8") > MAX_KET_BYTES)
    throw new CheckInputError(
      "resource_limit",
      "Use at most 4096 bytes per ket argument."
    );
  const trim = normalizeKet(source).trim();
  const term = /\s*(?<coefficient>[^|>]*)\|(?<bits>[01]+)>/uy;
  const seen = new Set<string>();
  const amplitudes = Array.from({ length: 2 ** qubits }, () => new Complex(0));
  let sign = 1;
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
      amplitudes[Number.parseInt(bits, 2)] = parseKetCoefficient(
        coefficient.trim()
      ).multiply(sign);
    } catch (error) {
      if (error instanceof KetCoefficientError) throw syntax();
      throw error;
    }
    const tail = trim.slice(term.lastIndex);
    if (!tail) break;
    const separator = /^\s*([+-])\s*/u.exec(tail);
    if (!separator) throw syntax();
    sign = separator[1] === "-" ? -1 : 1;
    term.lastIndex += separator[0].length;
  }
  const normSquared = amplitudes.reduce((sum, a) => sum + a.absSquared(), 0);
  if (!Number.isFinite(normSquared) || Math.abs(normSquared - 1) > TOLERANCE)
    throw new CheckInputError(
      "invalid_" + label + "_norm",
      "Squared amplitudes sum to " +
        normSquared +
        ". Normalize the ket so the sum is 1."
    );
  return amplitudes;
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
