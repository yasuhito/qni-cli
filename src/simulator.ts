import { AngleExpression, AngleExpressionError } from './angle_expression';
import { Complex } from './complex';
import type { CircuitData } from './circuit_file';
import { parseCircuitOperationSlot, type ParsedCircuitOperation } from './circuit_operation';
import {
  InitialStateError,
  initialStateQubitCount,
  resolveNumericInitialState,
  validateNumericInitialState
} from './initial_state';
import {
  samplePauliExpectationValues,
  type PauliExpectationEstimation
} from './pauli_measurement';

export class SimulatorError extends Error {}

export interface ExpectationValue {
  readonly pauliString: string;
  readonly value: number;
}

export interface MeasurementResult {
  readonly name?: string;
  readonly qubit: number;
  readonly value: 0 | 1;
}

export interface StateVectorExportPayload {
  readonly amplitudes: readonly StateVectorExportedAmplitude[];
  readonly qubits: number;
}

export interface StateVectorExportedAmplitude {
  readonly imag: number;
  readonly real: number;
}

type GateOperator = (zero: Complex, one: Complex) => [Complex, Complex];

const CONTROL_SYMBOL = '•';
const EMPTY_SLOT = 1;
const H_SCALE = 1 / Math.sqrt(2);
const MAX_IN_MEMORY_QUBITS = 30;
const SWAP_SYMBOL = 'Swap';

export function circuitContainsMeasurements(circuit: Pick<CircuitData, 'cols'>): boolean {
  return circuit.cols.some((col) =>
    col.some((slot) => {
      const operation = parseCircuitOperationSlot(slot);
      return operation?.kind === 'measurement' || operation?.classicalCondition !== undefined;
    })
  );
}

const FIXED_GATE_OPERATORS = new Map<string, GateOperator>([
  ['H', (zero, one) => [zero.add(one).multiply(H_SCALE), zero.subtract(one).multiply(H_SCALE)]],
  ['S', (zero, one) => [zero, new Complex(0, 1).multiply(one)]],
  ['S†', (zero, one) => [zero, new Complex(0, -1).multiply(one)]],
  ['T', phaseGate(Math.PI / 4)],
  ['T†', phaseGate(-Math.PI / 4)],
  ['X', (zero, one) => [one, zero]],
  [
    'X^½',
    (zero, one) => [
      new Complex(0.5, 0.5).multiply(zero).add(new Complex(0.5, -0.5).multiply(one)),
      new Complex(0.5, -0.5).multiply(zero).add(new Complex(0.5, 0.5).multiply(one))
    ]
  ],
  ['Y', (zero, one) => [new Complex(0, -1).multiply(one), new Complex(0, 1).multiply(zero)]],
  ['Z', (zero, one) => [zero, one.multiply(-1)]]
]);

export class Simulator {
  private readonly data: CircuitData;

  constructor(data: CircuitData) {
    this.data = data;
  }

  renderStateVector(): string {
    return this.stateVector().toCsv();
  }

  renderStateVectorLatex(): string {
    return this.stateVector().toLatex();
  }

  runMeasurements(random: () => number = Math.random): readonly MeasurementResult[] {
    try {
      validateNumericQubitCount(this.data.qubits);
      const classicalBits = new Map<string, 0 | 1>();
      const results: MeasurementResult[] = [];
      let stateVector = this.startingStateVector();

      for (const [step, col] of this.data.cols.entries()) {
        stateVector = new StepOperation(col, this.gateOperatorFor.bind(this)).applyWithMeasurements(
          stateVector,
          results,
          classicalBits,
          random,
          step
        );
      }

      return results;
    } catch (error) {
      if (error instanceof AngleExpressionError || error instanceof InitialStateError) {
        throw new SimulatorError(error.message);
      }

      throw error;
    }
  }

  renderExpectationValues(pauliStrings: readonly string[]): string {
    return this.expectationValues(pauliStrings)
      .map(({ pauliString, value }) => `${pauliString}=${formatRubyFloat(value)}`)
      .join('\n');
  }

  renderExpectationValuesLatex(pauliStrings: readonly string[]): string {
    return this.expectationValues(pauliStrings)
      .map(({ pauliString, value }) => `\\langle ${pauliString} \\rangle = ${formatRubyFloat(value)}`)
      .join('\n');
  }

