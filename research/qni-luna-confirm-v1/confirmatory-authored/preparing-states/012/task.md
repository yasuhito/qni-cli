---
id: confirmatory-authored/preparing-states/012
title: 偶奇で向きが変わる位相回転
qubits: 2
available_gates:
  - H(target)
  - CNOT(control, target)
  - Rz(angle, target)
  - S(target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: false
      expected:
        - basis: "|00>"
          amplitude: {real: 0.43301270189221935, imaginary: -0.24999999999999997}
        - basis: "|01>"
          amplitude: {real: 0.43301270189221935, imaginary: 0.24999999999999997}
        - basis: "|10>"
          amplitude: {real: -0.24999999999999997, imaginary: 0.43301270189221935}
        - basis: "|11>"
          amplitude: {real: 0.24999999999999997, imaginary: 0.43301270189221935}
---

# 偶奇で向きが変わる位相回転

四つの基底状態の振幅の絶対値をすべて 1/2 にそろえる。基底 `|xy>` の複素振幅は
`(i^x / 2) e^(−i (−1)^(x⊕y) π/6)` とする。ここで x⊕y は排他的論理和。

入力は `|00>`。計算基底 ket の量子ビット順は左から q0、q1。補助量子ビットは使用しない。
使用できるゲートは `H`、`CNOT`、`Rz`、`S`。全体位相も式のとおりに合わせる。
