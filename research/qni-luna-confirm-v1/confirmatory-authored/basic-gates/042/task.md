---
id: confirmatory-authored/basic-gates/042
title: "基底を変えながら三線を巡回"
qubits: 3
available_gates:
  - H(target)
  - SWAP(target1, target2)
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
          - ["Swap", "Swap", 1]
          - [1, "Swap", "Swap"]
          - ["H", 1, 1]
          - [1, "H", 1]
---

# 基底を変えながら三線を巡回

`|x_0⟩=(|0⟩+|1⟩)/√2`、`|x_1⟩=(|0⟩−|1⟩)/√2` とおく。任意の `a,b,c∈{0,1}` について、積基底の入力 `|a⟩|b⟩|x_c⟩` を `|x_b⟩|c⟩|a⟩` に送る。積基底の重ね合わせにも線形に作用させる。

量子ビットは `q0`、`q1`、`q2` の順で、ket の左端が `q0`。 補助ビットは使わない。全体位相も含めて振幅を一致させること。

使用できるゲートは `H`、`SWAP`。
