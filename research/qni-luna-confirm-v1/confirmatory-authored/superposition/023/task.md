---
id: confirmatory-authored/superposition/023
title: 二つの輪の異なる位置を方向の位相で重ねる
qubits: 7
available_gates:
  - Ry(angle, target)
  - H(target)
  - CH(control, target)
  - X(target)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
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
        - basis: "|0010100>"
          amplitude: {real: 0.0, imaginary: 0.4082482904638631}
        - basis: "|0011000>"
          amplitude: {real: 0.4082482904638631, imaginary: 0.0}
        - basis: "|0100010>"
          amplitude: {real: 0.4082482904638631, imaginary: 0.0}
        - basis: "|0101000>"
          amplitude: {real: 0.0, imaginary: 0.4082482904638631}
        - basis: "|1000010>"
          amplitude: {real: -0.0, imaginary: -0.4082482904638631}
        - basis: "|1000100>"
          amplitude: {real: -0.4082482904638631, imaginary: 0.0}
---

# 二つの輪の異なる位置を方向の位相で重ねる

三つの位置 0、1、2 を持つ輪が二つある。各輪でビーズが一つだけ置かれた位置を 1 とする。第1の輪の位置順に `q0,q1,q2`、第2の輪の位置順に `q3,q4,q5` を割り当てる。入力は `|0000000>`。

第1の輪の位置を `a`、第2の輪の位置を `b` とし、`a ≠ b` の全6組を重ね合わせる。各組の振幅の大きさは `1/√6`。向きの因子は `b = (a+1) mod 3` なら 1、`b = (a+2) mod 3` なら `i` とする。これに `a=0` のときだけ負号を掛ける。他の成分の振幅は 0 とする。

基底 ket は左から `q0`、…、`q6` の順。補助線 `q6` は入力時に `|0>` とし、出力時に `|0>` に戻す。出力全体に共通する位相を許容する。
使用できるゲートは `Ry`、`H`、`CH`、`X`、`CNOT`、`Toffoli`、`S`、`Z`。
回路は、配列順で適用する操作を `operations` に並べた JSON で提出する。
