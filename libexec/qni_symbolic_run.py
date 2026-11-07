#!/usr/bin/env python3

import json
import math
import re
import sys
from dataclasses import dataclass

from sympy import Float, I, Integer, Matrix, Rational, Symbol, cos, exp, expand_complex, latex, pi, simplify, sin, sqrt, together

EPSILON = sys.float_info.epsilon
MAX_SYMBOLIC_STATE_TERMS = 65536
MAX_SYMBOLIC_OUTPUT_BYTES = 8 * 1024 * 1024
SQRT_HALF_TEXT = "0.7071067811865476"
ANGLED_GATE_PATTERN = re.compile(r"\A(?P<gate>P|Rx|Ry|Rz|GlobalPhase)\((?P<angle>.+)\)\Z")
IDENTIFIER_PATTERN = re.compile(r"\A[a-zA-Z_][a-zA-Z0-9_]*\Z")
SIGNED_IDENTIFIER_PATTERN = re.compile(r"\A(?P<sign>[+-])(?P<identifier>[a-zA-Z_][a-zA-Z0-9_]*)\Z")
NUMERIC_PATTERN = re.compile(r"\A[+-]?\d+(?:\.\d+)?\Z")
IMAGINARY_NUMERIC_PATTERN = re.compile(r"\A(?P<real>[+-]?\d+(?:\.\d+)?)i\Z")
MULTIPLIED_PATTERN = re.compile(r"\A(?P<coefficient>[+-]?\d+(?:\.\d+)?)\*(?P<term>.+)\Z")
PI_PATTERN = re.compile(
    r"\A(?P<sign>[+-]?)(?:(?P<coefficient>\d+(?:\.\d+)?)(?:\*)?)?(?:π|pi)(?:(?:/|_)(?P<denominator>\d+(?:\.\d+)?))?\Z"
)
BELL_BASIS_COMPONENTS = {
    "Φ+": ((0, Integer(1)), (3, Integer(1))),
    "Φ-": ((0, Integer(1)), (3, Integer(-1))),
    "Ψ+": ((1, Integer(1)), (2, Integer(1))),
    "Ψ-": ((1, Integer(1)), (2, Integer(-1))),
}


@dataclass
class ParsedAngle:
    symbolic: object
    concrete: float | None
    unresolved: bool


def normalize_scalar(value: float) -> float:
    if abs(value) < EPSILON:
        return 0.0

    nearest_integer = round(value)
    if abs(value - nearest_integer) <= EPSILON:
        return float(nearest_integer)

    return value


def format_numeric_amplitude(amplitude: complex | float) -> str:
    if isinstance(amplitude, complex):
        real = normalize_scalar(amplitude.real)
        imag = normalize_scalar(amplitude.imag)

        if imag == 0.0:
          return str(real)
        if real == 0.0:
          return f"{imag}i"

        prefix = "+" if imag > 0 else ""
        return f"{real}{prefix}{imag}i"

    return str(normalize_scalar(float(amplitude)))


def symbolic_scalar(value: str, exact=False):
    if exact:
        return Rational(value) if "." in value else Integer(value)

    number = float(value)
    return Integer(int(number)) if number.is_integer() else Float(number)


def parse_pi_term(value: str, exact_numeric=False) -> tuple[object, float | None] | None:
    match = PI_PATTERN.match(value)
    if not match:
        return None

    symbolic_sign = Integer(-1) if match.group("sign") == "-" else Integer(1)
    concrete_sign = -1.0 if match.group("sign") == "-" else 1.0
    coefficient_text = match.group("coefficient") or "1"
    denominator_text = match.group("denominator") or "1"
    symbolic = (
        symbolic_sign
        * symbolic_scalar(coefficient_text, exact_numeric)
        * pi
        / symbolic_scalar(denominator_text, exact_numeric)
    )
    concrete = None
    if not exact_numeric:
        concrete = concrete_sign * float(coefficient_text) * math.pi / float(denominator_text)
    return symbolic, concrete


