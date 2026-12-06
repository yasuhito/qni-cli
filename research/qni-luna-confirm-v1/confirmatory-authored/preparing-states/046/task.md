---
id: confirmatory-authored/preparing-states/046
title: X 基底の三重反復符号に状態を載せる
qubits: 3
available_gates:
  - Ry(angle, target)
  - Phase(angle, target)
  - CNOT(control, target)
  - H(target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|000>"
          amplitude: {real: 0.348461712529338, imaginary: 0.25000000000000006}
        - basis: "|001>"
          amplitude: {real: 0.059786577934525041, imaginary: -0.25000000000000006}
        - basis: "|010>"
          amplitude: {real: 0.059786577934525041, imaginary: -0.25000000000000006}
        - basis: "|011>"
          amplitude: {real: 0.348461712529338, imaginary: 0.25000000000000006}
        - basis: "|100>"
          amplitude: {real: 0.059786577934525041, imaginary: -0.25000000000000006}
        - basis: "|101>"
          amplitude: {real: 0.348461712529338, imaginary: 0.25000000000000006}
        - basis: "|110>"
          amplitude: {real: 0.348461712529338, imaginary: 0.25000000000000006}
        - basis: "|111>"
          amplitude: {real: 0.059786577934525041, imaginary: -0.25000000000000006}
---

# X 基底の三重反復符号に状態を載せる

`|000>` を出発点とし、論理 0 と論理 1 をそれぞれ \(|+++\rangle\) と \(|---\rangle\) で表す符号に、次の論理状態を準備する。

\[
\frac{1}{\sqrt3}|+++\rangle
+\sqrt{\frac{2}{3}}e^{i\pi/3}|---\rangle,
\qquad
|\pm\rangle=\frac{|0\rangle\pm|1\rangle}{\sqrt 2}.
\]

ケットのビット順は左から `q0` 〜 `q2`。補助ビットは使わない。全体位相は任意で、各成分の相対位相は指定どおりにする。使用できるゲートは `Ry`、`Phase`、`CNOT`、`H`。
