---
id: confirmatory-authored/multi-qubit-gates/032
title: 二つのゲートの実行順をコヒーレントに選ぶ
qubits: 3
available_gates:
- CZ(control, target)
- CNOT(control, target)
allowed_commands:
- qni add
checks:
  tolerance: 1.0e-09
  items:
  - type: unitary
    up_to_global_phase: false
    reference_circuit:
      qubits: 3
      cols:
      - [X, 1, 1]
      - [•, Z, •]
      - [•, X, •]
      - [X, 1, 1]
      - [•, X, •]
      - [•, Z, •]
---

線の順は左から順序選択線 `q0`、データ線 `q1`、データ線 `q2` です。データに作用するゲート A は `q2` を制御、`q1` を標的とする CZ、ゲート B は同じ制御と標的を使う CNOT とします。

`q0` が 0 の枝では A を適用してから B を適用し、1 の枝では B を適用してから A を適用してください。`q0` の値を保ち、順序の異なる枝の間でも相対位相を保ちます。任意の3線入力に対してこの写像を線形に適用します。たとえば $|001\rangle\mapsto |011\rangle$、$|101\rangle\mapsto -|111\rangle$ です。

補助量子ビットは使いません。使えるゲートは `CZ`、`CNOT` です。位相は厳密に指定どおりとし、回路全体に共通の位相も含めて比較します。
