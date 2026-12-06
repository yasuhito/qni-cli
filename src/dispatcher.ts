import { runAddCommand } from './commands/add_command';
import { runBenchmarkCommand } from './commands/benchmark_command';
import { runBlochCommand } from './commands/bloch_command';
import { runCheckCommand } from './commands/check_command';
import { runClearCommand } from './commands/clear_command';
import { runExportCommand } from './commands/export_command';
import { runGateCommand } from './commands/gate_command';
import { runHelpCommand } from './commands/help_command';
import { runExpectCommand } from './commands/expect_command';
import { runRemoveCommand } from './commands/remove_command';
import { runResearchCommand } from './commands/research_command';
import { runRunCommand } from './commands/run_command';
import { runStateCommand } from './commands/state_command';
import { runVariableCommand } from './commands/variable_command';
import { runViewCommand } from './commands/view_command';

export interface CommandHandlerContext {
  readonly cwd: string;
  readonly env: NodeJS.ProcessEnv;
  readonly projectRoot: string;
}

export type CommandHandler = (argv: string[], context: CommandHandlerContext) => number;
export type RouteTarget = 'typescript';

export interface DispatcherOptions {
  cwd: string;
  env: NodeJS.ProcessEnv;
  projectRoot: string;
}

interface CommandRoute {
  handler: CommandHandler;
  target: RouteTarget;
}

const TYPESCRIPT_ROUTES = new Map<string, CommandHandler>([
  ['', runHelpCommand],
  ['--help', runHelpCommand],
  ['-h', runHelpCommand],
  ['help', runHelpCommand],
  ['add', runAddCommand],
  ['benchmark', runBenchmarkCommand],
  ['bloch', runBlochCommand],
  ['check', runCheckCommand],
  ['clear', runClearCommand],
  ['export', runExportCommand],
  ['expect', runExpectCommand],
  ['gate', runGateCommand],
  ['rm', runRemoveCommand],
  ['research', runResearchCommand],
  ['run', runRunCommand],
  ['state', runStateCommand],
  ['variable', runVariableCommand],
  ['view', runViewCommand]
]);

export function createDispatcher(options: DispatcherOptions): Dispatcher {
  return new Dispatcher(options);
}

export class Dispatcher {
  private readonly cwd: string;
  private readonly env: NodeJS.ProcessEnv;
  private readonly projectRoot: string;

  constructor(options: DispatcherOptions) {
    this.cwd = options.cwd;
    this.env = options.env;
    this.projectRoot = options.projectRoot;
  }

  run(argv: string[]): number {
    const route = this.routeFor(argv);

    return route.handler(argv, {
      cwd: this.cwd,
      env: this.env,
      projectRoot: this.projectRoot
    });
  }

  private routeFor(argv: string[]): CommandRoute {
    return {
      handler: TYPESCRIPT_ROUTES.get(argv[0] ?? '') ?? runHelpCommand,
      target: 'typescript'
    };
  }
}
