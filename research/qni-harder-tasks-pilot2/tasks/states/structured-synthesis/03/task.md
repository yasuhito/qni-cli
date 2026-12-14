---
id: harder-pilot2/states/structured-synthesis/03
title: 複素方向の成分だけを反転する状態
qubits: 5
available_gates:
  - X(target)
  - H(target)
  - Z(target)
  - Ry(angle, target)
  - Phase(angle, target)
  - CNOT(control, target)
  - MCX(controls, target)
allowed_commands:
  - qni add
grading_cases:
  - id: zero-input
    setup_commands:
      - 'qni state set "1|00000>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00000>"
              amplitude: {real: 0.7513188404399294, imaginary: -0.07155417527999326}
            - basis: "|00001>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|00010>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|00011>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|00100>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|00101>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|00110>"
              amplitude: {real: -0.28621670111997305, imaginary: -0.14310835055998652}
            - basis: "|00111>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|01000>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|01001>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|01010>"
              amplitude: {real: 0.07155417527999326, imaginary: -0.14310835055998652}
            - basis: "|01011>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|01100>"
              amplitude: {real: 0.14310835055998652, imaginary: -0.28621670111997305}
            - basis: "|01101>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|01110>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|01111>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|10000>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|10001>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|10010>"
              amplitude: {real: -0.07155417527999326, imaginary: -0.03577708763999663}
            - basis: "|10011>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|10100>"
              amplitude: {real: -0.14310835055998652, imaginary: 0.3756594202199647}
            - basis: "|10101>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|10110>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|10111>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|11000>"
              amplitude: {real: 0.03577708763999663, imaginary: -0.07155417527999326}
            - basis: "|11001>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|11010>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|11011>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|11100>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|11101>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|11110>"
              amplitude: {real: 0.07155417527999326, imaginary: -0.14310835055998652}
            - basis: "|11111>"
              amplitude: {real: 0, imaginary: 0}
---

# 複素方向の成分だけを反転する状態

5線を $|00000\rangle$ から始める。番号は0始まり、ket の左端は $q_0$ とする。$q_0$ から $q_3$ がデータ線で、データ ket の重みは左から $8,4,2,1$。右端の補助線 $q_4$ は $|0\rangle$ で始め、データから分離した $|0\rangle$ に戻す。

データの4線で考える。最初の3ビットを $x,y,z$ とし、

$$
|w\rangle=\frac1{\sqrt{50}}\sum_{x,y,z\in\{0,1\}}
(2-x)i^y(1+z)\,|x\,y\,z\,(x\oplus y\oplus z)\rangle,\qquad
|v\rangle=\frac{2|0000\rangle+i|1010\rangle}{\sqrt5}
$$

とする。$P=|w\rangle\langle w|$ とするとき、出力データの規格化状態 $|\psi\rangle$ は次を満たさなければならない。

$$
(I-P)|\psi\rangle=(I-P)|v\rangle,\qquad
\langle w|\psi\rangle=-\langle w|v\rangle.
$$

これらの等式は共通の位相も固定する。求める5線の出力は $|\psi\rangle\otimes|0\rangle$ である。

許可ゲートは $X$、$H$、$Z$、$Ry(\theta)$、Phase$(\theta)$、CNOT、MCX。$Ry(\theta)=e^{-i\theta Y/2}$ であり、Phase は対象が1の成分に $e^{i\theta}$ を掛ける。MCX は指定した全制御が1のときに対象を反転する。中立回路 JSON で提出せよ。
