---
id: "confirmatory-authored/single-qubit-gates/028"
title: "固有位相で指定した反射の三乗根"
qubits: 2
available_gates: ["Ry(angle, target)", "Phase(angle, target)"]
allowed_commands: ["qni add"]
checks:
  tolerance: 1e-9
  items:
    - type: unitary
      up_to_global_phase: false
      reference_circuit:
        qubits: 2
        cols:
          - ["Ry(-pi/4)", 1]
          - ["P(pi/3)", 1]
          - ["Ry(pi/4)", 1]
          - [1, "Ry(0*pi)"]
---

# 固有位相で指定した反射の三乗根

q0 上の行列 W=(X+Z)/√2 を考える。W の +1 固有空間には位相 1 を、−1 固有空間には位相 exp(iπ/3) を与えるゲートを q0 に実装する。この固有位相の指定で W の三乗根を一つに定める。q1 上では恒等作用とする。

任意の入力を対象とし、ket は左から q0, q1。使用できるゲートは Ry と Phase。補助ビットは使わず、全体位相も固定する。 回路の幅を2線にするには、q1 に Ry(0) を置ける。 JSON で角度 0 を指定するときは `"0*pi"` と書く。
