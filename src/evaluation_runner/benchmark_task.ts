import { readFileSync } from "node:fs";
import {
  parseParameterizedSpecification,
  PARAMETERIZED_PROTOCOL,
  type ParameterizedSpecification,
} from "./parameterized_circuit";
import {
  parseSymbolicSpecification,
  type SymbolicSpecification,
} from "./symbolic_grading";
import { parseDocument } from "yaml";

import { normalizeCircuit, type CircuitData } from "../circuit_file";
import {
  validateReferenceCircuit,
  validateRandomProbeTolerance,
  validateUnitaryTolerance,
  type RandomProbes,
} from "./reference_circuit";
import { splitCommandLine } from "../qni_command_line";

export interface BenchmarkTask {
  readonly symbolic?: SymbolicSpecification;
  readonly parameterized?: ParameterizedSpecification;
  readonly allowedCommands: readonly AllowedCommand[];
  readonly availableGates: readonly string[];
  readonly checks: BenchmarkChecks;
  readonly gradingCases: readonly BenchmarkGradingCase[];
  readonly hasExplicitGradingCases?: boolean;
  readonly id: string;
  readonly title: string;
}

interface ParsedQniCommand {
  readonly argv: readonly string[];
  readonly source: string;
}

export interface AllowedCommand {
  readonly argv: readonly string[];
  readonly source: string;
}

export interface BenchmarkSetupCommand {
  readonly argv: readonly string[];
  readonly source: string;
}

export interface BenchmarkGradingCase {
  readonly checks: BenchmarkChecks;
  readonly id: string;
  readonly setupCommands: readonly BenchmarkSetupCommand[];
}

export interface BenchmarkChecks {
  readonly items: readonly BenchmarkCheck[];
  readonly tolerance: number;
}

export type BenchmarkCheck = ExpectCheck | RunCheck | UnitaryCheck;

export interface UnitaryCheck {
  readonly type: "unitary";
  readonly referenceCircuit: CircuitData;
  readonly upToGlobalPhase?: boolean;
  readonly randomProbes?: RandomProbes;
}

export interface RunCheck {
  readonly expected: readonly ExpectedAmplitude[];
  readonly type: "run";
  readonly upToGlobalPhase?: boolean;
}

export interface ExpectCheck {
  readonly expected: readonly ExpectedExpectation[];
  readonly type: "expect";
}

export interface ExpectedAmplitude {
  readonly amplitude: ComplexAmplitude;
  readonly basis: string;
}

export interface ExpectedExpectation {
  readonly pauli: string;
  readonly value: number;
}

export interface ComplexAmplitude {
  readonly imaginary: number;
  readonly real: number;
}

type FrontmatterRecord = Readonly<Record<string, unknown>>;

class BenchmarkTaskError extends Error {}

/** Routing metadata survives a broken check/reference without hiding its error. */
export function benchmarkTaskSubmissionProtocol(
  taskPath: string
):
  | SymbolicSpecification["protocol"]
  | typeof PARAMETERIZED_PROTOCOL
  | undefined {
  try {
    const frontmatter = frontmatterRecord(
      frontmatterOf(readFileSync(taskPath, "utf8"))
    );
    if (
      isRecord(frontmatter.parameterized) &&
      frontmatter.parameterized.protocol === PARAMETERIZED_PROTOCOL
    )
      return PARAMETERIZED_PROTOCOL;
    return isRecord(frontmatter.symbolic) &&
      frontmatter.symbolic.protocol === "neutral-symbolic-circuit-json-v1"
      ? "neutral-symbolic-circuit-json-v1"
      : undefined;
  } catch {
    return undefined;
  }
}

const IMPLICIT_GRADING_CASE_ID = "default";

