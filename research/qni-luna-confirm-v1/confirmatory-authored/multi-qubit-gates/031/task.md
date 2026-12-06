---
id: confirmatory-authored/multi-qubit-gates/031
title: 三線の位相反転をコヒーレントに訂正する
qubits: 5
available_gates:
- H(target)
- X(target)
- CNOT(control, target)
- Toffoli(control1, control2, target)
allowed_commands:
- qni add
grading_cases:
- id: error-none-logical-0
  setup_commands:
  - qni state set "0.35355339059327373|00000>+0.35355339059327373|00100>+0.35355339059327373|01000>+0.35355339059327373|01100>+0.35355339059327373|10000>+0.35355339059327373|10100>+0.35355339059327373|11000>+0.35355339059327373|11100>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|00000>'
        amplitude:
          real: 0.35355339059327373
          imaginary: 0.0
      - basis: '|00100>'
        amplitude:
          real: 0.35355339059327373
          imaginary: 0.0
      - basis: '|01000>'
        amplitude:
          real: 0.35355339059327373
          imaginary: 0.0
      - basis: '|01100>'
        amplitude:
          real: 0.35355339059327373
          imaginary: 0.0
      - basis: '|10000>'
        amplitude:
          real: 0.35355339059327373
          imaginary: 0.0
      - basis: '|10100>'
        amplitude:
          real: 0.35355339059327373
          imaginary: 0.0
      - basis: '|11000>'
        amplitude:
          real: 0.35355339059327373
          imaginary: 0.0
      - basis: '|11100>'
        amplitude:
          real: 0.35355339059327373
          imaginary: 0.0
- id: error-none-logical-1
  setup_commands:
  - qni state set "0.35355339059327373|00000>-0.35355339059327373|00100>-0.35355339059327373|01000>+0.35355339059327373|01100>-0.35355339059327373|10000>+0.35355339059327373|10100>+0.35355339059327373|11000>-0.35355339059327373|11100>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|00000>'
        amplitude:
          real: 0.35355339059327373
          imaginary: 0.0
      - basis: '|00100>'
        amplitude:
          real: -0.35355339059327373
          imaginary: 0.0
      - basis: '|01000>'
        amplitude:
          real: -0.35355339059327373
          imaginary: 0.0
      - basis: '|01100>'
        amplitude:
          real: 0.35355339059327373
          imaginary: 0.0
      - basis: '|10000>'
        amplitude:
          real: -0.35355339059327373
          imaginary: 0.0
      - basis: '|10100>'
        amplitude:
          real: 0.35355339059327373
          imaginary: 0.0
      - basis: '|11000>'
        amplitude:
          real: 0.35355339059327373
          imaginary: 0.0
      - basis: '|11100>'
        amplitude:
          real: -0.35355339059327373
          imaginary: 0.0
- id: error-0-logical-0
  setup_commands:
  - qni state set "0.35355339059327373|00000>+0.35355339059327373|00100>+0.35355339059327373|01000>+0.35355339059327373|01100>-0.35355339059327373|10000>-0.35355339059327373|10100>-0.35355339059327373|11000>-0.35355339059327373|11100>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|00011>'
        amplitude:
          real: 0.35355339059327373
          imaginary: 0.0
      - basis: '|00111>'
        amplitude:
          real: 0.35355339059327373
          imaginary: 0.0
      - basis: '|01011>'
        amplitude:
          real: 0.35355339059327373
          imaginary: 0.0
      - basis: '|01111>'
        amplitude:
          real: 0.35355339059327373
          imaginary: 0.0
      - basis: '|10011>'
        amplitude:
          real: 0.35355339059327373
          imaginary: 0.0
      - basis: '|10111>'
        amplitude:
          real: 0.35355339059327373
          imaginary: 0.0
      - basis: '|11011>'
        amplitude:
          real: 0.35355339059327373
          imaginary: 0.0
      - basis: '|11111>'
        amplitude:
          real: 0.35355339059327373
          imaginary: 0.0
- id: error-0-logical-1
  setup_commands:
  - qni state set "0.35355339059327373|00000>-0.35355339059327373|00100>-0.35355339059327373|01000>+0.35355339059327373|01100>+0.35355339059327373|10000>-0.35355339059327373|10100>-0.35355339059327373|11000>+0.35355339059327373|11100>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|00011>'
        amplitude:
          real: 0.35355339059327373
          imaginary: 0.0
      - basis: '|00111>'
        amplitude:
          real: -0.35355339059327373
          imaginary: 0.0
      - basis: '|01011>'
        amplitude:
          real: -0.35355339059327373
          imaginary: 0.0
      - basis: '|01111>'
        amplitude:
          real: 0.35355339059327373
          imaginary: 0.0
      - basis: '|10011>'
        amplitude:
          real: -0.35355339059327373
          imaginary: 0.0
      - basis: '|10111>'
        amplitude:
          real: 0.35355339059327373
          imaginary: 0.0
      - basis: '|11011>'
        amplitude:
          real: 0.35355339059327373
          imaginary: 0.0
      - basis: '|11111>'
        amplitude:
          real: -0.35355339059327373
          imaginary: 0.0
