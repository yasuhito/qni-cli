---
id: confirmatory-authored/basic-gates/031
title: "二段の干渉で移動する位相ラベル"
qubits: 5
available_gates:
  - H(target)
  - CNOT(control, target)
  - S(target)
  - CZ(control, target)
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
          - [1, "•", "Z", 1, 1]
          - ["H", 1, 1, 1, 1]
          - ["•", "X", 1, 1, 1]
          - ["S", 1, 1, 1, 1]
          - ["•", 1, 1, "Z", 1]
          - [1, "H", 1, 1, 1]
          - ["X", "•", 1, 1, 1]
          - ["•", 1, 1, 1, "Z"]
---

# 二段の干渉で移動する位相ラベル

任意の5量子ビット入力に作用する回路を作ってください。基底入力 `|a,b,c,d,e>` に対し、
末尾三つの値を保ち、`u,v ∈ {0,1}` の四通りについて `|u,v,c,d,e>` に次の振幅を割り当てます。

```text
x = u⊕v
振幅 = (1/2) i^x (−1)^(a·x + (b⊕x)·v + c·b + d·x + e·u)
```

ここで `⊕` は排他的論理和です。列挙外の ket の振幅は 0 とし、任意の重ね合わせへ線形に拡張します。

ket の量子ビット順は左から `q0`、`q1`、`q2`、`q3`、`q4` です。補助ビットは使いません。係数は全体位相も含めて一致させてください。使えるゲートは `H`、`CNOT`、`S`、`CZ` です。
