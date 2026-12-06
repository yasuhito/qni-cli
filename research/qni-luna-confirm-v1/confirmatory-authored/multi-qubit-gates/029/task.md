---
id: confirmatory-authored/multi-qubit-gates/029
title: ベル基底の符号とずれを読み分ける
qubits: 2
available_gates:
- H(target)
- CNOT(control, target)
allowed_commands:
- qni add
checks:
  tolerance: 1.0e-09
  items:
  - type: unitary
    up_to_global_phase: false
    reference_circuit:
      qubits: 2
      cols:
      - [•, X]
      - [H, 1]
---

2線の順は左から `q0`、`q1` とします。ベル基底の4状態を次の表どおりに変換してください。表の各分子は $\sqrt2$ で割って正規化します。任意の入力ではこの基底での変換を線形に適用します。

| 入力状態の分子 | 出力 |
| --- | --- |
| $|00\rangle+|11\rangle$ | $|00\rangle$ |
| $|00\rangle-|11\rangle$ | $|10\rangle$ |
| $|01\rangle+|10\rangle$ | $|01\rangle$ |
| $|01\rangle-|10\rangle$ | $|11\rangle$ |

補助量子ビットは使いません。使えるゲートは `H`、`CNOT` です。位相は厳密に指定どおりとし、回路全体に共通の位相も含めて比較します。
