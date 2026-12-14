---
id: harder-pilot2/states/coherent-interference/03
title: 非直交な二波束の反対称化
qubits: 4
available_gates:
  - CNOT(control, target)
  - CRy(angle, control, target)
  - ControlledPhase(angle, control, target)
  - H(target)
  - Ry(angle, target)
  - S(target)
  - X(target)
  - Z(target)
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
              amplitude: {real: 0.37499999999999994, imaginary: 0.375}
            - basis: "|0010>"
              amplitude: {real: -0.10825317547305481, imaginary: 0.1082531754730548}
            - basis: "|0011>"
              amplitude: {real: 0, imaginary: 0.2651650429449553}
            - basis: "|0100>"
              amplitude: {real: -0.37499999999999994, imaginary: -0.375}
            - basis: "|0101>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0110>"
              amplitude: {real: -0.1875, imaginary: -0.1875}
            - basis: "|0111>"
              amplitude: {real: 0.1530931089239486, imaginary: 0}
            - basis: "|1000>"
              amplitude: {real: 0.10825317547305481, imaginary: -0.1082531754730548}
            - basis: "|1001>"
              amplitude: {real: 0.1875, imaginary: 0.1875}
            - basis: "|1010>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1011>"
              amplitude: {real: 0, imaginary: 0.17677669529663687}
            - basis: "|1100>"
              amplitude: {real: 0, imaginary: -0.2651650429449553}
            - basis: "|1101>"
              amplitude: {real: -0.1530931089239486, imaginary: 0}
            - basis: "|1110>"
              amplitude: {real: 0, imaginary: -0.17677669529663687}
            - basis: "|1111>"
              amplitude: {real: 0, imaginary: 0}
---

# 非直交な二波束の反対称化

4量子ビットを \(|0000\rangle\) から始める。番号は0始まりで、ket の左から \(q_0,q_1,q_2,q_3\) とする。最初の2線を整数 \(x\) のレジスタ、後ろの2線を整数 \(y\) のレジスタとし、どちらも左から重み \(2,1\) とする。全線を出力に使い、補助線はない。

\(x=2a+b\) とおき、\(a,b\in\{0,1\}\) とする。\(i^2=-1\)、\(p_0=\sqrt3/2\)、\(p_1=1/2\)、\(\theta_a=\pi/4+a\pi/6\)、\(D_{ab}=e^{i(\pi b/2+\pi ab/4)}\) とおく。行列 \(M_a\) の行と列は0始まりとする。

\[
M_a=
\begin{pmatrix}
\cos\theta_a & -\sin\theta_a\\
\sin\theta_a & \cos\theta_a
\end{pmatrix}.
\]

\[
u_x=p_aD_{ab}\bigl((M_a)_{b0}+(1+i)(M_a)_{b1}\bigr),\qquad
v_x=p_aD_{ab}\bigl(i(M_a)_{b0}+(1-i)(M_a)_{b1}\bigr).
\]

出力の \(|x\rangle|y\rangle\) の振幅を \(u_xv_y-v_xu_y\) に比例させ、状態全体を規格化せよ。この式が零となる成分の振幅は0とする。比例定数の位相に相当する全体位相を一つ許容する。

許可ゲートは X、Z、H、S、Ry、CNOT、CRy、ControlledPhase。\(S=\operatorname{diag}(1,i)\)、\(R_y(\theta)=e^{-i\theta Y/2}\) とする。制御付きゲートは制御ビットが1のときに作用し、ControlledPhase はその場合に対象の \(|1\rangle\) へ \(e^{i\theta}\) を掛ける。測定やリセットを使わず、中立回路 JSON で提出する。