def parse_angle(raw_value: str, variables: dict[str, str], exact_numeric=False) -> ParsedAngle:
    normalized = str(raw_value).replace(" ", "")

    signed_identifier = SIGNED_IDENTIFIER_PATTERN.match(normalized)
    if signed_identifier:
        symbolic_sign = Integer(-1) if signed_identifier.group("sign") == "-" else Integer(1)
        concrete_sign = -1.0 if signed_identifier.group("sign") == "-" else 1.0
        resolved_identifier = signed_identifier.group("identifier")
        resolved_term = parse_angle(resolved_identifier, variables, exact_numeric)
        symbolic = symbolic_sign * resolved_term.symbolic
        concrete = None if resolved_term.concrete is None else concrete_sign * resolved_term.concrete
        return ParsedAngle(symbolic=symbolic, concrete=concrete, unresolved=resolved_term.unresolved)

    resolved = variables.get(normalized, normalized)

    if NUMERIC_PATTERN.match(resolved):
        if exact_numeric:
            return ParsedAngle(symbolic=symbolic_scalar(resolved, True), concrete=None, unresolved=False)

        value = float(resolved)
        return ParsedAngle(symbolic=value, concrete=value, unresolved=False)

    pi_term = parse_pi_term(resolved, exact_numeric)
    if pi_term:
        symbolic, concrete = pi_term
        return ParsedAngle(symbolic=symbolic, concrete=concrete, unresolved=False)

    if IDENTIFIER_PATTERN.match(resolved):
        return ParsedAngle(symbolic=Symbol(resolved), concrete=None, unresolved=True)

    multiplied = MULTIPLIED_PATTERN.match(resolved)
    if multiplied:
        coefficient_text = multiplied.group("coefficient")
        symbolic_coefficient = symbolic_scalar(coefficient_text, exact_numeric)
        term = parse_angle(multiplied.group("term"), variables, exact_numeric)
        symbolic = symbolic_coefficient * term.symbolic
        concrete = None
        if not exact_numeric and term.concrete is not None:
            concrete = float(coefficient_text) * term.concrete
        return ParsedAngle(symbolic=symbolic, concrete=concrete, unresolved=term.unresolved)

    raise ValueError(f"invalid angle: {resolved}")


def initial_state_terms(circuit):
    return circuit.get("initial_state", {}).get("terms", [])


def parse_state_coefficient(raw_value: str, variables: dict[str, str], exact_numeric=False):
    normalized = str(raw_value).replace(" ", "")
    imaginary_numeric = IMAGINARY_NUMERIC_PATTERN.match(normalized)
    if imaginary_numeric:
        return I * symbolic_scalar(imaginary_numeric.group("real"), exact_numeric)
    if NUMERIC_PATTERN.match(normalized):
        return symbolic_scalar(normalized, exact_numeric)

    return parse_angle(normalized, variables, exact_numeric).symbolic


def exact_one_qubit_special_state(circuit, qubits):
    initial_terms = initial_state_terms(circuit)
    terms = {term["basis"]: term["coefficient"] for term in initial_terms}
    if len(initial_terms) != 2 or set(terms) != {"0", "1"} or terms["0"] != SQRT_HALF_TEXT:
        return None

    scale = sqrt(2) / 2
    one_amplitudes = {
        SQRT_HALF_TEXT: scale,
        f"-{SQRT_HALF_TEXT}": -scale,
        f"{SQRT_HALF_TEXT}i": I * scale,
        f"-{SQRT_HALF_TEXT}i": -I * scale,
    }
    one = one_amplitudes.get(terms["1"])
    suffix_width = qubits - 1
    return None if one is None else {0: scale, 1 << suffix_width: one}


def add_state_amplitude(state, basis_index, amplitude):
    updated = state.get(basis_index, Integer(0)) + amplitude
    if updated == 0:
        state.pop(basis_index, None)
    else:
        state[basis_index] = updated

    if len(state) > MAX_SYMBOLIC_STATE_TERMS:
        raise ValueError(f"symbolic state exceeds {MAX_SYMBOLIC_STATE_TERMS} nonzero terms")


def symbolic_initial_state_for_qubits(circuit, qubits, variables, exact_numeric=False):
    if "initial_state" not in circuit:
        return {0: Integer(1)}

    if exact_numeric:
        special_state = exact_one_qubit_special_state(circuit, qubits)
        if special_state is not None:
            return special_state

    state = {}
    for term in initial_state_terms(circuit):
        coefficient = parse_state_coefficient(term["coefficient"], variables)
        for basis_index, scale in basis_components(term["basis"], qubits):
            add_state_amplitude(
                state,
                basis_index,
                coefficient * scale / bell_basis_scale(term["basis"]),
            )
    return state


