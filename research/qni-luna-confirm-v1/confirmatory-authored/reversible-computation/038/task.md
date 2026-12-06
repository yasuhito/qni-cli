---
id: confirmatory-authored/reversible-computation/038
title: "二つの検査式を同時に満たす語の標識"
qubits: 5
available_gates:
  - X(target)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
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
          - ["X", 1, 1, 1, 1]
          - [1, "X", 1, 1, 1]
          - [1, 1, "X", 1, 1]
          - ["•", "•", "•", "•", "X"]
          - [1, 1, "X", 1, 1]
          - [1, "X", 1, 1, 1]
          - ["X", 1, 1, 1, 1]
          - ["X", 1, 1, 1, 1]
          - [1, 1, 1, "X", 1]
          - ["•", "•", "•", "•", "X"]
          - [1, 1, 1, "X", 1]
          - ["X", 1, 1, 1, 1]
          - [1, "X", 1, 1, 1]
          - ["•", "•", "•", "•", "X"]
          - [1, "X", 1, 1, 1]
          - [1, 1, "X", 1, 1]
          - [1, 1, 1, "X", 1]
          - ["•", "•", "•", "•", "X"]
          - [1, 1, 1, "X", 1]
          - [1, 1, "X", 1, 1]
---

# 二つの検査式を同時に満たす語の標識

4ビット語 `abcd` に対し、二つの検査式 `a⊕b⊕c=0` と `b⊕d=1` がともに成立するときだけ、標識線 `t` を反転せよ。元の語はそのまま返す。`⊕` は排他的論理和。

ket の左から `q0=a, q1=b, q2=c, q3=d, q4=t` の順。五線の入力は任意とし、追加の補助線は使わない。どの基底入力にも位相を付けず、出力 ket の係数を `+1` にする。使用できるゲートは X、CNOT、Toffoli。
