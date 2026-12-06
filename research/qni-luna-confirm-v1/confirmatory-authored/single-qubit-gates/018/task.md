---
id: "confirmatory-authored/single-qubit-gates/018"
title: "赤道面での傾いた回転"
qubits: 2
available_gates: ["Rx(angle, target)", "Rz(angle, target)"]
allowed_commands: ["qni add"]
checks:
  tolerance: 1e-9
  items:
    - type: unitary
      up_to_global_phase: false
      reference_circuit:
        qubits: 2
        cols:
          - ["Rz(-atan(4/3))", 1]
          - ["Rx(2*pi/3)", 1]
          - ["Rz(atan(4/3))", 1]
          - [1, "Rz(0*pi)"]
---

# 赤道面での傾いた回転

任意の二量子ビット入力に対し、q0 に生成子 (3X+4Y)/5 の回転 exp[−i(π/3)(3X+4Y)/5] を施す。X と Y は標準のパウリ行列で、Y|0> = i|1> とする。q1 には恒等作用を課し、q0 ともつれた入力も対象に含める。

ket は左から q0, q1。許可ゲートは Rx と Rz。補助ビットは使わず、全体位相も一致させる。 回路の幅を2線にするには、q1 に Rz(0) を置ける。 JSON で角度 0 を指定するときは `"0*pi"` と書く。
