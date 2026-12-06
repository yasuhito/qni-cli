---
id: confirmatory-authored/preparing-states/048
title: 入れ子に配置した独立な二組
qubits: 4
available_gates:
  - Ry(angle, target)
  - CNOT(control, target)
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
        - basis: "|0000>"
          amplitude: {real: 0.38729833462074165, imaginary: 0}
        - basis: "|0110>"
          amplitude: {real: -0.22360679774997896, imaginary: 0}
        - basis: "|1001>"
          amplitude: {real: 0, imaginary: 0.77459666924148329}
        - basis: "|1111>"
          amplitude: {real: 0, imaginary: -0.44721359549995793}
---

# 入れ子に配置した独立な二組

初期状態 `|0000>` から、外側の組と内側の組が次のテンソル積で記述される状態を準備する。

\[
\left(\frac{|00\rangle+2i|11\rangle}{\sqrt 5}\right)_{q0,q3}
\otimes
\left(\frac{\sqrt3|00\rangle-|11\rangle}{2}\right)_{q1,q2}.
\]

たとえば外側の組だけが 11 の成分は、全体の順序で `|1001>` になる。

ケットのビット順は左から `q0` 〜 `q3`。補助ビットは使わない。全体位相は任意で、各成分の相対位相は指定どおりにする。使用できるゲートは `Ry`、`CNOT`、`S`、`Z`。