  estimateExpectationValues(
    pauliStrings: readonly string[],
    shots: number,
    random: () => number
  ): PauliExpectationEstimation {
    const stateVector = this.stateVector();
    stateVector.validatePauliStrings(pauliStrings);
    return samplePauliExpectationValues(
      pauliStrings,
      shots,
      random,
      (axes) => stateVector.measurementProbabilities(axes)
    );
  }

  expectationValues(pauliStrings: readonly string[]): readonly ExpectationValue[] {
    const stateVector = this.stateVector();
    return pauliStrings.map((pauliString) => {
      const expectation = stateVector.expectation(pauliString);
      const value = normalizedScalar(expectation.real);

      if (
        !Number.isFinite(expectation.imaginary) ||
        Math.abs(expectation.imaginary) > stateVector.expectationRoundingTolerance()
      ) {
        throw new SimulatorError(`expectation value is not real: ${pauliString}`);
      }

      if (!Number.isFinite(value)) {
        throw new SimulatorError(`expectation value is not finite: ${pauliString}`);
      }

      return { pauliString, value };
    });
  }

  exportPayload(): StateVectorExportPayload {
    return this.stateVector().exportPayload();
  }

  numericAmplitudes(initial?: readonly Complex[]): readonly Complex[] {
    if (initial !== undefined && initial.length !== stateVectorSize(this.data.qubits)) {
      throw new SimulatorError('input width must match the circuit');
    }
    return this.stateVector(initial).copyAmplitudes();
  }

  numericInitialAmplitudes(): readonly Complex[] {
    return this.startingStateVector().copyAmplitudes();
  }

  validateStateVectorInput(): void {
    try {
      validateQubitCount(this.data.qubits);
      this.validateInitialStateInput();
      this.data.cols.forEach((col) => new StepOperation(col, this.gateOperatorFor.bind(this)).validate());
    } catch (error) {
      if (error instanceof AngleExpressionError || error instanceof InitialStateError) {
        throw new SimulatorError(error.message);
      }

      throw error;
    }
  }

  private stateVector(initial?: readonly Complex[]): StateVector {
    try {
      validateNumericQubitCount(this.data.qubits);

      return this.data.cols.reduce(
        (current, col) => new StepOperation(col, this.gateOperatorFor.bind(this)).apply(current),
        initial === undefined ? this.startingStateVector() : new StateVector(this.data.qubits, initial)
      );
    } catch (error) {
      if (
        error instanceof AngleExpressionError ||
        error instanceof InitialStateError ||
        error instanceof PauliStringError
      ) {
        throw new SimulatorError(error.message);
      }

      throw error;
    }
  }

  private validateInitialStateInput(): void {
    if (this.data.initial_state == null) {
      return;
    }

    ensureInitialStateFitsCircuit(initialStateQubitCount(this.data.initial_state), this.data.qubits);
    validateNumericInitialState(this.data.initial_state, this.variables());
  }

  private startingStateVector(): StateVector {
    if (this.data.initial_state == null) {
      return StateVector.zero(this.data.qubits);
    }

    const initialQubits = initialStateQubitCount(this.data.initial_state);
    ensureInitialStateFitsCircuit(initialQubits, this.data.qubits);

    return new StateVector(
      this.data.qubits,
      expandInitialState(
        resolveNumericInitialState(this.data.initial_state, this.variables()),
        initialQubits,
        this.data.qubits
      )
    );
  }

  private gateOperatorFor(gate: unknown): GateOperator {
    const gateName = String(gate);
    const fixedGate = FIXED_GATE_OPERATORS.get(gateName);

    if (fixedGate) {
      return fixedGate;
    }

    const angledGate = angledGateOperator(gateName, this.variables());

    if (!angledGate) {
      throw new SimulatorError(`unsupported gate for run: ${JSON.stringify(gateName)}`);
    }

    return angledGate;
  }

  private variables(): Readonly<Record<string, string>> {
    return this.data.variables ?? {};
  }
}

class StateVector {
  private readonly amplitudes: readonly Complex[];
  private readonly qubits: number;

  static zero(qubits: number): StateVector {
    const amplitudes = Array.from({ length: stateVectorSize(qubits) }, () => new Complex(0));
    amplitudes[0] = new Complex(1);

    return new StateVector(qubits, amplitudes, false);
  }

