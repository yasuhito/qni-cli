---
id: confirmatory-authored/single-qubit-gates/008
title: 非可換な三つのパルスを元に戻す
qubits: 2
available_gates:
- Rx(angle, target)
- Rz(angle, target)
allowed_commands:
- qni add
grading_cases:
- id: input-00
  setup_commands:
  - qni state set "1|00>"
  checks:
    tolerance: 1e-9
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|00>'
        amplitude:
          real: 0.6585308833988628
          imaginary: -0.4984586668665639
      - basis: '|10>'
        amplitude:
          real: -0.039229547863922465
          imaginary: 0.5624385082921629
- id: input-01
  setup_commands:
  - qni state set "1|01>"
  checks:
    tolerance: 1e-9
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|01>'
        amplitude:
          real: 0.6585308833988628
          imaginary: -0.4984586668665639
      - basis: '|11>'
        amplitude:
          real: -0.039229547863922465
          imaginary: 0.5624385082921629
- id: input-10
  setup_commands:
  - qni state set "1|10>"
  checks:
    tolerance: 1e-9
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|00>'
        amplitude:
          real: 0.039229547863922465
          imaginary: 0.5624385082921629
      - basis: '|10>'
        amplitude:
          real: 0.6585308833988628
          imaginary: 0.4984586668665639
- id: input-11
  setup_commands:
  - qni state set "1|11>"
  checks:
    tolerance: 1e-9
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|01>'
        amplitude:
          real: 0.039229547863922465
          imaginary: 0.5624385082921629
      - basis: '|11>'
        amplitude:
          real: 0.6585308833988628
          imaginary: 0.4984586668665639
---

# 非可換な三つのパルスを元に戻す

2線の入力が、q0 に順番に Rx(π/5)、Rz(−π/3)、Rx(π/4) を受けた直後の状態として渡されます。このパルス列より前の状態を復元する補正回路を提出してください。元の状態は任意で、q0 と q1 が絡み合っていることもあります。

ket の左端が q0、右端が q1 です。使用ゲートは Rx と Rz（Rα(θ) = exp(−iθσα/2)）で、補助ビットはありません。復元は全体位相を含めて厳密に要求します。補正部分を `operations` の JSON にしてください。
