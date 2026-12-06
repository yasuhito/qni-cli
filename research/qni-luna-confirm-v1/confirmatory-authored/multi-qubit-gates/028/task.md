---
id: confirmatory-authored/multi-qubit-gates/028
title: 補助線から位相を借りて制御反転を作る
qubits: 3
available_gates:
- Toffoli(control1, control2, target)
- H(target)
allowed_commands:
- qni add
grading_cases:
- id: data-00
  setup_commands:
  - qni state set "0.70710678118654746|000>-0.70710678118654746|001>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|000>'
        amplitude:
          real: 0.7071067811865475
          imaginary: 0.0
      - basis: '|001>'
        amplitude:
          real: -0.7071067811865475
          imaginary: 0.0
- id: data-01
  setup_commands:
  - qni state set "0.70710678118654746|010>-0.70710678118654746|011>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|010>'
        amplitude:
          real: 0.7071067811865475
          imaginary: 0.0
      - basis: '|011>'
        amplitude:
          real: -0.7071067811865475
          imaginary: 0.0
- id: data-10
  setup_commands:
  - qni state set "0.70710678118654746|100>-0.70710678118654746|101>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|110>'
        amplitude:
          real: 0.7071067811865475
          imaginary: 0.0
      - basis: '|111>'
        amplitude:
          real: -0.7071067811865475
          imaginary: 0.0
- id: data-11
  setup_commands:
  - qni state set "0.70710678118654746|110>-0.70710678118654746|111>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|100>'
        amplitude:
          real: 0.7071067811865475
          imaginary: 0.0
      - basis: '|101>'
        amplitude:
          real: -0.7071067811865475
          imaginary: 0.0
---

左から `q0` と `q1` がデータ線、`q2` が補助線です。データは任意の入力で、補助線は $|-\rangle=(|0\rangle-|1\rangle)/\sqrt2$ で始まります。データ線には $|ab\rangle\mapsto |a,a\oplus b\rangle$ を線形に適用してください。最後に補助線とデータ線の相関を解き、補助線を $|-\rangle$ に返します。

使えるゲートは `Toffoli`、`H` です。位相は厳密に指定どおりとし、回路全体に共通の位相も含めて比較します。