  static formatAmplitude(amplitude: Complex): string {
    const real = normalizedScalar(amplitude.real);
    const imaginary = normalizedScalar(amplitude.imaginary);

    if (imaginary === 0) {
      return formatRubyFloat(real);
    }

    if (real === 0) {
      return `${formatRubyFloat(imaginary)}i`;
    }

    return `${formatRubyFloat(real)}${imaginary > 0 ? '+' : ''}${formatRubyFloat(imaginary)}i`;
  }

  constructor(qubits: number, amplitudes: readonly Complex[], copy = true) {
    this.qubits = qubits;
    this.amplitudes = copy ? [...amplitudes] : amplitudes;
  }

  applySingleQubitGate(qubit: number, gateOperator: GateOperator): StateVector {
    return this.applyGateLayout(new SingleQubitGateLayout(this.qubits, qubit, gateOperator));
  }

  applyControlledSingleQubitGate(
    controls: readonly number[],
    qubit: number,
    gateOperator: GateOperator
  ): StateVector {
    return this.applyGateLayout(new ControlledSingleQubitGateLayout(this.qubits, qubit, controls, gateOperator));
  }

  measure(qubit: number, random: () => number): { stateVector: StateVector; value: 0 | 1 } {
    const mask = bitMask(this.qubits, qubit);
    const zeroProbability = this.amplitudes.reduce(
      (sum, amplitude, index) => sum + (bitSet(index, mask) ? 0 : amplitude.absSquared()),
      0
    );
    const value: 0 | 1 = random() < zeroProbability ? 0 : 1;
    const probability = value === 0 ? zeroProbability : 1 - zeroProbability;

    if (probability <= 0) {
      throw new SimulatorError(`measurement selected an impossible outcome for q${qubit}`);
    }

    const scale = 1 / Math.sqrt(probability);
    const amplitudes = this.amplitudes.map((amplitude, index) =>
      bitSet(index, mask) === (value === 1) ? amplitude.multiply(scale) : new Complex(0)
    );

    return {
      stateVector: new StateVector(this.qubits, amplitudes, false),
      value
    };
  }

  applySwap(firstQubit: number, secondQubit: number): StateVector {
    return this.applyControlledSwap([], firstQubit, secondQubit);
  }

  applyControlledSwap(controls: readonly number[], firstQubit: number, secondQubit: number): StateVector {
    const firstMask = bitMask(this.qubits, firstQubit);
    const secondMask = bitMask(this.qubits, secondQubit);
    const controlMasks = controls.map((control) => bitMask(this.qubits, control));
    const result = Array.from({ length: this.amplitudes.length }, () => new Complex(0));

    this.amplitudes.forEach((amplitude, index) => {
      const inactiveControl = controlMasks.some((controlMask) => !bitSet(index, controlMask));
      const destination =
        inactiveControl || bitSet(index, firstMask) === bitSet(index, secondMask)
          ? index
          : index ^ firstMask ^ secondMask;
      result[destination] = amplitude;
    });

    return new StateVector(this.qubits, result, false);
  }

  expectation(pauliString: string): Complex {
    const observable = new PauliString(pauliString, this.qubits);

    return this.amplitudes.reduce((sum, amplitude, index) => {
      const mapped = observable.mappedState(index);
      return sum.add(
        this.amplitudes[mapped.index].conjugate().multiply(mapped.phase).multiply(amplitude)
      );
    }, new Complex(0));
  }

  expectationRoundingTolerance(): number {
    return Number.EPSILON * this.amplitudes.length;
  }

  validatePauliStrings(pauliStrings: readonly string[]): void {
    pauliStrings.forEach((pauliString) => new PauliString(pauliString, this.qubits));
  }

  measurementProbabilities(axes: string): readonly number[] {
    let rotated: StateVector = this;
    for (const [qubit, axis] of [...axes].entries()) {
      if (axis === 'X') {
        rotated = rotated.applySingleQubitGate(qubit, requiredFixedGate('H'));
      } else if (axis === 'Y') {
        rotated = rotated
          .applySingleQubitGate(qubit, requiredFixedGate('S†'))
          .applySingleQubitGate(qubit, requiredFixedGate('H'));
      }
    }
    return rotated.amplitudes.map((amplitude) => amplitude.absSquared());
  }