export function loadBenchmarkTask(taskPath: string): BenchmarkTask {
  const frontmatter = frontmatterRecord(
    frontmatterOf(readFileSync(taskPath, "utf8"))
  );
  const allowedCommands = parseAllowedCommands(frontmatter);
  const availableGates = parseAvailableGates(frontmatter);
  const parameterized =
    frontmatter.parameterized === undefined
      ? undefined
      : parseParameterizedSpecification(frontmatter.parameterized);
  if (
    parameterized &&
    (hasValue(frontmatter, "checks") ||
      hasValue(frontmatter, "grading_cases") ||
      hasValue(frontmatter, "symbolic"))
  )
    throw new BenchmarkTaskError(
      "parameterized grading must not include other grading specifications"
    );
  const hasExplicitGradingCases =
    Boolean(parameterized) || hasValue(frontmatter, "grading_cases");
  const symbolic =
    frontmatter.symbolic === undefined
      ? undefined
      : parseSymbolicSpecification(frontmatter.symbolic);
  if (
    symbolic &&
    (hasExplicitGradingCases || hasValue(frontmatter, "checks"))
  ) {
    throw new BenchmarkTaskError(
      "symbolic grading must not include numeric checks"
    );
  }
  const gradingCases =
    symbolic || parameterized
      ? [
          {
            id: "default",
            setupCommands: [],
            checks: { items: [], tolerance: 0 },
          },
        ]
      : parseGradingCases(frontmatter, hasExplicitGradingCases);

  return {
    allowedCommands,
    availableGates,
    ...(symbolic ? { symbolic } : {}),
    ...(parameterized ? { parameterized } : {}),
    checks: compatibleChecks(gradingCases),
    gradingCases,
    hasExplicitGradingCases,
    id: scalarValue(frontmatter, "id"),
    title: scalarValue(frontmatter, "title"),
  };
}

function compatibleChecks(
  gradingCases: readonly BenchmarkGradingCase[]
): BenchmarkChecks {
  return (
    gradingCases.find(
      (gradingCase) => gradingCase.id === IMPLICIT_GRADING_CASE_ID
    ) ?? gradingCases[0]
  ).checks;
}

function frontmatterOf(markdown: string): string {
  const match = /^---\r?\n(?<frontmatter>[\s\S]*?)\r?\n---(?:\r?\n|$)/u.exec(
    markdown
  );

  if (!match?.groups) {
    throw new BenchmarkTaskError(
      "benchmark task file must start with YAML frontmatter"
    );
  }

  return match.groups.frontmatter;
}

function frontmatterRecord(frontmatter: string): FrontmatterRecord {
  const document = parseDocument(frontmatter);
  const firstError = document.errors[0];

  if (firstError) {
    throw new BenchmarkTaskError(
      `invalid YAML frontmatter: ${firstYamlErrorLine(firstError)}`
    );
  }

  const value = document.toJS() as unknown;

  if (!isRecord(value)) {
    throw new BenchmarkTaskError("YAML frontmatter must be a mapping");
  }

  return value;
}

function firstYamlErrorLine(error: Error): string {
  return error.message.split(/\r?\n/u)[0] ?? error.message;
}

function parseAllowedCommands(
  frontmatter: FrontmatterRecord
): AllowedCommand[] {
  return frontmatterListValues(frontmatter, "allowed_commands").map((source) =>
    parseQniCommand(
      source,
      "allowed_commands entries must start with a qni subcommand"
    )
  );
}

function parseAvailableGates(frontmatter: FrontmatterRecord): string[] {
  return frontmatterListValues(frontmatter, "available_gates", "gate").map(
    (source) => {
      const gate = source.trim();

      if (gate.length === 0) {
        throw new BenchmarkTaskError(
          "available_gates entries must not be empty"
        );
      }

      return gate;
    }
  );
}

function frontmatterListValues(
  frontmatter: FrontmatterRecord,
  key: string,
  itemName = "item"
): string[] {
  const value = requiredValue(frontmatter, key);

  if (!Array.isArray(value)) {
    throw new BenchmarkTaskError(`${key} must list at least one ${itemName}`);
  }

  if (value.length === 0) {
    throw new BenchmarkTaskError(`${key} must list at least one ${itemName}`);
  }

  return value.map((item) => stringListValue(item, key));
}

function parseChecks(frontmatter: FrontmatterRecord): BenchmarkChecks {
  const checks = recordValue(frontmatter, "checks");

  const items = parseCheckItems(checks);
  const tolerance = checksTolerance(checks);
  if (items.some((item) => item.type === "unitary")) {
    if (typeof checks.tolerance !== "number") {
      throw new BenchmarkTaskError(
        "unitary checks.tolerance must be a finite non-negative number"
      );
    }
    validateUnitaryTolerance(tolerance);
    if (items.some((item) => item.type === "unitary" && item.randomProbes))
      validateRandomProbeTolerance(tolerance);
  }
  return { items, tolerance };
}