def basis_components(basis: str, qubits: int):
    if re.fullmatch(r"[01]+", basis):
        initial_qubits = len(basis)
        components = ((int(basis, 2), Integer(1)),)
    elif basis in BELL_BASIS_COMPONENTS:
        initial_qubits = 2
        components = BELL_BASIS_COMPONENTS[basis]
    else:
        raise ValueError(f"unsupported initial state basis: {basis}")

    if initial_qubits > qubits:
        raise ValueError("initial state qubit count cannot exceed circuit qubit count")

    suffix_width = qubits - initial_qubits
    return tuple((index << suffix_width, scale) for index, scale in components)


def bell_basis_scale(basis: str):
    return sqrt(2) if basis in BELL_BASIS_COMPONENTS else Integer(1)


def numeric_gate(gate, variables):
    if gate == 1:
        return None
    if gate == "H":
        return None
    if gate == "X":
        return ((0.0, 1.0), (1.0, 0.0))
    if gate == "Y":
        return ((0.0, -1j), (1j, 0.0))
    if gate == "Z":
        return ((1.0, 0.0), (0.0, -1.0))
    if gate == "S":
        return ((1.0, 0.0), (0.0, 1j))
    if gate == "S†":
        return ((1.0, 0.0), (0.0, -1j))
    if gate == "T":
        return ((1.0, 0.0), (0.0, complex(math.cos(math.pi / 4), math.sin(math.pi / 4))))
    if gate == "T†":
        return ((1.0, 0.0), (0.0, complex(math.cos(math.pi / 4), -math.sin(math.pi / 4))))
    if gate == "√X":
        return (((1.0 + 1j) / 2, (1.0 - 1j) / 2), ((1.0 - 1j) / 2, (1.0 + 1j) / 2))

    match = ANGLED_GATE_PATTERN.match(str(gate))
    if not match:
        raise ValueError(f"unsupported gate for symbolic run: {gate!r}")

    # Keep angled gates on the exact SymPy path even when the angle resolves
    # to a concrete value such as π/2. This preserves symbolic output.
    return None


def symbolic_gate(gate, variables, exact_numeric=False):
    if gate == 1:
        return Matrix([[1, 0], [0, 1]])
    if gate == "H":
        scale = sqrt(2) / 2
        return Matrix([[scale, scale], [scale, -scale]])
    if gate == "X":
        return Matrix([[0, 1], [1, 0]])
    if gate == "Y":
        return Matrix([[0, -I], [I, 0]])
    if gate == "Z":
        return Matrix([[1, 0], [0, -1]])
    if gate == "S":
        return Matrix([[1, 0], [0, I]])
    if gate == "S†":
        return Matrix([[1, 0], [0, -I]])
    if gate == "T":
        return Matrix([[1, 0], [0, exp(I * pi / 4)]])
    if gate == "T†":
        return Matrix([[1, 0], [0, exp(-I * pi / 4)]])
    if gate == "√X":
        return Matrix([[1 + I, 1 - I], [1 - I, 1 + I]]) / 2

    match = ANGLED_GATE_PATTERN.match(str(gate))
    if not match:
        raise ValueError(f"unsupported gate for symbolic run: {gate!r}")

    angle = parse_angle(match.group("angle"), variables, exact_numeric).symbolic
    gate_name = match.group("gate")

    if gate_name == "P":
        return Matrix([[1, 0], [0, exp(I * angle)]])
    if gate_name == "Rx":
        return Matrix([[cos(angle / 2), -I * sin(angle / 2)], [-I * sin(angle / 2), cos(angle / 2)]])
    if gate_name == "Ry":
        return Matrix([[cos(angle / 2), -sin(angle / 2)], [sin(angle / 2), cos(angle / 2)]])
    if gate_name == "Rz":
        return Matrix([[exp(-I * angle / 2), 0], [0, exp(I * angle / 2)]])
    if gate_name == "GlobalPhase":
        phase = exp(-I * angle / 2)
        return Matrix([[phase, 0], [0, phase]])

    raise ValueError(f"unsupported gate for symbolic run: {gate!r}")


def apply_numeric_gate(state, gate_matrix):
    if gate_matrix is None:
        return state

    return [
        gate_matrix[0][0] * state[0] + gate_matrix[0][1] * state[1],
        gate_matrix[1][0] * state[0] + gate_matrix[1][1] * state[1],
    ]


def render_numeric_state(state):
    terms = []
    for basis, amplitude in enumerate(state):
        if isinstance(amplitude, complex):
            if normalize_scalar(amplitude.real) == 0.0 and normalize_scalar(amplitude.imag) == 0.0:
                continue
        elif normalize_scalar(amplitude) == 0.0:
            continue

        terms.append(f"{format_numeric_amplitude(amplitude)}|{basis}>")

    return join_terms(terms)


