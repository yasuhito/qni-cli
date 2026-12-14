---
id: harder-pilot/states/sign-phase/05
title: 桁上がりが開く位相回転
qubits: 4
available_gates:
  - H(target)
  - Toffoli(control1, control2, target)
  - CRz(angle, control, target)
  - ControlledPhase(angle, control, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|0000>"
          amplitude: {real: 0.35355339059327373, imaginary: 0}
        - basis: "|0010>"
          amplitude: {real: 0.35355339059327373, imaginary: 0}
        - basis: "|0100>"
          amplitude: {real: 0.35355339059327373, imaginary: 0}
        - basis: "|0110>"
          amplitude: {real: 0.31854059806588364, imaginary: 0.15340106708830012}
        - basis: "|1000>"
          amplitude: {real: 0.35355339059327373, imaginary: 0}
        - basis: "|1010>"
          amplitude: {real: 0.31854059806588364, imaginary: -0.15340106708830012}
        - basis: "|1100>"
          amplitude: {real: 0.31854059806588364, imaginary: 0.15340106708830012}
        - basis: "|1110>"
          amplitude: {real: 0.31854059806588364, imaginary: 0.15340106708830012}
---

# 桁上がりが開く位相回転

初期状態は `|0000>` とする。量子ビットは0始まりで、ket は左から `q0, q1, q2, q3` の順とする。4ビット全体を整数として読む場合の重みは左から `8, 4, 2, 1`。使用する量子ビットはこの4個とする。

q0、q1、q2 をそれぞれ重み1の1ビットの加数とする。これらの値の通常の整数和を2進数で表したとき、重み2へ出る桁上がりを $c=\lfloor(q_0+q_1+q_2)/2\rfloor$ とする。q3 は作業線として使ってよく、出力ではすべての成分で0にする。

q3 が0の各 ket に $e^{i\pi c(2q_1-1)/7}/\sqrt{8}$ の振幅を持つ状態を準備せよ。回転の規約は $R_z(\theta)|b\rangle=e^{i(2b-1)\theta/2}|b\rangle$。`CRz` は制御ビットが1のとき標的にこの回転を行う。`ControlledPhase` は制御と標的がともに1の成分へ $e^{i\theta}$ を掛ける。

指定した台集合の外の振幅は0とする。全成分に共通する全体位相を一つだけ許容する。振幅の照合許容誤差は `1e-9`。

使用できるゲートは `H`、`Toffoli`、`CRz`、`ControlledPhase`。測定やリセットは使わず、中立回路 JSON で提出する。
