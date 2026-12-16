import { currentCircuitFile } from '../circuit_file';
import type { CommandHandlerContext } from '../dispatcher';
import { formatMeasurementDistribution, sampleMeasurementDistribution } from '../measurement_distribution';
import { generateSeed, validateSeed } from '../random_seed';
import { circuitContainsMeasurements, Simulator } from '../simulator';
import {
  isSymbolicLatexFallbackError,
  isSymbolicLatexResourceLimitError,
  renderSymbolicStateVector
} from '../symbolic_state_renderer';
import { thorArgumentsError } from './thor_compatibility';

const MAX_SAFE_RESOURCE_FALLBACK_QUBITS = 17;

const HELP_TEXT = `Usage:
  qni run [--symbolic] [--basis=BASIS] [--latex]
  qni run --summary
  qni run [--shots N] [--seed N] [--json]

Overview:
  Simulate ./circuit.json and print the resulting state vector.
  Circuit diagrams list q0, q1, and later qubits from top to bottom, with steps from left to right.
  State-vector and ket bit strings list q0, q1, and later qubits from left to right.
  Without --symbolic, output is numeric amplitudes in the computational basis.
  --summary shows up to 16 nonzero amplitudes, largest first, with basis labels.
  A circuit containing Measure is run once and prints qN=0 or qN=1 for each measured qubit.
  Use --shots to run a measurement circuit independently from its initial state and print a joint distribution.
  Use --seed to reproduce the same joint distribution. Without it, qni generates a seed and includes it in the output.
  Use --json to return shots, seed, classical bit names, values, and counts as structured data.
  In a measurement distribution, classicalBits lists columns in measurement execution order; read values by bit name.
  Measurement follows computational-basis probabilities and collapses the state before later operations.
  --symbolic prints a symbolic ket expression for supported small circuits.
  --basis currently works only with --symbolic and supports x or y for 1-qubit output, and bell for 2-qubit output.
  --latex prints the unique state vector as a ket using LaTeX notation and cannot be used with a circuit containing Measure.
  Measurement branches probabilistically and collapses the state, so there is no single unique ket to display.
  To inspect the state immediately before measurement, run qni run --latex before adding Measure to the circuit.

Options:
  [--symbolic]       # Show a 1-qubit symbolic state expression
  [--basis=BASIS]    # Show a symbolic state in a named basis such as x, y, or bell
  [--latex]          # Print the state vector as LaTeX
  [--shots N]        # Run a measurement circuit N independent times
  [--seed N]         # Use an unsigned 32-bit seed for reproducible measurement
  [--json]           # Print a machine-readable measurement distribution

Examples:
  qni run
  qni run --latex
  qni run --symbolic
  qni run --symbolic --latex
  qni run --symbolic --basis x
  qni run --symbolic --basis y
  qni run --symbolic --basis bell
  qni run --shots 100
  qni run --shots 100 --seed 42
  qni run --shots 100 --seed 42 --json`;

interface RunOptions {
  basis?: string;
  json: boolean;
  latex: boolean;
  seed?: number;
  shots: number;
  shotsSpecified: boolean;
  symbolic: boolean;
  summary?: boolean;
}

export function runRunCommand(argv: string[], context: CommandHandlerContext): number {
  if (argv.length === 2 && (argv[1] === '--help' || argv[1] === '-h')) {
    process.stdout.write(`${HELP_TEXT}\n`);
    return 0;
  }

  try {
    const options = parseRunOptions(argv);
    const circuit = currentCircuitFile(context.cwd).load();
    if (options.basis !== undefined && !options.symbolic) {
      throw new Error('--basis requires --symbolic');
    }

    const containsMeasurements = circuitContainsMeasurements(circuit);
    const distributionRequested = options.shotsSpecified || options.seed !== undefined || options.json;
    if (options.summary) {
      if (containsMeasurements || distributionRequested || options.symbolic || options.latex) {
        throw new Error('--summary requires a numeric circuit without measurements');
      }
      const amplitudes = new Simulator(circuit).numericAmplitudes();
      const entries = amplitudes.flatMap((amplitude, index) => {
        const weight = amplitude.absSquared();
        return weight > 0 ? [{ amplitude, index, weight }] : [];
      });
      entries.sort((a, b) => b.weight - a.weight);
      const lines = entries.slice(0, 16).map(({ amplitude, index }) => {
        const bits = index.toString(2).padStart(circuit.qubits, '0');
        const coefficient =
          amplitude.imaginary === 0 ? String(amplitude.real) : `(${amplitude.real},${amplitude.imaginary})`;
        return `|${bits}> ${coefficient}`;
      });
      if (entries.length > 16) lines.push(`${entries.length - 16} more nonzero amplitudes`);
      process.stdout.write(lines.join('\n') + '\n');
      return 0;
    }

    if (options.latex && distributionRequested) {
      throw new Error('--latex cannot be used with --shots, --seed, or --json');
    }
    if (containsMeasurements && options.latex) {
      throw new Error('--latex cannot be used with a circuit containing measurements');
    }
    if (containsMeasurements && options.symbolic) {
      throw new Error('--symbolic cannot be used with a circuit containing measurements');
    }
    if (!containsMeasurements && distributionRequested) {
      throw new Error('--shots, --seed, and --json require a circuit containing measurements');
    }

    const output = containsMeasurements
      ? distributionRequested
        ? renderDistribution(circuit, options)
        : new Simulator(circuit)
            .runMeasurements()
            .map(({ name, qubit, value }) => `${name ?? `q${qubit}`}=${value}`)
            .join('\n')
      : options.symbolic
        ? renderSymbolicStateVector({
            basis: options.basis,
            circuit,
            env: context.env,
            format: options.latex ? 'latex' : 'text',
            projectRoot: context.projectRoot
          })
        : options.latex
          ? renderLatexStateVector(circuit, context)
          : new Simulator(circuit).renderStateVector();

    process.stdout.write(`${output}\n`);
    return 0;
  } catch (error) {
    process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
    return 1;
  }
}

