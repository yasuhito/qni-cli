---
id: confirmatory-authored/basic-gates/034
title: "排他的論理和を含む二線の符号表"
qubits: 2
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
        qubits: 2
        cols:
          - ["•", "X"]
          - ["H", 1]
          - [1, "H"]
---

# 排他的論理和を含む二線の符号表

任意の二量子ビット入力に線形に作用する回路を作る。各計算基底入力 `|ab⟩` からは下の状態を得ること。

`|ab⟩ → (1/2) Σ_(u,v∈{0,1}) (−1)^(au + (a⊕b)v) |uv⟩`

`⊕` はビットの排他的論理和を表す。符号の指数に含まれる加算は整数の加算としてよい。

量子ビットは `q0`、`q1` の順で、ket の左端が `q0`。 補助ビットは使わない。全体位相も含めて振幅を一致させること。

使用できるゲートは `H`、`CNOT`。
