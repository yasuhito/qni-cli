---
id: confirmatory-authored/basic-gates/046
title: "先頭の干渉に連動する二本のラベル"
qubits: 3
available_gates:
  - H(target)
  - CNOT(control, target)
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
          - ["•", 1, "X"]
          - ["•", "X", 1]
          - ["H", 1, 1]
          - ["•", "X", 1]
          - ["•", 1, "X"]
---

# 先頭の干渉に連動する二本のラベル

計算基底 `|a b c⟩` の出力を、先頭ビットが0の項と1の項に分けて次のように指定する。

`|a b c⟩ → (|0 (b⊕a) (c⊕a)⟩ + (−1)^a |1 (b⊕a⊕1) (c⊕a⊕1)⟩)/√2`

`⊕` はビットの排他的論理和。任意の入力に対して、基底成分ごとにこの規則を線形に適用する。

量子ビットは `q0`、`q1`、`q2` の順で、ket の左端が `q0`。 補助ビットは使わない。全体位相も含めて振幅を一致させること。

使用できるゲートは `H`、`CNOT`。