  toCsv(): string {
    return this.amplitudes.map((amplitude) => StateVector.formatAmplitude(amplitude)).join(',');
  }

  toLatex(): string {
    const terms = this.amplitudes.flatMap((amplitude, index) => {
      const formatted = formatRoundedAmplitude(amplitude);
      if (formatted === '0.0') {
        return [];
      }

      const mixedComplex = roundedScalar(amplitude.real) !== 0 && roundedScalar(amplitude.imaginary) !== 0;
      const negative = !mixedComplex && formatted.startsWith('-');
      const coefficient = negative ? formatted.slice(1) : formatted;
      const wrappedCoefficient = mixedComplex ? `(${coefficient})` : coefficient;
      const basis = index.toString(2).padStart(this.qubits, '0');
      const term = `${coefficient === '1.0' ? '' : wrappedCoefficient}\\ket{${basis}}`;

      return [{ negative, term }];
    });

    if (terms.length === 0) {
      return '0';
    }

    return terms
      .map(({ negative, term }, index) => {
        if (index === 0) {
          return negative ? `-${term}` : term;
        }
        return `${negative ? '-' : '+'} ${term}`;
      })
      .join(' ');
  }

  exportPayload(): StateVectorExportPayload {
    return {
      amplitudes: this.amplitudes.map((amplitude) => ({
        imag: normalizedScalar(amplitude.imaginary),
        real: normalizedScalar(amplitude.real)
      })),
      qubits: this.qubits
    };
  }

  copyAmplitudes(): readonly Complex[] {
    return [...this.amplitudes];
  }

  private applyGateLayout(layout: SingleQubitGateLayout): StateVector {
    const result = [...this.amplitudes];

    for (let blockIndex = 0; blockIndex < this.amplitudes.length / layout.blockSize; blockIndex += 1) {
      layout.applyBlock(result, this.amplitudes, blockIndex * layout.blockSize);
    }

    return new StateVector(this.qubits, result, false);
  }
}

class SingleQubitGateLayout {
  readonly blockSize: number;
  protected readonly gateOperator: GateOperator;
  protected readonly qubits: number;
  protected readonly stride: number;

  constructor(qubits: number, qubit: number, gateOperator: GateOperator) {
    this.qubits = qubits;
    this.stride = 1 << (qubits - qubit - 1);
    this.blockSize = this.stride * 2;
    this.gateOperator = gateOperator;
  }

  applyBlock(result: Complex[], source: readonly Complex[], baseIndex: number): void {
    this.eachTransformedPair(source, baseIndex, (zeroIndex, transformed) => {
      result[zeroIndex] = transformed[0];
      result[zeroIndex + this.stride] = transformed[1];
    });
  }

  protected eachTransformedPair(
    source: readonly Complex[],
    baseIndex: number,
    callback: (zeroIndex: number, transformed: [Complex, Complex]) => void
  ): void {
    for (let offset = 0; offset < this.stride; offset += 1) {
      const zeroIndex = baseIndex + offset;
      callback(
        zeroIndex,
        this.gateOperator(requiredAmplitude(source, zeroIndex), requiredAmplitude(source, zeroIndex + this.stride))
      );
    }
  }
}

class ControlledSingleQubitGateLayout extends SingleQubitGateLayout {
  private readonly controls: readonly number[];

  constructor(qubits: number, qubit: number, controls: readonly number[], gateOperator: GateOperator) {
    super(qubits, qubit, gateOperator);
    this.controls = controls;
  }

  override applyBlock(result: Complex[], source: readonly Complex[], baseIndex: number): void {
    this.eachTransformedPair(source, baseIndex, (zeroIndex, transformed) => {
      if (!this.controlsActive(zeroIndex)) {
        return;
      }

      result[zeroIndex] = transformed[0];
      result[zeroIndex + this.stride] = transformed[1];
    });
  }

  private controlsActive(zeroIndex: number): boolean {
    return this.controls.every((control) => bitSet(zeroIndex, bitMask(this.qubits, control)));
  }
}

class StepOperation {
  private readonly col: readonly unknown[];
  private readonly gateOperatorFor: (gate: unknown) => GateOperator;

  constructor(col: readonly unknown[], gateOperatorFor: (gate: unknown) => GateOperator) {
    this.col = col;
    this.gateOperatorFor = gateOperatorFor;
  }

