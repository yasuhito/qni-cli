---
id: confirmatory-authored/basic-gates/019
title: "二組のベル基底に交差位相を付ける"
qubits: 4
available_gates:
  - H(target)
  - CNOT(control, target)
  - S(target)
  - CZ(control, target)
  - Z(target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: unitary
      up_to_global_phase: false
      reference_circuit:
        qubits: 4
        cols:
          - ["•", "X", 1, 1]
          - ["H", 1, 1, 1]
          - [1, 1, "•", "X"]
          - [1, 1, "H", 1]
          - ["S", 1, 1, 1]
          - ["•", 1, "Z", 1]
          - [1, "•", 1, "Z"]
          - [1, "Z", 1, 1]
          - [1, 1, "H", 1]
          - [1, 1, "•", "X"]
          - ["H", 1, 1, 1]
          - ["•", "X", 1, 1]
---

# 二組のベル基底に交差位相を付ける

`B(p,r) = (|0,r> + (−1)^p |1,1⊕r>)/√2` とし、`⊕` は排他的論理和とします。
`q0,q1` と `q2,q3` の二組について、任意の `p,r,s,t ∈ {0,1}` で次の作用を実現してください。

```text
B(p,r) ⊗ B(s,t)  →  i^p (−1)^(p·s + r·t + r) B(p,r) ⊗ B(s,t)
```

二組のベル基底の重ね合わせにも同じ回路を使います。

ket の量子ビット順は左から `q0`、`q1`、`q2`、`q3` です。補助ビットは使いません。係数は全体位相も含めて一致させてください。使えるゲートは `H`、`CNOT`、`S`、`CZ`、`Z` です。
