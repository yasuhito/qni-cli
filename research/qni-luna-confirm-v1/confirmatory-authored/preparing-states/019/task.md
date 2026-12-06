---
id: confirmatory-authored/preparing-states/019
title: 一つの基底の増幅と半空間の位相
qubits: 5
available_gates:
  - H(target)
  - X(target)
  - MCX(controls, target)
  - S(target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|00000>"
          amplitude: {real: 0.1875, imaginary: 0}
        - basis: "|00010>"
          amplitude: {real: 0.1875, imaginary: 0}
        - basis: "|00100>"
          amplitude: {real: 0.1875, imaginary: 0}
        - basis: "|00110>"
          amplitude: {real: 0.1875, imaginary: 0}
        - basis: "|01000>"
          amplitude: {real: 0.1875, imaginary: 0}
        - basis: "|01010>"
          amplitude: {real: 0.1875, imaginary: 0}
        - basis: "|01100>"
          amplitude: {real: 0.1875, imaginary: 0}
        - basis: "|01110>"
          amplitude: {real: 0.1875, imaginary: 0}
        - basis: "|10000>"
          amplitude: {real: 0, imaginary: 0.1875}
        - basis: "|10010>"
          amplitude: {real: 0, imaginary: 0.6875}
        - basis: "|10100>"
          amplitude: {real: 0, imaginary: 0.1875}
        - basis: "|10110>"
          amplitude: {real: 0, imaginary: 0.1875}
        - basis: "|11000>"
          amplitude: {real: 0, imaginary: 0.1875}
        - basis: "|11010>"
          amplitude: {real: 0, imaginary: 0.1875}
        - basis: "|11100>"
          amplitude: {real: 0, imaginary: 0.1875}
        - basis: "|11110>"
          amplitude: {real: 0, imaginary: 0.1875}
---

# 一つの基底の増幅と半空間の位相

データ q0〜q3 の16個の基底について、`|1001>` の振幅の絶対値を 11/16、
ほかの15個の絶対値を 3/16 とする。
振幅は q0=0 のとき正の実数、q0=1 のとき正の虚数とする。目標はそのデータ状態と補助の `|0>` のテンソル積。

入力は `|00000>`。計算基底 ket の量子ビット順は左から q0、q1、q2、q3、q4。q4 は |0> から始め、出力ではデータと分離した |0> に戻す。
使用できるゲートは `H`、`X`、`MCX`、`S`。一つの共通の全体位相は任意とし、各項の相対位相を保つ。