  validate(): void {
    if (this.swap()) {
      if (!this.validSwapStep()) {
        throw new SimulatorError(`unsupported swap step: ${JSON.stringify(this.col)}`);
      }
      return;
    }

    if (this.controlled()) {
      this.gateOperatorFor(this.target().gate);
      return;
    }

    this.col.forEach((gate) => {
      if (gate !== EMPTY_SLOT) {
        this.gateOperatorFor(gate);
      }
    });
  }

  apply(stateVector: StateVector): StateVector {
    if (this.swap()) {
      return this.applySwap(stateVector);
    }

    if (this.controlled()) {
      return this.applyControlled(stateVector);
    }

    return this.applyUncontrolled(stateVector);
  }

  applyWithMeasurements(
    stateVector: StateVector,
    results: MeasurementResult[],
    classicalBits: Map<string, 0 | 1>,
    random: () => number,
    step: number
  ): StateVector {
    const operations = this.parsedOperations();
    this.validateMeasurementNames(operations, classicalBits, step);
    const unitaryStep = this.unitaryStep(operations, classicalBits, step);
    const stateAfterUnitary = new StepOperation(unitaryStep, this.gateOperatorFor).apply(stateVector);

    return operations.reduce<StateVector>((current, operation, qubit) => {
      if (operation?.kind !== 'measurement') {
        return current;
      }

      const measurement = current.measure(qubit, random);
      if (operation.measurementName !== undefined) {
        classicalBits.set(operation.measurementName, measurement.value);
      }
      results.push({
        ...(operation.measurementName === undefined ? {} : { name: operation.measurementName }),
        qubit,
        value: measurement.value
      });
      return measurement.stateVector;
    }, stateAfterUnitary);
  }

  private parsedOperations(): readonly (ParsedCircuitOperation | undefined)[] {
    return this.col.map((slot) => parseCircuitOperationSlot(slot));
  }

  private unitaryStep(
    operations: readonly (ParsedCircuitOperation | undefined)[],
    classicalBits: ReadonlyMap<string, 0 | 1>,
    step: number
  ): readonly unknown[] {
    const activeSlots = operations.map((operation) => {
      if (!operation || operation.kind === 'measurement') {
        return EMPTY_SLOT;
      }

      if (operation.classicalCondition === undefined) {
        return operation.symbol;
      }

      const value = classicalBits.get(operation.classicalCondition);
      if (value === undefined) {
        throw new SimulatorError(
          `undefined classical bit "${operation.classicalCondition}" referenced at step ${step}`
        );
      }

      return value === 1 ? operation.symbol : EMPTY_SLOT;
    });
    const hasActiveOperation = activeSlots.some((slot) => slot !== EMPTY_SLOT);

    return this.col.map((slot, qubit) =>
      slot === CONTROL_SYMBOL && hasActiveOperation ? CONTROL_SYMBOL : activeSlots[qubit] ?? EMPTY_SLOT
    );
  }

  private validateMeasurementNames(
    operations: readonly (ParsedCircuitOperation | undefined)[],
    classicalBits: ReadonlyMap<string, 0 | 1>,
    step: number
  ): void {
    const namesInStep = new Set<string>();

    for (const operation of operations) {
      const name = operation?.measurementName;
      if (name === undefined) {
        continue;
      }

      if (classicalBits.has(name) || namesInStep.has(name)) {
        throw new SimulatorError(`classical bit "${name}" is measured more than once at step ${step}`);
      }

      namesInStep.add(name);
    }
  }

  private applySwap(stateVector: StateVector): StateVector {
    if (!this.validSwapStep()) {
      throw new SimulatorError(`unsupported swap step: ${JSON.stringify(this.col)}`);
    }

    const swapQubits = this.slotIndices(SWAP_SYMBOL);
    return stateVector.applyControlledSwap(
      this.slotIndices(CONTROL_SYMBOL),
      swapQubits[0] ?? 0,
      swapQubits[1] ?? 0
    );
  }

  private applyControlled(stateVector: StateVector): StateVector {
    const target = this.target();

    return stateVector.applyControlledSingleQubitGate(
      this.slotIndices(CONTROL_SYMBOL),
      target.qubit,
      this.gateOperatorFor(target.gate)
    );
  }

