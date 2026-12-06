---
id: confirmatory-authored/preparing-states/002
title: 一方の経路だけにある二つの振幅
qubits: 2
available_gates:
  - Ry(angle, target)
  - CRy(angle, control, target)
  - S(target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|00>"
          amplitude: {real: 0.8164965809277261, imaginary: 0}
        - basis: "|10>"
          amplitude: {real: 0.4082482904638631, imaginary: 0}
        - basis: "|11>"
          amplitude: {real: 0, imaginary: 0.4082482904638631}
---

# 一方の経路だけにある二つの振幅

q0 が 0 の成分には重み 2/3 を割り当て、q1 は 0 とする。q0 が 1 の成分では q1 の二つの値に同じ重みを割り当てる。目標は
`(2|00> + |10> + i|11>)/√6`。

入力は `|00>`。計算基底 ket の量子ビット順は左から q0、q1。補助量子ビットは使用しない。
使用できるゲートは `Ry`、`CRy`、`S`。一つの共通の全体位相は任意とし、各項の相対位相を保つ。
