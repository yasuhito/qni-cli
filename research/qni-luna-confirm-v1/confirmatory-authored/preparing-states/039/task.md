---
id: confirmatory-authored/preparing-states/039
title: 奇パリティ成分に載せる複素振幅
qubits: 5
available_gates:
  - Ry(angle, target)
  - H(target)
  - CNOT(control, target)
  - CRy(angle, control, target)
  - S(target)
  - T(target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|00000>"
          amplitude: {real: 0.27386127875258304, imaginary: 0}
        - basis: "|00100>"
          amplitude: {real: 0.17320508075688773, imaginary: 0.1732050807568877}
        - basis: "|00110>"
          amplitude: {real: -0.34641016151377541, imaginary: 0.34641016151377546}
        - basis: "|01000>"
          amplitude: {real: 0.086602540378443865, imaginary: 0.086602540378443851}
        - basis: "|01010>"
          amplitude: {real: -0.1732050807568877, imaginary: 0.17320508075688773}
        - basis: "|01100>"
          amplitude: {real: 0.54772255750516607, imaginary: 0}
        - basis: "|10000>"
          amplitude: {real: 0.049999999999999996, imaginary: 0.049999999999999982}
        - basis: "|10010>"
          amplitude: {real: -0.099999999999999964, imaginary: 0.099999999999999992}
        - basis: "|10100>"
          amplitude: {real: 0.31622776601683789, imaginary: 0}
        - basis: "|11000>"
          amplitude: {real: 0.15811388300841894, imaginary: 0}
        - basis: "|11100>"
          amplitude: {real: 0.099999999999999992, imaginary: 0.099999999999999964}
        - basis: "|11110>"
          amplitude: {real: -0.19999999999999993, imaginary: 0.19999999999999998}
---

# 奇パリティ成分に載せる複素振幅

初期状態は `|00000>`。出力を次の式で定める。ここで `a,b,c` はそれぞれ 0 と 1 を取り、`⊕` は排他的論理和を表す。

\[
\sum_{a,b,c} A_a B_b C_c |abc\rangle\,|v_{a\oplus b\oplus c}\rangle\,|0\rangle,
\quad
A=(\sqrt 3,1)/2,\quad B=(1,1)/\sqrt 2,\quad C=(1,2)/\sqrt 5.
\]
\[
|v_0\rangle=|0\rangle,\qquad
|v_1\rangle=\frac{e^{i\pi/4}}{\sqrt 5}(|0\rangle+2i|1\rangle).
\]

`q3` に入るケット `v` をパリティで選び、奇パリティの枝全体にかかる \(e^{i\pi/4}\) も保持する。

ケットのビット順は左から `q0` 〜 `q4`。`q4` は補助ビットで、初期値と返却時の状態はともに `|0>`。全体位相は任意で、各成分の相対位相は指定どおりにする。使用できるゲートは `Ry`、`H`、`CNOT`、`CRy`、`S`、`T`。