def render_symbolic_state(state):
    terms = []
    for basis, amplitude in sorted(state.items()):
        simplified = simplify(amplitude)
        if simplified == 0:
            continue
        terms.append(f"{text_basis_amplitude(simplified)}|{basis}>")

    return join_terms(terms)


def render_named_basis_term(amplitude, label):
    simplified = simplify(amplitude)
    if getattr(simplified, "is_number", False) and simplified.is_real is True:
        numeric = normalize_scalar(float(simplified.evalf()))
        if abs(numeric - 1.0) <= EPSILON:
            simplified = Integer(1)
        elif abs(numeric + 1.0) <= EPSILON:
            simplified = Integer(-1)
    if simplified == 0:
        return None
    if simplified == 1:
        return label
    if simplified == -1:
        return f"-{label}"

    return f"{text_basis_amplitude(simplified)}{label}"


def named_basis_components(state, basis):
    if basis == "x":
        zero, one = map(simplify, state)
        return (((zero + one) / sqrt(2), "+"), ((zero - one) / sqrt(2), "-"))

    if basis == "y":
        zero, one = map(simplify, state)
        return (((zero - I * one) / sqrt(2), "+i"), ((zero + I * one) / sqrt(2), "-i"))

    zero_zero, zero_one, one_zero, one_one = map(simplify, state)
    return (
        ((zero_zero + one_one) / sqrt(2), "Φ+"),
        ((zero_zero - one_one) / sqrt(2), "Φ-"),
        ((zero_one + one_zero) / sqrt(2), "Ψ+"),
        ((zero_one - one_zero) / sqrt(2), "Ψ-"),
    )


def render_named_basis_latex_term(amplitude, label):
    simplified = simplify(amplitude)
    if simplified == 0:
        return None

    sign = "-" if simplified.could_extract_minus_sign() else "+"
    magnitude = -simplified if sign == "-" else simplified
    latex_label = label.replace("Φ", r"\Phi").replace("Ψ", r"\Psi")
    ket = rf"\ket{{{latex_label}}}"
    if magnitude == 1:
        return sign, ket
    coefficient = latex(magnitude)
    if magnitude.is_Add:
        coefficient = rf"\left({coefficient}\right)"
    return sign, rf"{coefficient} {ket}"


def render_symbolic_named_basis(state, basis, output_format):
    state_size = 4 if basis == "bell" else 2
    components = named_basis_components(
        [state.get(index, Integer(0)) for index in range(state_size)],
        basis,
    )
    if output_format in ("latex", "latex-exact"):
        terms = [render_named_basis_latex_term(amplitude, label) for amplitude, label in components]
        return join_latex_terms([term for term in terms if term])

    terms = [render_named_basis_term(amplitude, f"|{label}>") for amplitude, label in components]
    return join_terms([term for term in terms if term])


def join_terms(terms):
    if not terms:
        return "0"

    rendered = terms[0]
    for term in terms[1:]:
        if term.startswith("-"):
            rendered += f" - {term[1:]}"
        else:
            rendered += f" + {term}"
    return rendered


def join_latex_terms(terms):
    if not terms:
        return "0"

    first_sign, first_term = terms[0]
    rendered = f"- {first_term}" if first_sign == "-" else first_term

    for sign, term in terms[1:]:
        rendered += f" {sign} {term}"
    return rendered


def ensure_latex_ket_fits(qubits: int):
    minimum_output_bytes = qubits + len(r"\lvert  \rangle".encode("utf-8")) + 1
    if minimum_output_bytes > MAX_SYMBOLIC_OUTPUT_BYTES:
        raise ValueError(f"symbolic output exceeds {MAX_SYMBOLIC_OUTPUT_BYTES} bytes")


def basis_label(basis: int, qubits: int) -> str:
    return format(basis, f"0{qubits}b")


def basis_latex_label(basis: int, qubits: int) -> str:
    return rf"\lvert {basis_label(basis, qubits)} \rangle"


def basis_bit(index: int, qubit: int, qubits: int) -> int:
    shift = qubits - qubit - 1
    return (index >> shift) & 1


def replace_basis_bit(index: int, qubit: int, qubits: int, value: int) -> int:
    shift = qubits - qubit - 1
    mask = 1 << shift
    if value:
        return index | mask
    return index & ~mask


