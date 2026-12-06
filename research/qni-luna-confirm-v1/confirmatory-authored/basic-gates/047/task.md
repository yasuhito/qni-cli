---
id: confirmatory-authored/basic-gates/047
title: "並べ替えた五線で二つの出力を干渉させる"
qubits: 5
available_gates:
  - H(target)
  - CZ(control, target)
  - SWAP(target1, target2)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: unitary
      up_to_global_phase: false
      reference_circuit:
        qubits: 5
        cols:
          - ["Swap", 1, 1, "Swap", 1]
          - [1, "Swap", 1, 1, "Swap"]
          - [1, 1, "Swap", "Swap", 1]
          - [1, 1, 1, "Swap", "Swap"]
          - [1, 1, "•", 1, "Z"]
          - [1, 1, 1, "H", 1]
          - ["H", 1, 1, 1, 1]
          - ["Z", 1, 1, "•", 1]
          - [1, 1, "•", "Z", 1]
          - ["Z", "•", 1, 1, 1]
---

# 並べ替えた五線で二つの出力を干渉させる

入力ラベルを `a,b,c,d,e∈{0,1}` とする。各計算基底入力を、出力の第1・第4位置が変化する次の四項に写す。

`|a b c d e⟩ → (1/2) Σ_(u,v∈{0,1}) (−1)^(bu + dv + uv + au + ev + ac) |v e a u c⟩`

指数の積と和は整数として計算する。u, v は総和の添字で、a, b, c, d, e は元の入力値を指す。この式を任意の入力に線形に適用する。

量子ビットは `q0`、`q1`、`q2`、`q3`、`q4` の順で、ket の左端が `q0`。 補助ビットは使わない。全体位相も含めて振幅を一致させること。

使用できるゲートは `H`、`CZ`、`SWAP`。
