import { CircuitFileError, currentCircuitFile } from '../circuit_file';
import type { CommandHandlerContext } from '../dispatcher';
import { TextRenderer } from '../view/text_renderer';
import { thorArgumentsError } from './thor_compatibility';

const HELP_TEXT = `Usage:
  qni view [--steps START:END]

Overview:
  Render ./circuit.json as an ASCII circuit diagram.
  Output uses plain box-drawing text in non-TTY contexts.
  --steps selects a zero-based interval with an exclusive end.

Examples:
  qni view
`;

export function runViewCommand(argv: string[], context: CommandHandlerContext): number {
  if (helpRequest(argv)) {
    process.stdout.write(HELP_TEXT);
    return 0;
  }

  try {
    const range = argv.length === 3 && argv[1] === '--steps' ? /^(\d+):(\d+)$/u.exec(argv[2]) : null;
    if (argv.length > 1 && !range) {
      throw new CircuitFileError(thorArgumentsError('qni view', argv.slice(1), 'qni view'));
    }
    const circuit = currentCircuitFile(context.cwd).load();
    let diagram = circuit;
    if (range) {
      const start = Number(range[1]);
      const end = Math.min(Number(range[2]), circuit.cols.length);
      if (!Number.isSafeInteger(start) || !Number.isSafeInteger(Number(range[2])) || Number(range[2]) <= start)
        throw new CircuitFileError('--steps requires a nonempty interval START:END');
      if (start >= circuit.cols.length && start !== 0) throw new CircuitFileError('--steps starts after the last step');
      process.stdout.write(`Steps ${start}:${end} of ${circuit.cols.length}\n`);
      diagram = { ...circuit, cols: circuit.cols.slice(start, end) };
    }
    const renderer = new TextRenderer(diagram, {
      style: process.stdout.isTTY ? 'colorized' : 'plain'
    });

    process.stdout.write(`${renderer.render()}\n`);
    return 0;
  } catch (error) {
    if (error instanceof CircuitFileError) {
      process.stderr.write(`${error.message}\n`);
      return 1;
    }

    throw error;
  }
}

function helpRequest(argv: string[]): boolean {
  return argv.length === 2 && (argv[1] === '--help' || argv[1] === '-h');
}