def single_qubit_gate_matrix(gate, variables, exact_numeric=False):
    gate_matrix = symbolic_gate(gate, variables, exact_numeric)
    if gate_matrix.shape != (2, 2):
        raise ValueError(f"unsupported gate for symbolic run: {gate!r}")
    return gate_matrix


def apply_symbolic_single_qubit_gate(state, qubits, controls, target, gate_matrix):
    result = {}

    for basis_index, amplitude in state.items():
        if controls and not all(basis_bit(basis_index, control, qubits) == 1 for control in controls):
            add_state_amplitude(result, basis_index, amplitude)
            continue

        input_bit = basis_bit(basis_index, target, qubits)
        for output_bit in (0, 1):
            coefficient = gate_matrix[output_bit, input_bit]
            if coefficient != 0:
                output_index = replace_basis_bit(basis_index, target, qubits, output_bit)
                add_state_amplitude(result, output_index, coefficient * amplitude)

    return result


def apply_symbolic_swap(state, qubits, controls, targets):
    result = {}
    first_target, second_target = targets

    for basis_index, amplitude in state.items():
        output_index = basis_index
        if all(basis_bit(basis_index, control, qubits) == 1 for control in controls):
            first_bit = basis_bit(basis_index, first_target, qubits)
            second_bit = basis_bit(basis_index, second_target, qubits)
            output_index = replace_basis_bit(output_index, first_target, qubits, second_bit)
            output_index = replace_basis_bit(output_index, second_target, qubits, first_bit)
        add_state_amplitude(result, output_index, amplitude)

    return result


def apply_symbolic_column(state, col, qubits, variables, exact_numeric=False):
    if len(col) != qubits:
        raise ValueError(f"gate column width {len(col)} does not match qubit count {qubits}")

    controls = [index for index, gate in enumerate(col) if gate in ("●", "•")]
    non_identity = [(index, gate) for index, gate in enumerate(col) if gate != 1 and gate not in ("●", "•")]
    swap_targets = [index for index, gate in non_identity if gate == "Swap"]

    if swap_targets:
        if len(swap_targets) != 2 or len(non_identity) != 2:
            raise ValueError(f"unsupported symbolic gate column: {col!r}")
        return apply_symbolic_swap(state, qubits, controls, swap_targets)

    if controls and len(non_identity) != 1:
        raise ValueError(f"unsupported symbolic gate column: {col!r}")

    result = state
    for target, gate in non_identity:
        result = apply_symbolic_single_qubit_gate(
            result,
            qubits,
            controls,
            target,
            single_qubit_gate_matrix(gate, variables, exact_numeric),
        )
    return result


def render_symbolic_state_for_qubits(state, qubits: int):
    terms = []
    for basis, amplitude in sorted(state.items()):
        simplified = simplify(amplitude)
        if simplified == 0:
            continue

        basis_text = f"|{basis_label(basis, qubits)}>"
        if simplified == 1:
            terms.append(basis_text)
            continue
        if simplified == -1:
            terms.append(f"-{basis_text}")
            continue

        terms.append(f"{text_basis_amplitude(simplified)}{basis_text}")

    return join_terms(terms)


def text_basis_amplitude(amplitude):
    return f"({amplitude})" if getattr(amplitude, "is_Add", False) else str(amplitude)


def latex_term(amplitude, basis, qubits, exact_complex=False):
    sign = "-"
    if amplitude.could_extract_minus_sign():
        amplitude = -amplitude
    else:
        sign = "+"

    basis_term = basis_latex_label(basis, qubits)
    if amplitude == 1:
        return sign, basis_term

    if exact_complex and amplitude.is_number:
        amplitude = together(expand_complex(amplitude))
    rendered_amplitude = latex(amplitude)
    if exact_complex and amplitude.is_Add:
        rendered_amplitude = rf"\left({rendered_amplitude}\right)"
    return sign, rf"{rendered_amplitude} {basis_term}"


def render_symbolic_state_latex_for_qubits(state, qubits: int, exact_complex=False):
    terms = []
    output_bytes = 0
    simplified_amplitudes = {}
    for basis, amplitude in sorted(state.items()):
        if amplitude not in simplified_amplitudes:
            simplified_amplitudes[amplitude] = simplify(amplitude)
        simplified = simplified_amplitudes[amplitude]
        if simplified == 0:
            continue

        sign, term = latex_term(simplified, basis, qubits, exact_complex)
        if not terms:
            piece = f"- {term}" if sign == "-" else term
        else:
            piece = f" {sign} {term}"
        output_bytes += len(piece.encode("utf-8"))
        if exact_complex and output_bytes + 1 > MAX_SYMBOLIC_OUTPUT_BYTES:
            raise ValueError(f"symbolic output exceeds {MAX_SYMBOLIC_OUTPUT_BYTES} bytes")
        terms.append(piece)

    return "".join(terms) if terms else "0"


