---
id: harder-pilot2/states/coherent-interference/05
title: 複素参照状態に関するハウスホルダー反射
qubits: 4
available_gates:
  - CRy(angle, control, target)
  - CZ(control, target)
  - ControlledPhase(angle, control, target)
  - H(target)
  - MCX(controls, target)
  - Phase(angle, target)
  - Ry(angle, target)
  - X(target)
allowed_commands:
  - qni add
grading_cases:
  - id: zero-input
    setup_commands:
      - "qni state set '|0000>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: true
          expected:
            - basis: "|0000>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0001>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0010>"
              amplitude: {real: -0.14433756729740646, imaginary: 0.14433756729740646}
            - basis: "|0011>"
              amplitude: {real: -0.14433756729740646, imaginary: -0.14433756729740646}
            - basis: "|0100>"
              amplitude: {real: 0.2886751345948129, imaginary: 0}
            - basis: "|0101>"
              amplitude: {real: 0.2886751345948129, imaginary: 0}
            - basis: "|0110>"
              amplitude: {real: -0.43301270189221935, imaginary: -0.14433756729740646}
            - basis: "|0111>"
              amplitude: {real: 0.43301270189221935, imaginary: -0.14433756729740646}
            - basis: "|1000>"
              amplitude: {real: -0.14433756729740646, imaginary: 0.14433756729740646}
            - basis: "|1001>"
              amplitude: {real: 0.14433756729740646, imaginary: -0.14433756729740646}
            - basis: "|1010>"
              amplitude: {real: -0.20412414523193154, imaginary: -0.2041241452319315}
            - basis: "|1011>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1100>"
              amplitude: {real: -0.14433756729740646, imaginary: -0.14433756729740646}
            - basis: "|1101>"
              amplitude: {real: 0.14433756729740646, imaginary: 0.14433756729740646}
            - basis: "|1110>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1111>"
              amplitude: {real: -0.2041241452319315, imaginary: 0.20412414523193154}
---

# 複素参照状態に関するハウスホルダー反射

4量子ビットを \(|0000\rangle\) から始める。番号は0始まりで、ket の左から \(q_0,q_1,q_2,q_3\) とする。最初の2線を \(a=2a_1+a_0\)、後ろの2線を \(b=2b_1+b_0\) とし、各レジスタの左の線に重み2を置く。全線を出力に使い、補助線はない。

\(i^2=-1\)、\(\omega=e^{i\pi/4}\) とおき、位相関数と二つの配列を定める。配列は添字0から3の順とする。

\[
d_{ab}=i^{a_0b_1}(-1)^{a_1b_0}\omega^{a_1b_1},\qquad
z=(1,3,i,-i),\qquad w=(1,1,i,-i).
\]
\[
|u\rangle=\frac14\sum_{a,b=0}^3 d_{ab}|a\rangle|b\rangle,\qquad
|v\rangle=\frac1{\sqrt{48}}\sum_{a,b=0}^3 d_{ab}z_aw_b|a\rangle|b\rangle.
\]

出力を \((I-2|u\rangle\langle u|)|v\rangle\) にせよ。内積は \(\langle u|\) 側を複素共役する。出力全体に共通の位相を一つ許容し、相対位相と零振幅を保つ。

許可ゲートは X、H、Ry、Phase、CZ、CRy、ControlledPhase、MCX。\(R_y(\theta)=e^{-i\theta Y/2}\) とする。Phase は \(|1\rangle\) に \(e^{i\theta}\) を掛け、ControlledPhase は制御と対象がともに1の成分に同じ位相を掛ける。制御付きゲートは全制御ビットが1で作用する。測定やリセットを使わず、中立回路 JSON で提出する。
