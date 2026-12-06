---
id: confirmatory-authored/preparing-states/003
title: 三ビットの符号と条件付きの傾き
qubits: 5
available_gates:
  - H(target)
  - Toffoli(control1, control2, target)
  - CZ(control, target)
  - CRy(angle, control, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|00000>"
          amplitude: {real: 0.35355339059327373, imaginary: 0}
        - basis: "|00100>"
          amplitude: {real: 0.35355339059327373, imaginary: 0}
        - basis: "|01000>"
          amplitude: {real: 0.35355339059327373, imaginary: 0}
        - basis: "|01100>"
          amplitude: {real: 0.35355339059327373, imaginary: 0}
        - basis: "|10000>"
          amplitude: {real: 0.35355339059327373, imaginary: 0}
        - basis: "|10100>"
          amplitude: {real: 0.35355339059327373, imaginary: 0}
        - basis: "|11000>"
          amplitude: {real: 0.31622776601683794, imaginary: 0}
        - basis: "|11010>"
          amplitude: {real: 0.15811388300841897, imaginary: 0}
        - basis: "|11100>"
          amplitude: {real: -0.31622776601683794, imaginary: 0}
        - basis: "|11110>"
          amplitude: {real: -0.15811388300841897, imaginary: 0}
---

# 三ビットの符号と条件付きの傾き

q0、q1、q2 の基底ビットをそれぞれ x、y、z とする。xy と xyz はビットの積。q3 に置く状態を次のように定める。

- xy=0 のとき、`|v_xy> = |0>`。
- xy=1 のとき、`|v_xy> = (2|0> + |1>)/√5`。

目標状態は、すべての x,y,z ∈ {0,1} について
`(-1)^(xyz) |xyz> ⊗ |v_xy> ⊗ |0> / √8`
を足したものとする。

入力は `|00000>`。計算基底 ket の量子ビット順は左から q0、q1、q2、q3、q4。q4 は |0> で開始する補助量子ビットとし、最後にデータから分離した |0> に戻す。
使用できるゲートは `H`、`Toffoli`、`CZ`、`CRy`。一つの共通の全体位相は任意とし、各項の相対位相を保つ。
