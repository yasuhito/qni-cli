---
id: harder-pilot2/states/coherent-interference/04
title: 一点位相欠陥を往復する量子ウォーク
qubits: 5
available_gates:
  - CNOT(control, target)
  - MCX(controls, target)
  - Phase(angle, target)
  - Rx(angle, target)
  - Toffoli(control1, control2, target)
  - X(target)
allowed_commands:
  - qni add
grading_cases:
  - id: zero-input
    setup_commands:
      - "qni state set '|00000>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: true
          expected:
            - basis: "|00000>"
              amplitude: {real: 0.75, imaginary: 0.25}
            - basis: "|00001>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|00010>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|00011>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|00100>"
              amplitude: {real: -0.1875, imaginary: 0.1875}
            - basis: "|00101>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|00110>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|00111>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|01000>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|01001>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|01010>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|01011>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|01100>"
              amplitude: {real: 0.1875, imaginary: -0.1875}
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
              amplitude: {real: 0, imaginary: 0}
            - basis: "|10011>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|10100>"
              amplitude: {real: -0.3247595264191645, imaginary: -0.3247595264191645}
            - basis: "|10101>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|10110>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|10111>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|11000>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|11001>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|11010>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|11011>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|11100>"
              amplitude: {real: -0.10825317547305482, imaginary: -0.10825317547305482}
            - basis: "|11101>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|11110>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|11111>"
              amplitude: {real: 0, imaginary: 0}
---

# 一点位相欠陥を往復する量子ウォーク

5量子ビットを \(|00000\rangle\) から始める。番号は0始まりで、ket の左から \(q_0,q_1,q_2,q_3,q_4\) とする。\(q_0\) はコイン \(c\)、\(q_1,q_2,q_3\) は巡回位置 \(x\in\{0,\ldots,7\}\) を左から重み \(4,2,1\) で表す。最後の \(q_4\) は \(|0\rangle\) から始まる補助線で、出力で \(|0\rangle\) に返す。

コインの行列 \(C\) は行と列を \(0,1\) の順に並べる。\(i\) は虚数単位とする。1歩の演算子 \(W\) と、位置に依存する対角演算子 \(D\) を次で定める。

\[
C=\frac12\begin{pmatrix}\sqrt3&i\\i&\sqrt3\end{pmatrix},\qquad
W|c\rangle|x\rangle=\sum_{d=0}^1 C_{dc}|d\rangle|x+1-2d\bmod 8\rangle,
\]
\[
D|c\rangle|x\rangle=
\begin{cases}
i|c\rangle|x\rangle & x=0,\\
|c\rangle|x\rangle & x\ne 0.
\end{cases}
\]

出力のコインと位置を \((W^\dagger)^2 D W^2 |0\rangle|0\rangle\) にせよ。演算子の積は右から作用する。相対位相と零振幅を保ち、5線全体の全体位相を一つ許容する。

許可ゲートは X、Rx、Phase、CNOT、Toffoli、MCX。\(R_x(\theta)=e^{-i\theta X/2}\) とし、Phase は \(|1\rangle\) に \(e^{i\theta}\) を掛ける。制御付きゲートは全制御ビットが1で作用する。測定やリセットを使わず、中立回路 JSON で提出する。