- id: error-1-logical-0
  setup_commands:
  - qni state set "0.35355339059327373|00000>+0.35355339059327373|00100>-0.35355339059327373|01000>-0.35355339059327373|01100>+0.35355339059327373|10000>+0.35355339059327373|10100>-0.35355339059327373|11000>-0.35355339059327373|11100>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|00010>'
        amplitude:
          real: 0.35355339059327373
          imaginary: 0.0
      - basis: '|00110>'
        amplitude:
          real: 0.35355339059327373
          imaginary: 0.0
      - basis: '|01010>'
        amplitude:
          real: 0.35355339059327373
          imaginary: 0.0
      - basis: '|01110>'
        amplitude:
          real: 0.35355339059327373
          imaginary: 0.0
      - basis: '|10010>'
        amplitude:
          real: 0.35355339059327373
          imaginary: 0.0
      - basis: '|10110>'
        amplitude:
          real: 0.35355339059327373
          imaginary: 0.0
      - basis: '|11010>'
        amplitude:
          real: 0.35355339059327373
          imaginary: 0.0
      - basis: '|11110>'
        amplitude:
          real: 0.35355339059327373
          imaginary: 0.0
- id: error-1-logical-1
  setup_commands:
  - qni state set "0.35355339059327373|00000>-0.35355339059327373|00100>+0.35355339059327373|01000>-0.35355339059327373|01100>-0.35355339059327373|10000>+0.35355339059327373|10100>-0.35355339059327373|11000>+0.35355339059327373|11100>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|00010>'
        amplitude:
          real: 0.35355339059327373
          imaginary: 0.0
      - basis: '|00110>'
        amplitude:
          real: -0.35355339059327373
          imaginary: 0.0
      - basis: '|01010>'
        amplitude:
          real: -0.35355339059327373
          imaginary: 0.0
      - basis: '|01110>'
        amplitude:
          real: 0.35355339059327373
          imaginary: 0.0
      - basis: '|10010>'
        amplitude:
          real: -0.35355339059327373
          imaginary: 0.0
      - basis: '|10110>'
        amplitude:
          real: 0.35355339059327373
          imaginary: 0.0
      - basis: '|11010>'
        amplitude:
          real: 0.35355339059327373
          imaginary: 0.0
      - basis: '|11110>'
        amplitude:
          real: -0.35355339059327373
          imaginary: 0.0
- id: error-2-logical-0
  setup_commands:
  - qni state set "0.35355339059327373|00000>-0.35355339059327373|00100>+0.35355339059327373|01000>-0.35355339059327373|01100>+0.35355339059327373|10000>-0.35355339059327373|10100>+0.35355339059327373|11000>-0.35355339059327373|11100>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|00001>'
        amplitude:
          real: 0.35355339059327373
          imaginary: 0.0
      - basis: '|00101>'
        amplitude:
          real: 0.35355339059327373
          imaginary: 0.0
      - basis: '|01001>'
        amplitude:
          real: 0.35355339059327373
          imaginary: 0.0
      - basis: '|01101>'
        amplitude:
          real: 0.35355339059327373
          imaginary: 0.0
      - basis: '|10001>'
        amplitude:
          real: 0.35355339059327373
          imaginary: 0.0
      - basis: '|10101>'
        amplitude:
          real: 0.35355339059327373
          imaginary: 0.0
      - basis: '|11001>'
        amplitude:
          real: 0.35355339059327373
          imaginary: 0.0
      - basis: '|11101>'
        amplitude:
          real: 0.35355339059327373
          imaginary: 0.0
- id: error-2-logical-1
  setup_commands:
  - qni state set "0.35355339059327373|00000>+0.35355339059327373|00100>-0.35355339059327373|01000>-0.35355339059327373|01100>-0.35355339059327373|10000>-0.35355339059327373|10100>+0.35355339059327373|11000>+0.35355339059327373|11100>"
  checks:
    tolerance: 1.0e-09
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|00001>'
        amplitude:
          real: 0.35355339059327373
          imaginary: 0.0
      - basis: '|00101>'
        amplitude:
          real: -0.35355339059327373
          imaginary: 0.0
      - basis: '|01001>'
        amplitude:
          real: -0.35355339059327373
          imaginary: 0.0
      - basis: '|01101>'
        amplitude:
          real: 0.35355339059327373
          imaginary: 0.0
      - basis: '|10001>'
        amplitude:
          real: -0.35355339059327373
          imaginary: 0.0
      - basis: '|10101>'
        amplitude:
          real: 0.35355339059327373
          imaginary: 0.0
      - basis: '|11001>'
        amplitude:
          real: 0.35355339059327373
          imaginary: 0.0
      - basis: '|11101>'
        amplitude:
          real: -0.35355339059327373
          imaginary: 0.0
---

量子ビットを左から `q0` から `q4` の順に並べます。最初の3線に符号化された論理状態を $|\psi_L\rangle=\alpha|+++\rangle+\beta|---\rangle$ とします。$|\pm\rangle=(|0\rangle\pm|1\rangle)/\sqrt2$ です。後ろ2線は $|00\rangle$ から始める検査結果の出力線です。

入力の最初の3線には、下表のいずれかの演算子 $E$ がすでに作用しています。任意の $\alpha,\beta$ について $E|\psi_L\rangle|00\rangle$ を $|\psi_L\rangle|s_E\rangle$ に写してください。`s_E` の左が `q3`、右が `q4` です。異なる誤りの枝を重ね合わせた入力にもこの写像を線形に適用します。結果の2線は表の値を出力し、追加の補助量子ビットは使いません。

| 誤り $E$ | $s_E$ |
| --- | --- |
| 恒等 | `00` |
| `q0` 上の Z | `11` |
| `q1` 上の Z | `10` |
| `q2` 上の Z | `01` |

使えるゲートは `H`、`X`、`CNOT`、`Toffoli` です。位相は厳密に指定どおりとし、回路全体に共通の位相も含めて比較します。
