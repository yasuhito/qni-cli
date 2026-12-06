---
id: confirmatory-authored/basic-gates/028
title: "中央を X 基底で見て両端を交換する"
qubits: 3
available_gates:
  - H(target)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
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
          - [1, "H", 1]
          - ["Swap", "•", "Swap"]
          - [1, "H", 1]
---

# 中央を X 基底で見て両端を交換する

中央の `q1` が `|+> = (|0>+|1>)/√2` にある成分では、両端をそのまま通してください。
`|-> = (|0>−|1>)/√2` にある成分では、両端の `q0` と `q2` を交換してください。
どちらも中央の基底状態は保ち、任意の3量子ビット入力にこの規則を線形に適用します。

ket の量子ビット順は左から `q0`、`q1`、`q2` です。補助ビットは使いません。係数は全体位相も含めて一致させてください。使えるゲートは `H`、`CNOT`、`Toffoli` です。
