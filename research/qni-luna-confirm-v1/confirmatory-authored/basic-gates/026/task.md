---
id: confirmatory-authored/basic-gates/026
title: "X 基底で末尾のラベルを二線へ伝える"
qubits: 3
available_gates:
  - CNOT(control, target)
  - X(target)
  - H(target)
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
          - [1, "H", 1]
          - [1, 1, "H"]
          - [1, "Z", 1]
          - ["X", 1, "•"]
          - [1, "X", "•"]
          - [1, 1, "H"]
          - [1, "H", 1]
          - ["H", 1, 1]
---

# X 基底で末尾のラベルを二線へ伝える

一線のラベルを `|k>_X = (|0> + (−1)^k|1>)/√2` で定めます。任意の `a,b,c ∈ {0,1}` に対して
次の作用を持つ回路を作ってください。`⊕` は排他的論理和です。

```text
|a>_X |b>_X |c>_X  →  (−1)^b |a⊕c>_X |b⊕c>_X |c>_X
```

入力はこの基底の任意の重ね合わせを含みます。

ket の量子ビット順は左から `q0`、`q1`、`q2` です。補助ビットは使いません。係数は全体位相も含めて一致させてください。使えるゲートは `CNOT`、`X`、`H` です。
