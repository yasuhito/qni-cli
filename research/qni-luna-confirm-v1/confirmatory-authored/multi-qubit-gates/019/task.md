---
id: confirmatory-authored/multi-qubit-gates/019
title: 二線で起動する三線の巡回ルーター
qubits: 6
available_gates:
- X(target)
- CNOT(control, target)
- Toffoli(control1, control2, target)
allowed_commands:
- qni add
grading_cases:
- id: basis-000000
  setup_commands:
  - qni state set "1|000000>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|000000>'
        amplitude:
          real: 1.0
          imaginary: 0.0
- id: basis-000010
  setup_commands:
  - qni state set "1|000010>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|000010>'
        amplitude:
          real: 1.0
          imaginary: 0.0
- id: basis-000100
  setup_commands:
  - qni state set "1|000100>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|000100>'
        amplitude:
          real: 1.0
          imaginary: 0.0
- id: basis-000110
  setup_commands:
  - qni state set "1|000110>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|000110>'
        amplitude:
          real: 1.0
          imaginary: 0.0
- id: basis-001000
  setup_commands:
  - qni state set "1|001000>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|001000>'
        amplitude:
          real: 1.0
          imaginary: 0.0
- id: basis-001010
  setup_commands:
  - qni state set "1|001010>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|001010>'
        amplitude:
          real: 1.0
          imaginary: 0.0
- id: basis-001100
  setup_commands:
  - qni state set "1|001100>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|001100>'
        amplitude:
          real: 1.0
          imaginary: 0.0
- id: basis-001110
  setup_commands:
  - qni state set "1|001110>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|001110>'
        amplitude:
          real: 1.0
          imaginary: 0.0
- id: basis-010000
  setup_commands:
  - qni state set "1|010000>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|010000>'
        amplitude:
          real: 1.0
          imaginary: 0.0
- id: basis-010010
  setup_commands:
  - qni state set "1|010010>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|010010>'
        amplitude:
          real: 1.0
          imaginary: 0.0
- id: basis-010100
  setup_commands:
  - qni state set "1|010100>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|010100>'
        amplitude:
          real: 1.0
          imaginary: 0.0
- id: basis-010110
  setup_commands:
  - qni state set "1|010110>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|010110>'
        amplitude:
          real: 1.0
          imaginary: 0.0
- id: basis-011000
  setup_commands:
  - qni state set "1|011000>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|011000>'
        amplitude:
          real: 1.0
          imaginary: 0.0
- id: basis-011010
  setup_commands:
  - qni state set "1|011010>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|011010>'
        amplitude:
          real: 1.0
          imaginary: 0.0
- id: basis-011100
  setup_commands:
  - qni state set "1|011100>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|011100>'
        amplitude:
          real: 1.0
          imaginary: 0.0
- id: basis-011110
  setup_commands:
  - qni state set "1|011110>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|011110>'
        amplitude:
          real: 1.0
          imaginary: 0.0
- id: basis-100000
  setup_commands:
  - qni state set "1|100000>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|100000>'
        amplitude:
          real: 1.0
          imaginary: 0.0
- id: basis-100010
  setup_commands:
  - qni state set "1|100010>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|100100>'
        amplitude:
          real: 1.0
          imaginary: 0.0
- id: basis-100100
  setup_commands:
  - qni state set "1|100100>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|101000>'
        amplitude:
          real: 1.0
          imaginary: 0.0
- id: basis-100110
  setup_commands:
  - qni state set "1|100110>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|101100>'
        amplitude:
          real: 1.0
          imaginary: 0.0
- id: basis-101000
  setup_commands:
  - qni state set "1|101000>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|100010>'
        amplitude:
          real: 1.0
          imaginary: 0.0
- id: basis-101010
  setup_commands:
  - qni state set "1|101010>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|100110>'
        amplitude:
          real: 1.0
          imaginary: 0.0
- id: basis-101100
  setup_commands:
  - qni state set "1|101100>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|101010>'
        amplitude:
          real: 1.0
          imaginary: 0.0
- id: basis-101110
  setup_commands:
  - qni state set "1|101110>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|101110>'
        amplitude:
          real: 1.0
          imaginary: 0.0
- id: basis-110000
  setup_commands:
  - qni state set "1|110000>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|110000>'
        amplitude:
          real: 1.0
          imaginary: 0.0
- id: basis-110010
  setup_commands:
  - qni state set "1|110010>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|110010>'
        amplitude:
          real: 1.0
          imaginary: 0.0
- id: basis-110100
  setup_commands:
  - qni state set "1|110100>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|110100>'
        amplitude:
          real: 1.0
          imaginary: 0.0
- id: basis-110110
  setup_commands:
  - qni state set "1|110110>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|110110>'
        amplitude:
          real: 1.0
          imaginary: 0.0
- id: basis-111000
  setup_commands:
  - qni state set "1|111000>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|111000>'
        amplitude:
          real: 1.0
          imaginary: 0.0
- id: basis-111010
  setup_commands:
  - qni state set "1|111010>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|111010>'
        amplitude:
          real: 1.0
          imaginary: 0.0
- id: basis-111100
  setup_commands:
  - qni state set "1|111100>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|111100>'
        amplitude:
          real: 1.0
          imaginary: 0.0
- id: basis-111110
  setup_commands:
  - qni state set "1|111110>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|111110>'
        amplitude:
          real: 1.0
          imaginary: 0.0
---

6線を左から `q0`、`q1`、`q2`、`q3`、`q4`、`q5` と並べ、$|abuvw0\rangle$ と書きます。`q5` は $|0\rangle$ で始める補助線です。先頭5線には任意の状態を入力できます。

$(a,b)=(1,0)$ のときだけ、3本のデータ線を $(u,v,w)\mapsto(v,w,u)$ と巡回させてください。他の制御値ではデータ線をそのままにします。制御線の値は保持し、補助線は入力との相関を解いて $|0\rangle$ に返してください。重ね合わせ上ではこの基底写像を線形に適用します。

使えるゲートは `X`、`CNOT`、`Toffoli` です。位相は厳密に指定どおりとし、回路全体に共通の位相も含めて比較します。