function renderLatexStateVector(
  circuit: Parameters<typeof renderSymbolicStateVector>[0]['circuit'],
  context: CommandHandlerContext
): string {
  const simulator = new Simulator(circuit);
  simulator.validateStateVectorInput();

  try {
    return renderSymbolicStateVector({
      circuit,
      env: context.env,
      format: 'latex-exact',
      projectRoot: context.projectRoot
    });
  } catch (error) {
    const safeResourceFallback =
      isSymbolicLatexResourceLimitError(error) && circuit.qubits <= MAX_SAFE_RESOURCE_FALLBACK_QUBITS;

    if (!isSymbolicLatexFallbackError(error) && !safeResourceFallback) {
      throw error;
    }

    return simulator.renderStateVectorLatex();
  }
}

function renderDistribution(circuit: Parameters<typeof sampleMeasurementDistribution>[0], options: RunOptions): string {
  const seed = options.seed ?? generateSeed();
  const distribution = sampleMeasurementDistribution(circuit, options.shots, seed);
  return options.json ? JSON.stringify(distribution, null, 2) : formatMeasurementDistribution(distribution);
}

function parseRunOptions(argv: readonly string[]): RunOptions {
  const options: RunOptions = {
    json: false,
    latex: false,
    shots: 1,
    shotsSpecified: false,
    symbolic: false
  };
  let index = 1;

  while (index < argv.length) {
    const argument = argv[index];

    if (argument === '--summary') {
      options.summary = true;
      index += 1;
      continue;
    }

    if (argument === '--symbolic') {
      options.symbolic = true;
      index += 1;
      continue;
    }
    if (argument === '--json') {
      options.json = true;
      index += 1;
      continue;
    }
    if (argument === '--latex') {
      options.latex = true;
      index += 1;
      continue;
    }
    if (argument === '--basis' || argument === '--shots' || argument === '--seed') {
      const value = argv[index + 1];
      if (value === undefined || value.startsWith('-')) {
        if (argument === '--basis') {
          options.basis = 'basis';
          index += 1;
          continue;
        }
        setNumericOption(options, argument, value);
      }
      if (argument === '--basis') {
        options.basis = value;
      } else {
        setNumericOption(options, argument, value);
      }
      index += 2;
      continue;
    }
    if (argument.startsWith('--basis=')) {
      options.basis = argument.slice('--basis='.length);
      index += 1;
      continue;
    }
    if (argument.startsWith('--shots=')) {
      setNumericOption(options, '--shots', argument.slice('--shots='.length));
      index += 1;
      continue;
    }
    if (argument.startsWith('--seed=')) {
      setNumericOption(options, '--seed', argument.slice('--seed='.length));
      index += 1;
      continue;
    }

    throw new Error(thorArgumentsError('qni simulate', [argument], 'qni run'));
  }

  return options;
}

function setNumericOption(
  options: { seed?: number; shots: number; shotsSpecified: boolean },
  option: '--seed' | '--shots',
  rawValue: string | undefined
): void {
  const value = rawValue === undefined || rawValue.trim() === '' ? Number.NaN : Number(rawValue);

  if (option === '--shots') {
    if (!Number.isSafeInteger(value) || value <= 0) {
      throw new Error('--shots must be a positive integer');
    }
    options.shots = value;
    options.shotsSpecified = true;
    return;
  }

  options.seed = validateSeed(value);
}
