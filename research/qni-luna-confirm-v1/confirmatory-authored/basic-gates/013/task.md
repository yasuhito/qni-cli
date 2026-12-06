---
id: confirmatory-authored/basic-gates/013
title: "相関したビットを逆向きにそろえる"
qubits: 2
available_gates:
  - X(target)
  - Z(target)
allowed_commands:
  - qni add
grading_cases:
  - id: "aligned-zero"
    setup_commands:
      - "qni state set '|00>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|01>"
              amplitude: {real: 1, imaginary: 0}
  - id: "aligned-one"
    setup_commands:
      - "qni state set '|11>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|10>"
              amplitude: {real: -1, imaginary: 0}
  - id: "sum-of-aligned"
    setup_commands:
      - "qni state set '0.7071067811865476|00> + 0.7071067811865476|11>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|01>"
              amplitude: {real: 0.70710678118654757, imaginary: 0}
            - basis: "|10>"
              amplitude: {real: -0.70710678118654757, imaginary: 0}
---

入力は、複素数 `α,β` を使った任意の正規化状態 `α|00> + β|11>` です。一つの回路で、すべての `α,β` に対して次の変換を実装してください。

`α|00> + β|11> → α|01> − β|10>`

ket は左から `q0, q1` です。X と Z を使用でき、補助ビットは使えません。全体位相まで式に合わせてください。