function parseGradingCases(
  frontmatter: FrontmatterRecord,
  hasExplicitGradingCases: boolean
): BenchmarkGradingCase[] {
  const hasRootChecks = hasValue(frontmatter, "checks");

  if (hasRootChecks && hasExplicitGradingCases) {
    throw new BenchmarkTaskError(
      "checks and grading_cases must not both be specified"
    );
  }

  if (hasExplicitGradingCases) {
    return parseExplicitGradingCases(frontmatter);
  }

  return [
    {
      checks: parseChecks(frontmatter),
      id: IMPLICIT_GRADING_CASE_ID,
      setupCommands: [],
    },
  ];
}

function parseExplicitGradingCases(
  frontmatter: FrontmatterRecord
): BenchmarkGradingCase[] {
  const cases = requiredValue(frontmatter, "grading_cases");

  if (!Array.isArray(cases) || cases.length === 0) {
    throw new BenchmarkTaskError("grading_cases must list at least one case");
  }

  const seenIds = new Set<string>();

  return cases.map((item) => {
    const gradingCase = requiredRecord(
      item,
      "grading_cases entries must be mappings"
    );
    const id = nonEmptyScalarValue(
      gradingCase,
      "id",
      "grading_cases id must not be empty"
    );

    if (seenIds.has(id)) {
      throw new BenchmarkTaskError(`duplicate grading_cases id: ${id}`);
    }

    seenIds.add(id);

    return {
      checks: parseChecks(gradingCase),
      id,
      setupCommands: parseSetupCommands(gradingCase),
    };
  });
}

function parseSetupCommands(
  gradingCase: FrontmatterRecord
): BenchmarkSetupCommand[] {
  const setupCommands = gradingCase.setup_commands;

  if (setupCommands === undefined) {
    return [];
  }

  if (!Array.isArray(setupCommands)) {
    throw new BenchmarkTaskError(
      "setup_commands must be a list of qni subcommands"
    );
  }

  return setupCommands
    .map((item) => stringListValue(item, "setup_commands"))
    .map((source) =>
      parseQniCommand(
        source,
        "setup_commands entries must start with a qni subcommand"
      )
    );
}

function checksTolerance(checks: FrontmatterRecord): number {
  return parseNumber(
    requiredValue(checks, "tolerance", "checks.tolerance is required")
  );
}

function parseCheckItems(checks: FrontmatterRecord): BenchmarkCheck[] {
  const items = requiredValue(checks, "items", "checks.items is required");

  if (!Array.isArray(items) || items.length === 0) {
    throw new BenchmarkTaskError("checks.items must list at least one item");
  }

  return items.map(parseCheckItem);
}

function parseCheckItem(item: unknown): BenchmarkCheck {
  const check = requiredRecord(item, "checks.items entries must be mappings");
  const type = scalarValue(check, "type");
  if (type !== "unitary" && hasValue(check, "random_probes"))
    throw new BenchmarkTaskError(
      "random_probes is only supported for unitary checks"
    );

  switch (type) {
    case "expect":
      if (hasValue(check, "up_to_global_phase")) {
        throw new BenchmarkTaskError(
          "up_to_global_phase is only supported for run and unitary checks"
        );
      }
      return { expected: parseExpectedExpectations(check), type: "expect" };
    case "unitary": {
      const reference = requiredRecord(
        requiredValue(check, "reference_circuit"),
        "reference_circuit must be a mapping"
      );
      if (hasValue(reference, "initial_state")) {
        throw new BenchmarkTaskError(
          "reference_circuit must not specify initial_state"
        );
      }
      const referenceCircuit = normalizeCircuit(reference);
      const probes = check.random_probes;
      let randomProbes: RandomProbes | undefined;
      if (hasValue(check, "random_probes")) {
        const { seed, count } = requiredRecord(
          probes,
          "random_probes must be a mapping"
        );
        if (
          typeof seed !== "string" ||
          !/^[a-f0-9]{64}$/u.test(seed) ||
          typeof count !== "number" ||
          !Number.isInteger(count) ||
          count < 8 ||
          count > 16
        )
          throw new BenchmarkTaskError(
            "random_probes requires a 64-digit lowercase hex seed and an integer count from 8 to 16"
          );
        randomProbes = { seed, count };
      }
      validateReferenceCircuit(referenceCircuit, randomProbes);
      return {
        type: "unitary",
        referenceCircuit,
        ...(randomProbes ? { randomProbes } : {}),
        ...parseGlobalPhaseOption(check),
      };
    }
    case "run":
      return {
        expected: parseExpectedAmplitudes(check),
        type: "run",
        ...parseGlobalPhaseOption(check),
      };
    default:
      throw new BenchmarkTaskError(`unsupported check type: ${type}`);
  }
}

