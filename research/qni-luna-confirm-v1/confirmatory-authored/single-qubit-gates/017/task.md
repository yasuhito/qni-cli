---
id: confirmatory-authored/single-qubit-gates/017
title: 相対位相 i を負号に回す
qubits: 2
available_gates:
- Rz(angle, target)
allowed_commands:
- qni add
grading_cases:
- id: equatorial-input
  setup_commands:
  - qni state set "0.7071067811865476|01> + 0.7071067811865476i|11>"
  checks:
    tolerance: 1e-9
    items:
    - type: run
      up_to_global_phase: true
      expected:
      - basis: '|01>'
        amplitude:
          real: 0.7071067811865475
          imaginary: 0
      - basis: '|11>'
        amplitude:
          real: -0.7071067811865475
          imaginary: 0
---

# 相対位相 i を負号に回す

入力は (|01> + i|11>)/√2 です。出力を (|01> − |11>)/√2 にしてください。ket の左端を q0、右端を q1 とし、どちらも与えられた入力線です。追加の補助ビットはありません。

使えるゲートは Rz(θ) = exp(−iθZ/2) です。全体位相は任意です。二つの振幅の相対位相を合わせた回路を `operations` の JSON で提出してください。
