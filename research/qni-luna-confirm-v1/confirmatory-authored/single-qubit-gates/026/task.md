---
id: "confirmatory-authored/single-qubit-gates/026"
title: "パウリ軸を逆方向に巡回させる"
qubits: 2
available_gates: ["H(target)", "S(target)", "Phase(angle, target)"]
allowed_commands: ["qni add"]
checks:
  tolerance: 1e-9
  items:
    - type: unitary
      up_to_global_phase: true
      reference_circuit:
        qubits: 2
        cols:
          - ["H", 1]
          - ["S", 1]
          - [1, "P(-pi/2)"]
          - [1, "H"]
---

# パウリ軸を逆方向に巡回させる

q0 の演算子 X, Y, Z を、共役 U A U† によってそれぞれ Z, X, Y に移す局所ゲート U を求める。q1 には逆変換 U† を施す。パウリ行列の符号も指定のとおりとし、たとえば q0 の Z は +Y に移す。

任意の二量子ビット入力にこの積変換を実装する。ket の順序は左から q0, q1。使えるゲートは H、S、Phase。補助ビットは使わない。二量子ビット全体に共通の位相一つを許す。
