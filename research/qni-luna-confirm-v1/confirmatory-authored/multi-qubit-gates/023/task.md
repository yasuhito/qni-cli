---
id: confirmatory-authored/multi-qubit-gates/023
title: 符号空間から漏れた成分を通過させる論理回転
qubits: 5
available_gates:
- CNOT(control, target)
- Toffoli(control1, control2, target)
- MCX(controls, target)
- CRy(angle, control, target)
allowed_commands:
- qni add
grading_cases:
- id: basis-00000
  setup_commands:
  - qni state set "1|00000>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|00000>'
        amplitude:
          real: 1.0
          imaginary: 0.0
- id: basis-00010
  setup_commands:
  - qni state set "1|00010>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|00010>'
        amplitude:
          real: 1.0
          imaginary: 0.0
- id: basis-00100
  setup_commands:
  - qni state set "1|00100>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|00100>'
        amplitude:
          real: 1.0
          imaginary: 0.0
- id: basis-00110
  setup_commands:
  - qni state set "1|00110>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|00110>'
        amplitude:
          real: 1.0
          imaginary: 0.0
- id: basis-01000
  setup_commands:
  - qni state set "1|01000>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|01000>'
        amplitude:
          real: 1.0
          imaginary: 0.0
- id: basis-01010
  setup_commands:
  - qni state set "1|01010>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|01010>'
        amplitude:
          real: 1.0
          imaginary: 0.0
- id: basis-01100
  setup_commands:
  - qni state set "1|01100>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|01100>'
        amplitude:
          real: 1.0
          imaginary: 0.0
- id: basis-01110
  setup_commands:
  - qni state set "1|01110>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|01110>'
        amplitude:
          real: 1.0
          imaginary: 0.0
- id: basis-10000
  setup_commands:
  - qni state set "1|10000>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|10000>'
        amplitude:
          real: 1.0
          imaginary: 0.0
- id: basis-10010
  setup_commands:
  - qni state set "1|10010>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|10010>'
        amplitude:
          real: 0.8660254037844386
          imaginary: 0.0
      - basis: '|10100>'
        amplitude:
          real: 0.5
          imaginary: 0.0
- id: basis-10100
  setup_commands:
  - qni state set "1|10100>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|10100>'
        amplitude:
          real: 0.8660254037844386
          imaginary: 0.0
      - basis: '|10010>'
        amplitude:
          real: -0.5
          imaginary: 0.0
- id: basis-10110
  setup_commands:
  - qni state set "1|10110>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|10110>'
        amplitude:
          real: 1.0
          imaginary: 0.0
- id: basis-11000
  setup_commands:
  - qni state set "1|11000>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|11000>'
        amplitude:
          real: 1.0
          imaginary: 0.0
- id: basis-11010
  setup_commands:
  - qni state set "1|11010>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|11010>'
        amplitude:
          real: 1.0
          imaginary: 0.0
- id: basis-11100
  setup_commands:
  - qni state set "1|11100>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|11100>'
        amplitude:
          real: 1.0
          imaginary: 0.0
- id: basis-11110
  setup_commands:
  - qni state set "1|11110>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|11110>'
        amplitude:
          real: 1.0
          imaginary: 0.0
---

左から `q0`〜`q4` の5線を使います。データはペア $(q0,q1)$ と $(q2,q3)$ に分けます。各ペアの論理状態は $|0_L\rangle=|01\rangle$、$|1_L\rangle=|10\rangle$ です。`q4` は $|0\rangle$ で始め、最後に他の線との相関を解いて $|0\rangle$ に返します。

最初のペアが $|1_L\rangle$ の場合、2番目のペアの論理部分に $R_y(\pi/3)=e^{-i\pi Y/6}$ を適用してください。具体的には $|01\rangle\mapsto \frac{\sqrt3}{2}|01\rangle+\frac12|10\rangle$、$|10\rangle\mapsto-\frac12|01\rangle+\frac{\sqrt3}{2}|10\rangle$ です。2番目のペアの $|00\rangle$ と $|11\rangle$ はそのままにします。最初のペアは変えず、それが $|1_L\rangle$ 以外の基底状態の場合は2番目のペアも変えません。これらを4データ線の任意の入力に線形に適用します。

使えるゲートは `CNOT`、`Toffoli`、`MCX`、`CRy` です。位相は厳密に指定どおりとし、回路全体に共通の位相も含めて比較します。
