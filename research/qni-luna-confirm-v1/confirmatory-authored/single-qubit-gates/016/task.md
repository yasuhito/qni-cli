---
id: confirmatory-authored/single-qubit-gates/016
title: 三線の位相表を単一線の回転に分解する
qubits: 3
available_gates:
- Rz(angle, target)
- GlobalPhase(angle, target)
allowed_commands:
- qni add
checks:
  tolerance: 1e-9
  items:
  - type: unitary
    up_to_global_phase: false
    reference_circuit:
      qubits: 3
      cols:
      - - P(pi/3)
        - P(5*pi/12)
        - P(-pi/4)
      - - GlobalPhase(-pi/6)
        - 1
        - 1
---

# 三線の位相表を単一線の回転に分解する

任意の3線入力について、計算基底の各振幅に exp(iπk/12) を掛けてください。ビット列は左から q0、q1、q2 です。

| ビット列 | k |
| --- | ---: |
| 000 | 1 |
| 001 | −2 |
| 010 | 6 |
| 011 | 3 |
| 100 | 5 |
| 101 | 2 |
| 110 | 10 |
| 111 | 7 |

補助ビットはありません。許可するゲートは Rz(θ) = exp(−iθZ/2) と、回路全体を exp(−iθ/2) 倍する GlobalPhase(θ) です。表の位相には共通のオフセットも含まれます。`operations` の JSON で回路を提出してください。
