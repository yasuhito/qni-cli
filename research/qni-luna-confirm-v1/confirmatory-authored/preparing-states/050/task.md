---
id: confirmatory-authored/preparing-states/050
title: 交換した経路と元の経路を干渉させる
qubits: 3
available_gates:
  - Ry(angle, target)
  - H(target)
  - CSWAP(control, target1, target2)
  - S(target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|000>"
          amplitude: {real: 0.67082039324993692, imaginary: 0}
        - basis: "|001>"
          amplitude: {real: 0.22360679774997896, imaginary: 0}
        - basis: "|010>"
          amplitude: {real: 0.44721359549995793, imaginary: 0}
        - basis: "|100>"
          amplitude: {real: 0, imaginary: -0.22360679774997896}
        - basis: "|101>"
          amplitude: {real: 0, imaginary: 0.22360679774997896}
        - basis: "|110>"
          amplitude: {real: 0, imaginary: -0.44721359549995793}
---

# 交換した経路と元の経路を干渉させる

\(|+\rangle=(|0\rangle+|1\rangle)/\sqrt2\) とする。入力 `|000>` から、`q0` が二つの経路を記録し、`q1,q2` が次の和と差を持つ状態を作る。

\[
\frac{|0\rangle\bigl(|0+\rangle+2|+0\rangle\bigr)
+i|1\rangle\bigl(|0+\rangle-2|+0\rangle\bigr)}{\sqrt{10}}.
\]

\(|0+\rangle\) と \(|+0\rangle\) は二量子ビットの積状態であり、両方から現れる \(|00\rangle\) の振幅は足し合わせる。

ケットのビット順は左から `q0` 〜 `q2`。補助ビットは使わない。全体位相は任意で、各成分の相対位相は指定どおりにする。使用できるゲートは `Ry`、`H`、`CSWAP`、`S`。