def symbolic_state_for_qubits(circuit, qubits, variables, exact_numeric=False):
    cols = circuit.get("cols", [])
    symbolic_state = symbolic_initial_state_for_qubits(circuit, qubits, variables, exact_numeric)

    for col in cols:
        symbolic_state = apply_symbolic_column(symbolic_state, col, qubits, variables, exact_numeric)

    return symbolic_state


def run(circuit, output_format="text", basis=None):
    qubits = circuit.get("qubits")

    cols = circuit.get("cols", [])
    variables = circuit.get("variables", {})
    exact_numeric = output_format == "latex-exact"

    if exact_numeric and basis is None:
        ensure_latex_ket_fits(qubits)

    if basis == "x":
        if qubits != 1:
            raise ValueError("symbolic x-basis run currently supports only 1-qubit circuits")

        symbolic_state = symbolic_state_for_qubits(circuit, qubits, variables, exact_numeric)
        return render_symbolic_named_basis(symbolic_state, basis, output_format)

    if basis == "y":
        if qubits != 1:
            raise ValueError("symbolic y-basis run currently supports only 1-qubit circuits")

        symbolic_state = symbolic_state_for_qubits(circuit, qubits, variables, exact_numeric)
        return render_symbolic_named_basis(symbolic_state, basis, output_format)

    if basis == "bell":
        if qubits != 2:
            raise ValueError("symbolic bell-basis run currently supports only 2-qubit circuits")

        symbolic_state = symbolic_state_for_qubits(circuit, qubits, variables, exact_numeric)
        return render_symbolic_named_basis(symbolic_state, basis, output_format)

    if basis is not None:
        raise ValueError(f"unsupported symbolic basis: {basis}")

    if output_format in ("latex", "latex-exact"):
        symbolic_state = symbolic_state_for_qubits(circuit, qubits, variables, exact_numeric)
        return render_symbolic_state_latex_for_qubits(
            symbolic_state,
            qubits,
            exact_complex=output_format == "latex-exact",
        )

    if "initial_state" in circuit:
        symbolic_state = symbolic_state_for_qubits(circuit, qubits, variables, exact_numeric)
        if qubits > 1:
            return render_symbolic_state_for_qubits(symbolic_state, qubits)

        return render_symbolic_state(symbolic_state)

    if qubits > 1:
        symbolic_state = symbolic_state_for_qubits(circuit, qubits, variables, exact_numeric)
        return render_symbolic_state_for_qubits(symbolic_state, qubits)

    numeric_state = [1.0, 0.0]
    requires_symbolic = False

    for col in cols:
        gate = col[0]
        gate_matrix = numeric_gate(gate, variables)
        if gate_matrix is None:
            requires_symbolic = True
            break
        numeric_state = apply_numeric_gate(numeric_state, gate_matrix)

    if not requires_symbolic:
        return render_numeric_state(numeric_state)

    symbolic_state = symbolic_state_for_qubits(circuit, qubits, variables, exact_numeric)

    return render_symbolic_state(symbolic_state)


def parse_args(argv):
    output_format = "text"
    basis = None
    index = 1

    while index < len(argv):
        if argv[index] == "--format" and index + 1 < len(argv):
            output_format = argv[index + 1]
            index += 2
            continue
        if argv[index] == "--basis" and index + 1 < len(argv):
            basis = argv[index + 1]
            index += 2
            continue

        raise ValueError("unsupported symbolic renderer arguments")

    if output_format not in {"text", "latex", "latex-exact"}:
        raise ValueError("unsupported symbolic renderer arguments")

    return output_format, basis


def main():
    try:
        output_format, basis = parse_args(sys.argv)
        circuit = json.load(sys.stdin)
        output = run(circuit, output_format=output_format, basis=basis)
        if len(output.encode("utf-8")) + 1 > MAX_SYMBOLIC_OUTPUT_BYTES:
            raise ValueError(f"symbolic output exceeds {MAX_SYMBOLIC_OUTPUT_BYTES} bytes")
        print(output)
    except ValueError as e:
        print(str(e), file=sys.stderr)
        raise SystemExit(1)


if __name__ == "__main__":
    main()
