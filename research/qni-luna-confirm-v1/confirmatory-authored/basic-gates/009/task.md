---
id: confirmatory-authored/basic-gates/009
title: "虚数位相で行き先が変わる干渉"
qubits: 2
available_gates:
  - H(target)
  - S(target)
  - CNOT(control, target)
allowed_commands:
  - qni add
grading_cases:
  - id: left-zero
    setup_commands:
      - "qni state set '|01>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|01>"
              amplitude: {real: 0.7071067811865476, imaginary: 0}
            - basis: "|11>"
              amplitude: {real: 0.7071067811865476, imaginary: 0}
  - id: left-one
    setup_commands:
      - "qni state set '|10>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|01>"
              amplitude: {real: 0, imaginary: 0.7071067811865476}
            - basis: "|11>"
              amplitude: {real: 0, imaginary: -0.7071067811865476}
  - id: positive-imaginary
    setup_commands:
      - "qni state set '0.7071067811865476|01> + 0.7071067811865476i|10>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|11>"
              amplitude: {real: 1, imaginary: 0}
  - id: negative-imaginary
    setup_commands:
      - "qni state set '0.7071067811865476|01> - 0.7071067811865476i|10>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|01>"
              amplitude: {real: 1, imaginary: 0}
---

# 虚数位相で行き先が変わる干渉

2量子ビットの入力は、`α|01> + β|10>` の形の任意の正規化状態です。`α` と `β` は複素数です。同じ回路で、すべての入力を次の状態に変換してください。

`((α+iβ)|01> + (α−iβ)|11>)/√2`

たとえば `(|01> + i|10>)/√2` を入れると `|11>` が得られます。

ket の左が `q0`、右が `q1` です。H、S、CNOT を使えます。S は `|0>` を保ち、`|1>` の振幅を `i` 倍します。補助ビットは使わず、全体位相まで式に合わせてください。
