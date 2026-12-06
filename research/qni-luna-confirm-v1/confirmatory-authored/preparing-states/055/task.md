---
id: confirmatory-authored/preparing-states/055
title: 条件付き振幅を二つの反射で調整する
qubits: 5
available_gates:
  - H(target)
  - Toffoli(control1, control2, target)
  - Z(target)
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
          amplitude: {real: -0.125, imaginary: 0}
        - basis: "|00010>"
          amplitude: {real: -0.125, imaginary: 0}
        - basis: "|00100>"
          amplitude: {real: -0.125, imaginary: 0}
        - basis: "|00110>"
          amplitude: {real: 0.375, imaginary: 0}
        - basis: "|01000>"
          amplitude: {real: -0.125, imaginary: 0}
        - basis: "|01010>"
          amplitude: {real: -0.125, imaginary: 0}
        - basis: "|01100>"
          amplitude: {real: -0.125, imaginary: 0}
        - basis: "|01110>"
          amplitude: {real: 0.375, imaginary: 0}
        - basis: "|10000>"
          amplitude: {real: 0, imaginary: -0.125}
        - basis: "|10010>"
          amplitude: {real: 0, imaginary: -0.125}
        - basis: "|10100>"
          amplitude: {real: 0, imaginary: -0.125}
        - basis: "|10110>"
          amplitude: {real: 0, imaginary: 0.375}
        - basis: "|11000>"
          amplitude: {real: 0, imaginary: 0.375}
        - basis: "|11010>"
          amplitude: {real: 0, imaginary: 0.375}
        - basis: "|11100>"
          amplitude: {real: 0, imaginary: 0.375}
        - basis: "|11110>"
          amplitude: {real: 0, imaginary: -0.125}
---

# 条件付き振幅を二つの反射で調整する

初期状態は `|00000>`。データの 4 ビットを \(a,b,c,d\) とし、\(f=(ab)\oplus(cd)\) を定める。積 \(ab,cd\) は二つのビットが両方 1 のときだけ 1 になり、\(\oplus\) は排他的論理和を表す。データの基底ケット \(|abcd\rangle\) の振幅を次で指定する。

\[
\langle abcd|\psi\rangle=
\begin{cases}
3i^a/8 & f=1,\\
-i^a/8 & f=0.
\end{cases}
\]

4 ビットとも 1 の成分には \(f=0\) の式を使う。出力はこのデータ状態と補助ビットの積状態にする。

ケットのビット順は左から `q0` 〜 `q4`。`q4` は補助ビットで、初期状態も返却状態も `|0>`。全体位相は任意で、各成分の相対位相は指定どおりにする。使用できるゲートは `H`、`Toffoli`、`Z`、`X`、`MCX`、`S`。
