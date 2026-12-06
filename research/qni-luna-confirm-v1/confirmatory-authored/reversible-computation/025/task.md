---
id: confirmatory-authored/reversible-computation/025
title: "3ビットのグレイ符号化"
qubits: 3
available_gates:
  - CNOT(control, target)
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
          - ["X", 1, 1]
          - ["•", "•", "X"]
          - ["X", 1, 1]
          - [1, 1, "X"]
          - ["•", "X", "•"]
          - [1, 1, "X"]
          - [1, "X", 1]
          - ["•", "•", "X"]
          - [1, "X", 1]
          - [1, 1, "X"]
          - ["•", "X", "•"]
          - [1, 1, "X"]
          - ["•", "•", "X"]
          - [1, 1, "X"]
          - ["•", "X", "•"]
          - [1, 1, "X"]
---

# 3ビットのグレイ符号化

二進表記のビットを上位から `a, b, c` とする。同じ三線上で `|abc> → |a, a⊕b, b⊕c>` と写し、隣接する差分で表すグレイ符号に変換せよ。右辺の文字はすべて変換前の値で、`⊕` は排他的論理和を表す。

ket の左から `q0, q1, q2`。三線の入力は任意で、補助ビットは使わない。各基底入力の係数は `+1` とし、全体位相も一致させる。使用できるゲートは CNOT。
