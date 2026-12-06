---
id: confirmatory-authored/preparing-states/006
title: 偶奇ラベルと独立な相対位相
qubits: 3
available_gates:
  - Ry(angle, target)
  - H(target)
  - CZ(control, target)
  - S(target)
  - Z(target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|000>"
          amplitude: {real: 0.6123724356957945, imaginary: 0}
        - basis: "|011>"
          amplitude: {real: 0, imaginary: 0.6123724356957945}
        - basis: "|101>"
          amplitude: {real: -0.35355339059327373, imaginary: 0}
        - basis: "|110>"
          amplitude: {real: 0, imaginary: -0.35355339059327373}
---

# 偶奇ラベルと独立な相対位相

q0 が 0 のときの重みを 3/4、1 のときの重みを 1/4 とし、それぞれの中で q1 の値を等しい重みにする。q2 は q0 と q1 の値が等しければ 0、異なれば 1 とする。複素振幅を含む目標は
`(√3 |000> + i√3 |011> − |101> − i |110>)/(2√2)`。

入力は `|000>`。計算基底 ket の量子ビット順は左から q0、q1、q2。補助量子ビットは使用しない。
使用できるゲートは `Ry`、`H`、`CZ`、`S`、`Z`。一つの共通の全体位相は任意とし、各項の相対位相を保つ。
