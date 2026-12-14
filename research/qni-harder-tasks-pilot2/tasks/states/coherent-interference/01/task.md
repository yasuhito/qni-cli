---
id: harder-pilot2/states/coherent-interference/01
title: 複素枝の和を決定論的に射影
qubits: 5
available_gates:
  - CNOT(control, target)
  - ControlledPhase(angle, control, target)
  - H(target)
  - MCX(controls, target)
  - Toffoli(control1, control2, target)
  - X(target)
  - Z(target)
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
              amplitude: {real: 0, imaginary: 0}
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
              amplitude: {real: 0, imaginary: 0}
            - basis: "|00111>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|01000>"
              amplitude: {real: 0.35355339059327373, imaginary: 0.35355339059327373}
            - basis: "|01001>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|01010>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|01011>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|01100>"
              amplitude: {real: 0.35355339059327373, imaginary: -0.35355339059327373}
            - basis: "|01101>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|01110>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|01111>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|10000>"
              amplitude: {real: 0.17677669529663695, imaginary: 0.30618621784789724}
            - basis: "|10001>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|10010>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|10011>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|10100>"
              amplitude: {real: 0.17677669529663695, imaginary: -0.30618621784789724}
            - basis: "|10101>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|10110>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|10111>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|11000>"
              amplitude: {real: 0.35355339059327373, imaginary: 0.35355339059327373}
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
              amplitude: {real: 0, imaginary: 0}
            - basis: "|11111>"
              amplitude: {real: 0, imaginary: 0}
---

# 複素枝の和を決定論的に射影

5量子ビットを \(|00000\rangle\) から始める。番号は0始まりで、ket の左から \(q_0,q_1,q_2,q_3,q_4\) とする。データは \(x=4a+2b+c\) とし、ビット \((a,b,c)\) を \(q_0,q_1,q_2\) に置く。\(q_3\) は枝ラベル、\(q_4\) は作業用の補助線とする。両線の初期値は \(|0\rangle\) で、両線とも出力で \(|0\rangle\) に返す。

データの振幅を変える相対位相 \(d_x\) を次で定める。\(i\) は虚数単位とする。

\[
d_x=
\begin{cases}
i(-1)^c & (a,b)=(0,1),\\
e^{(2\pi i/3)(-1)^c} & (a,b)=(1,0),\\
i & (a,b,c)=(1,1,0),\\
-1 & \text{それ以外}.
\end{cases}
\]

\[
|u\rangle=\frac1{\sqrt8}\sum_{x=0}^7|x\rangle,\qquad
|v\rangle=\frac1{\sqrt8}\sum_{x=0}^7 d_x|x\rangle.
\]

データと枝ラベルからなる状態 \((|u\rangle|0\rangle+|v\rangle|1\rangle)/\sqrt2\) の、枝ラベルが \(|+\rangle=(|0\rangle+|1\rangle)/\sqrt2\) である成分を考える。この成分のデータ状態を規格化した \((|u\rangle+|v\rangle)/\||u\rangle+|v\rangle\|\) を、出力の \(q_0,q_1,q_2\) に決定論的に準備せよ。5線全体の全体位相を一つ許容し、成分間の相対位相と零振幅を保つ。

許可ゲートは X、Z、H、CNOT、ControlledPhase、Toffoli、MCX。ControlledPhase は制御と対象がともに1の成分に \(e^{i\theta}\) を掛ける。制御付きゲートは全制御ビットが1で作用する。測定、事後選択、リセットを使わず、中立回路 JSON で提出する。
