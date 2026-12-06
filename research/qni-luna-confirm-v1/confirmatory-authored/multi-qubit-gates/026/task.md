---
id: confirmatory-authored/multi-qubit-gates/026
title: 非最大もつれ状態を軸にする反射
qubits: 2
available_gates:
- X(target)
- CNOT(control, target)
- CZ(control, target)
- Ry(angle, target)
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
      - [Ry(-pi/3), 1]
      - [X, 1]
      - [1, X]
      - [•, Z]
      - [1, X]
      - [X, 1]
      - [Ry(pi/3), 1]
      - [•, X]
---

2線は左から `q0`、`q1` とします。$|v\rangle=\frac{\sqrt3}{2}|00\rangle+\frac12|11\rangle$ として、任意の入力 $|\psi\rangle$ を $(I-2|v\rangle\langle v|)|\psi\rangle$ に写してください。$|v\rangle$ と平行な成分の符号を反転し、$|v\rangle$ に直交するすべての成分を保ちます。

補助量子ビットは使いません。使えるゲートは `X`、`CNOT`、`CZ`、`Ry` です。位相は厳密に指定どおりとし、回路全体に共通の位相も含めて比較します。
