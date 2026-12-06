---
id: confirmatory-authored/preparing-states/004
title: 三つの位置に配る一励起の振幅
qubits: 3
available_gates:
  - X(target)
  - CRy(angle, control, target)
  - CNOT(control, target)
  - Z(target)
  - S(target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|001>"
          amplitude: {real: 0, imaginary: 0.7071067811865475}
        - basis: "|010>"
          amplitude: {real: -0.5, imaginary: 0}
        - basis: "|100>"
          amplitude: {real: 0.5, imaginary: 0}
---

# 三つの位置に配る一励起の振幅

一つだけ 1 が立つ三つの基底状態に振幅を配る。q0、q1、q2 に励起があるときの振幅をそれぞれ 1/2、−1/2、i/√2 とし、ほかの基底振幅を 0 とする。すなわち目標は `(|100> − |010> + i√2 |001>)/2`。

入力は `|000>`。計算基底 ket の量子ビット順は左から q0、q1、q2。補助量子ビットは使用しない。
使用できるゲートは `X`、`CRy`、`CNOT`、`Z`、`S`。一つの共通の全体位相は任意とし、各項の相対位相を保つ。
