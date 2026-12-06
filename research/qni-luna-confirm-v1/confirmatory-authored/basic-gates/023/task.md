---
id: confirmatory-authored/basic-gates/023
title: "入力時の位相を載せた五線の巡回移動"
qubits: 5
available_gates:
  - S(target)
  - T(target)
  - CZ(control, target)
  - CNOT(control, target)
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
          - [1, "X", 1, 1, "•"]
          - [1, "S", 1, 1, 1]
          - [1, "X", 1, 1, "•"]
          - ["•", 1, 1, "Z", 1]
          - [1, 1, "•", 1, "Z"]
          - [1, 1, 1, "T", 1]
          - ["Swap", "Swap", 1, 1, 1]
          - [1, "Swap", "Swap", 1, 1]
          - [1, 1, "Swap", "Swap", 1]
          - [1, 1, 1, "Swap", "Swap"]
---

# 入力時の位相を載せた五線の巡回移動

ket の文字 `a,b,c,d,e` を入力時の値として固定し、任意の基底入力を次の規則で写してください。

```text
|a,b,c,d,e>  →  i^(b⊕e) (−1)^(a·d+c·e) exp(iπd/4) |b,c,d,e,a>
```

`⊕` は排他的論理和です。係数のすべての文字は移動前の値を指します。任意の重ね合わせにも同じ線形変換を施してください。

ket の量子ビット順は左から `q0`、`q1`、`q2`、`q3`、`q4` です。補助ビットは使いません。係数は全体位相も含めて一致させてください。使えるゲートは `S`、`T`、`CZ`、`CNOT` です。
