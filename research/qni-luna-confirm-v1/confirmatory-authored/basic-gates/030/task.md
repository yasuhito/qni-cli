---
id: confirmatory-authored/basic-gates/030
title: "指定した積状態の成分だけ符号を変える"
qubits: 3
available_gates:
  - H(target)
  - X(target)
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
          - [1, 1, "H"]
          - [1, "X", 1]
          - ["H", 1, 1]
          - ["X", "•", "•"]
          - ["H", 1, 1]
          - [1, "X", 1]
          - [1, 1, "H"]
          - [1, "H", 1]
---

# 指定した積状態の成分だけ符号を変える

`|s> = |1>⊗|+>⊗|->` とし、`|±> = (|0>±|1>)/√2` とします。
任意の3量子ビット入力 `|ψ>` を `|ψ> − 2|s>⟨s|ψ⟩` に写してください。
つまり `|s>` 方向の振幅だけを反転させ、`|s>` に直交するすべての成分を保ちます。

ket の量子ビット順は左から `q0`、`q1`、`q2` です。補助ビットは使いません。係数は全体位相も含めて一致させてください。使えるゲートは `H`、`X`、`Toffoli` です。