  private applyUncontrolled(stateVector: StateVector): StateVector {
    return this.col.reduce<StateVector>((current, gate, qubit) => {
      if (gate === EMPTY_SLOT) {
        return current;
      }

      return current.applySingleQubitGate(qubit, this.gateOperatorFor(gate));
    }, stateVector);
  }

  private target(): { gate: unknown; qubit: number } {
    const targets = this.col
      .map((gate, qubit) => ({ gate, qubit }))
      .filter(({ gate }) => gate !== EMPTY_SLOT && gate !== CONTROL_SYMBOL);

    if (targets.length !== 1) {
      throw new SimulatorError(`unsupported controlled step: ${JSON.stringify(this.col)}`);
    }

    return targets[0] as { gate: unknown; qubit: number };
  }

  private swap(): boolean {
    return this.col.includes(SWAP_SYMBOL);
  }

  private controlled(): boolean {
    return this.col.includes(CONTROL_SYMBOL);
  }

  private validSwapStep(): boolean {
    return (
      this.slotIndices(SWAP_SYMBOL).length === 2 &&
      this.col.every((slot) => slot === EMPTY_SLOT || slot === CONTROL_SYMBOL || slot === SWAP_SYMBOL)
    );
  }

  private slotIndices(symbol: string): number[] {
    return this.col
      .map((slot, index) => ({ index, slot }))
      .filter(({ slot }) => slot === symbol)
      .map(({ index }) => index);
  }
}

class PauliStringError extends Error {}

class PauliString {
  private readonly qubits: number;
  private readonly symbols: readonly string[];

  constructor(rawValue: string, qubits: number) {
    this.symbols = rawValue.toUpperCase().split('');
    this.qubits = qubits;
    this.ensureValid(rawValue.toUpperCase());
  }

  mappedState(index: number): { index: number; phase: Complex } {
    return this.symbols.reduce(
      (current, symbol, qubit) => this.transform(current, symbol, qubit),
      { index, phase: new Complex(1) }
    );
  }

  private ensureValid(rawValue: string): void {
    if (this.symbols.length !== this.qubits) {
      throw new PauliStringError(`Pauli string length must match qubit count: ${rawValue}`);
    }

    if (!this.symbols.every((symbol) => ['I', 'X', 'Y', 'Z'].includes(symbol))) {
      throw new PauliStringError(`Pauli string must use only I, X, Y, and Z: ${rawValue}`);
    }
  }

  private transform(
    state: { index: number; phase: Complex },
    symbol: string,
    qubit: number
  ): { index: number; phase: Complex } {
    const mask = bitMask(this.qubits, qubit);

    switch (symbol) {
      case 'I':
        return state;
      case 'X':
        return { index: state.index ^ mask, phase: state.phase };
      case 'Y':
        return {
          index: state.index ^ mask,
          phase: state.phase.multiply(bitSet(state.index, mask) ? new Complex(0, -1) : new Complex(0, 1))
        };
      case 'Z':
        return { index: state.index, phase: state.phase.multiply(bitSet(state.index, mask) ? -1 : 1) };
      default:
        throw new PauliStringError(`Pauli string must use only I, X, Y, and Z: ${this.symbols.join('')}`);
    }
  }
}

function angledGateOperator(
  serializedGate: string,
  variables: Readonly<Record<string, string>>
): GateOperator | undefined {
  const match = /^(?<gate>P|Rx|Ry|Rz|GlobalPhase)\((?<angle>.+)\)$/u.exec(serializedGate);

  if (!match?.groups) {
    return undefined;
  }

  const angle = new AngleExpression(match.groups.angle).radians(variables);

  switch (match.groups.gate) {
    case 'P':
      return phaseGate(angle);
    case 'Rx':
      return rxGate(angle);
    case 'Ry':
      return ryGate(angle);
    case 'Rz':
      return rzGate(angle);
    case 'GlobalPhase':
      return globalPhaseGate(angle);
    default:
      return undefined;
  }
}

function globalPhaseGate(angle: number): GateOperator {
  const halfAngle = angle / 2;
  const phase = new Complex(Math.cos(halfAngle), -Math.sin(halfAngle));

  return (zero, one) => [phase.multiply(zero), phase.multiply(one)];
}

function phaseGate(angle: number): GateOperator {
  const phase = new Complex(Math.cos(angle), Math.sin(angle));

  return (zero, one) => [zero, phase.multiply(one)];
}

