---
id: confirmatory-authored/single-qubit-gates/021
title: 二方向に異なる位相を付ける基底交換
qubits: 1
available_gates:
  - X(target)
  - Phase(angle, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: unitary
      up_to_global_phase: false
      reference_circuit:
        qubits: 1
        cols:
          - ["P(-3*pi/7)"]
          - [X]
          - ["GlobalPhase(-2*pi/7)"]
---

# 二方向に異なる位相を付ける基底交換

一量子ビット q0 の計算基底を、次の規則で交換する回路を作る。

- |0> を exp(iπ/7)|1> に写す。
- |1> を exp(−2iπ/7)|0> に写す。

任意の重ね合わせに対して、この二つの式を線形に適用した変換を実現する。ket の唯一の桁は q0。使えるゲートは X と Phase で、Phase(θ) は |1> 成分を exp(iθ) 倍する。補助ビットは使わず、全体位相も一致させる。
