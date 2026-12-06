---
id: confirmatory-authored/basic-gates/045
title: 虚数位相のラベルを末尾の和差に移す
qubits: 2
available_gates:
  - H(target)
  - S(target)
  - Phase(angle, target)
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
          - [1, "H"]
          - ["S†", 1]
          - ["H", 1]
          - ["•", "Z"]
          - ["H", 1]
          - ["S", 1]
---

# 虚数位相のラベルを末尾の和差に移す

`|y_a⟩ = (|0⟩ + i(−1)^a|1⟩)/√2` とする。任意の `a,b∈{0,1}` について、先頭が `|y_a⟩`、末尾が `|b⟩` の入力を次の状態に移す。

`|y_a⟩ |b⟩ → |y_a⟩ (|0⟩ + (−1)^(a⊕b)|1⟩)/√2`

`⊕` は排他的論理和。先頭は元の状態に戻し、末尾の二項が和か差かを元の二つのラベルで決める。この規則を、四つの積基底入力の任意の重ね合わせにも線形に適用する。

量子ビットは左から `q0`、`q1`。補助ビットは使わない。全体位相も含めて振幅を一致させること。使用できるゲートは `H`、`S`、`Phase`、`CNOT`。
