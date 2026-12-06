---
id: confirmatory-authored/basic-gates/018
title: "条件付き反転に虚数の向きを付ける"
qubits: 2
available_gates:
  - X(target)
  - Z(target)
  - S(target)
  - CNOT(control, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: unitary
      up_to_global_phase: false
      reference_circuit:
        qubits: 2
        cols:
          - ["•", "Y"]
---

# 条件付き反転に虚数の向きを付ける

任意の2量子ビット入力に作用する回路を作ってください。`q0=0` の基底入力はそのまま通します。
残りの二つは `|10> → i|11>` および `|11> → −i|10>` とし、すべての重ね合わせへ線形に拡張します。

ket の量子ビット順は左から `q0`、`q1` です。補助ビットは使いません。係数は全体位相も含めて一致させてください。使えるゲートは `X`、`Z`、`S`、`CNOT` です。
