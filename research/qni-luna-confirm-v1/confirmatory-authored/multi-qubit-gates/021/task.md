---
id: confirmatory-authored/multi-qubit-gates/021
title: 負の X 固有状態で入る反転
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
      - [H, 1]
      - [•, X]
      - [H, 1]
---

左から `q0`、`q1` の順で、任意の2量子ビット入力を変換します。`q0` が $|+\rangle=(|0\rangle+|1\rangle)/\sqrt2$ の枝では `q1` をそのままにし、$|-\rangle=(|0\rangle-|1\rangle)/\sqrt2$ の枝では `q1` に X を作用させてください。どちらの枝でも `q0` は元の状態に保ちます。

補助量子ビットは使いません。使えるゲートは `H`、`CNOT` です。位相は厳密に指定どおりとし、回路全体に共通の位相も含めて比較します。