function rxGate(angle: number): GateOperator {
  const halfAngle = angle / 2;
  const cosine = Math.cos(halfAngle);
  const imaginarySine = new Complex(0, Math.sin(halfAngle));

  return (zero, one) => [
    zero.multiply(cosine).subtract(imaginarySine.multiply(one)),
    imaginarySine.multiply(zero).multiply(-1).add(one.multiply(cosine))
  ];
}

function ryGate(angle: number): GateOperator {
  const halfAngle = angle / 2;
  const cosine = Math.cos(halfAngle);
  const sine = Math.sin(halfAngle);

  return (zero, one) => [
    zero.multiply(cosine).subtract(one.multiply(sine)),
    zero.multiply(sine).add(one.multiply(cosine))
  ];
}

function rzGate(angle: number): GateOperator {
  const halfAngle = angle / 2;
  const negativePhase = new Complex(Math.cos(halfAngle), -Math.sin(halfAngle));
  const positivePhase = new Complex(Math.cos(halfAngle), Math.sin(halfAngle));

  return (zero, one) => [negativePhase.multiply(zero), positivePhase.multiply(one)];
}

function requiredFixedGate(name: string): GateOperator {
  const gate = FIXED_GATE_OPERATORS.get(name);
  if (!gate) {
    throw new SimulatorError(`missing fixed gate operator: ${name}`);
  }
  return gate;
}

function requiredAmplitude(amplitudes: readonly Complex[], index: number): Complex {
  const amplitude = amplitudes[index];

  if (!amplitude) {
    throw new SimulatorError(`state vector index out of range: ${index}`);
  }

  return amplitude;
}

function expandInitialState(
  amplitudes: readonly Complex[],
  initialQubits: number,
  circuitQubits: number
): readonly Complex[] {
  if (initialQubits === circuitQubits) {
    return amplitudes;
  }

  const suffixStates = stateVectorSize(circuitQubits - initialQubits);
  const expanded = Array.from({ length: stateVectorSize(circuitQubits) }, () => new Complex(0));

  amplitudes.forEach((amplitude, index) => {
    expanded[index * suffixStates] = amplitude;
  });

  return expanded;
}

function ensureInitialStateFitsCircuit(initialQubits: number, circuitQubits: number): void {
  if (initialQubits > circuitQubits) {
    throw new SimulatorError('initial state qubit count cannot exceed circuit qubit count');
  }
}

function validateQubitCount(qubits: number): void {
  if (!Number.isInteger(qubits) || qubits < 0) {
    throw new SimulatorError(`invalid qubit count for run: ${qubits}`);
  }
}

export function validateNumericQubitCount(qubits: number): void {
  validateQubitCount(qubits);

  if (qubits > MAX_IN_MEMORY_QUBITS) {
    throw new SimulatorError(`too many qubits for TypeScript numeric run: ${qubits}`);
  }
}

function stateVectorSize(qubits: number): number {
  validateNumericQubitCount(qubits);
  return 2 ** qubits;
}

function bitMask(qubits: number, qubit: number): number {
  return 1 << (qubits - qubit - 1);
}

function bitSet(value: number, mask: number): boolean {
  return (value & mask) !== 0;
}

function normalizedScalar(value: number): number {
  if (Math.abs(value) < Number.EPSILON) {
    return 0;
  }

  const nearestInteger = Math.round(value);
  return Math.abs(value - nearestInteger) <= Number.EPSILON ? nearestInteger : value;
}

function roundedScalar(value: number): number {
  const normalized = normalizedScalar(value);
  return normalized === 0 ? 0 : Number(normalized.toPrecision(15));
}

function formatRoundedAmplitude(amplitude: Complex): string {
  const real = roundedScalar(amplitude.real);
  const imaginary = roundedScalar(amplitude.imaginary);

  if (imaginary === 0) {
    return formatRubyFloat(real);
  }
  if (real === 0) {
    return `${formatRubyFloat(imaginary)}i`;
  }

  return `${formatRubyFloat(real)}${imaginary > 0 ? '+' : ''}${formatRubyFloat(imaginary)}i`;
}

function formatRubyFloat(value: number): string {
  if (Number.isInteger(value)) {
    return `${value}.0`;
  }

  return String(value);
}
