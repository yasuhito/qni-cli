---
id: confirmatory-authored/preparing-states/040
title: 標識で変わる二つの振幅比
qubits: 2
available_gates:
  - Ry(angle, target)
  - CRy(angle, control, target)
  - ControlledPhase(angle, control, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|00>"
          amplitude: {real: 0.44721359549995793, imaginary: 0}
        - basis: "|01>"
          amplitude: {real: 0.44721359549995793, imaginary: 0}
        - basis: "|10>"
          amplitude: {real: 0.3872983346207417, imaginary: 0}
        - basis: "|11>"
          amplitude: {real: 0, imaginary: 0.67082039324993692}
---

# 標識で変わる二つの振幅比

`|00>` から、`q0` を標識とする次の状態を準備する。各括弧は `q1` の正規化された状態で、標識 0 と 1 の枝の重みはそれぞれ \(2/5\) と \(3/5\) である。

\[
\sqrt{2/5}|0\rangle\frac{|0\rangle+|1\rangle}{\sqrt 2}
+\sqrt{3/5}|1\rangle\left(\frac{|0\rangle}{2}+\frac{i\sqrt3}{2}|1\rangle\right).
\]

ケットのビット順は左から `q0` 〜 `q1`。補助ビットは使わない。全体位相は任意で、各成分の相対位相は指定どおりにする。使用できるゲートは `Ry`、`CRy`、`ControlledPhase`。
