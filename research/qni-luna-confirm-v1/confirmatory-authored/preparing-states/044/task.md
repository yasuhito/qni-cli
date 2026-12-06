---
id: confirmatory-authored/preparing-states/044
title: 一つの励起を三か所に分ける
qubits: 3
available_gates:
  - X(target)
  - CRy(angle, control, target)
  - CNOT(control, target)
  - Phase(angle, target)
  - T(target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|001>"
          amplitude: {real: 0.56694670951384096, imaginary: 0.56694670951384085}
        - basis: "|010>"
          amplitude: {real: 0, imaginary: -0.2672612419124244}
        - basis: "|100>"
          amplitude: {real: 0.53452248382484879, imaginary: 0}
---

# 一つの励起を三か所に分ける

入力 `|000>` から、ちょうど一つのビットが 1 である次の状態を準備する。

\[
\frac{2|100\rangle-i|010\rangle+3e^{i\pi/4}|001\rangle}{\sqrt{14}}.
\]

励起が中央にある成分と右端にある成分には、それぞれ異なる位相を与える。

ケットのビット順は左から `q0` 〜 `q2`。補助ビットは使わない。全体位相は任意で、各成分の相対位相は指定どおりにする。使用できるゲートは `X`、`CRy`、`CNOT`、`Phase`、`T`。