function parseGlobalPhaseOption(
  check: FrontmatterRecord
): Pick<RunCheck, "upToGlobalPhase"> {
  if (!hasValue(check, "up_to_global_phase")) {
    return {};
  }

  if (typeof check.up_to_global_phase !== "boolean") {
    throw new BenchmarkTaskError("up_to_global_phase must be a boolean");
  }

  return { upToGlobalPhase: check.up_to_global_phase };
}

function parseExpectedAmplitudes(
  check: FrontmatterRecord
): ExpectedAmplitude[] {
  const expected = expectedList(
    check,
    "run check expected amplitudes are required"
  );

  return expected.map((item) => {
    const entry = requiredRecord(
      item,
      "run check expected amplitudes must be mappings"
    );
    const amplitude = recordValue(entry, "amplitude");

    return {
      amplitude: {
        imaginary: parseNumber(requiredValue(amplitude, "imaginary")),
        real: parseNumber(requiredValue(amplitude, "real")),
      },
      basis: scalarValue(entry, "basis"),
    };
  });
}

function parseExpectedExpectations(
  check: FrontmatterRecord
): ExpectedExpectation[] {
  const expected = expectedList(
    check,
    "expect check expected values are required"
  );

  return expected.map((item) => {
    const entry = requiredRecord(
      item,
      "expect check expected values must be mappings"
    );
    const pauli = scalarValue(entry, "pauli").toUpperCase();

    if (pauli.length === 0) {
      throw new BenchmarkTaskError("expect check pauli must not be empty");
    }

    return {
      pauli,
      value: parseNumber(requiredValue(entry, "value")),
    };
  });
}

function expectedList(
  check: FrontmatterRecord,
  errorMessage: string
): readonly unknown[] {
  const expected = check.expected;

  if (!Array.isArray(expected) || expected.length === 0) {
    throw new BenchmarkTaskError(errorMessage);
  }

  return expected;
}

function recordValue(
  record: FrontmatterRecord,
  key: string
): FrontmatterRecord {
  return requiredRecord(requiredValue(record, key), `${key} must be a mapping`);
}

function requiredRecord(
  value: unknown,
  errorMessage: string
): FrontmatterRecord {
  if (!isRecord(value)) {
    throw new BenchmarkTaskError(errorMessage);
  }

  return value;
}

function requiredValue(
  record: FrontmatterRecord,
  key: string,
  errorMessage = `${key} is required`
): unknown {
  const value = record[key];

  if (value === undefined) {
    throw new BenchmarkTaskError(errorMessage);
  }

  return value;
}

function hasValue(record: FrontmatterRecord, key: string): boolean {
  return record[key] !== undefined;
}

function scalarValue(record: FrontmatterRecord, key: string): string {
  const value = requiredValue(record, key);

  if (typeof value !== "string") {
    throw new BenchmarkTaskError(`${key} must be a string`);
  }

  return value;
}

function nonEmptyScalarValue(
  record: FrontmatterRecord,
  key: string,
  errorMessage: string
): string {
  const value = scalarValue(record, key).trim();

  if (value.length === 0) {
    throw new BenchmarkTaskError(errorMessage);
  }

  return value;
}

function stringListValue(value: unknown, key: string): string {
  if (typeof value !== "string") {
    throw new BenchmarkTaskError(`${key} entries must be strings`);
  }

  return value;
}

function parseQniCommand(
  source: string,
  errorPrefix: string
): ParsedQniCommand {
  const argv = splitCommandLine(source);

  if (argv[0] !== "qni" || argv.length < 2) {
    throw new BenchmarkTaskError(`${errorPrefix}: ${source}`);
  }

  return {
    argv: argv.slice(1),
    source: argv.join(" "),
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function parseNumber(value: unknown): number {
  const result = typeof value === "number" ? value : Number(String(value));

  if (Number.isNaN(result)) {
    throw new BenchmarkTaskError(`invalid number: ${String(value)}`);
  }

  return result;
}
