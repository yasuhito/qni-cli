---
id: confirmatory-authored/basic-gates/022
title: "中央の値で二線反転の振幅を変える"
qubits: 3
available_gates:
  - H(target)
  - CNOT(control, target)
  - Rz(angle, target)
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
          - ["H", 1, 1]
          - [1, 1, "H"]
          - ["X", "•", 1]
          - ["X", 1, "•"]
          - ["Rz(π/4)", 1, 1]
          - ["X", 1, "•"]
          - ["X", "•", 1]
          - [1, 1, "H"]
          - ["H", 1, 1]
---

# 中央の値で二線反転の振幅を変える

任意の3量子ビット入力に作用する回路を作ってください。各基底入力 `|a,b,c>` の出力を
次式で定め、重ね合わせには線形に適用します。

```text
cos(π/8) |a,b,c> − i (−1)^b sin(π/8) |1−a,b,1−c>
```

`Rz(θ)` の固有値は `|0>` で `exp(−iθ/2)`、`|1>` で `exp(iθ/2)` です。

ket の量子ビット順は左から `q0`、`q1`、`q2` です。補助ビットは使いません。係数は全体位相も含めて一致させてください。使えるゲートは `H`、`CNOT`、`Rz` です。
