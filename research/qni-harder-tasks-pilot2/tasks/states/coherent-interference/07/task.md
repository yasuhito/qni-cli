---
id: harder-pilot2/states/coherent-interference/07
title: 非可換回転の二つの積順序
qubits: 4
available_gates:
  - CNOT(control, target)
  - CRx(angle, control, target)
  - CRz(angle, control, target)
  - H(target)
  - Phase(angle, target)
  - Rx(angle, target)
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
              amplitude: {real: 0.27386127875258304, imaginary: 0}
            - basis: "|0001>"
              amplitude: {real: 0, imaginary: -0.273861278752583}
            - basis: "|0010>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0011>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0100>"
              amplitude: {real: -0.4743416490252569, imaginary: -0.2738612787525831}
            - basis: "|0101>"
              amplitude: {real: -0.27386127875258304, imaginary: 0}
            - basis: "|0110>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0111>"
              amplitude: {real: 0, imaginary: 0.47434164902525683}
            - basis: "|1000>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1001>"
              amplitude: {real: 0.22360679774997896, imaginary: 0}
            - basis: "|1010>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1011>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1100>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1101>"
              amplitude: {real: 0, imaginary: -0.22360679774997902}
            - basis: "|1110>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1111>"
              amplitude: {real: -0.38729833462074165, imaginary: 0}
---

# 非可換回転の二つの積順序

4量子ビットを \(|0000\rangle\) から始める。番号は0始まりで、ket の左から \(q_0,q_1,q_2,q_3\) とする。\(q_0,q_1,q_2\) をそれぞれ重み1の一ビットラベル \(x,y,t\) とし、最後の \(q_3\) を回転の対象とする。補助線はない。

\(X,Z\) をパウリ行列、\(i\) を虚数単位とする。配列の添字は0、1の順とする。

\[
u=(\sqrt3,i)/2,\qquad v=(1,-2i)/\sqrt5,\qquad
A_x=e^{-i(1+x)\pi X/4},\qquad B_y=e^{-iy\pi Z/3}.
\]

先頭の3線が \(|x\rangle|y\rangle|t\rangle\) の成分であるとき、最後の線に対応する振幅ベクトルを

\[
\frac{u_x v_y}{2}\bigl(A_xB_y+(-1)^t B_yA_x\bigr)|0\rangle
\]

とする状態を準備せよ。行列積は右から作用する。上のベクトルをラベルごとに規格化せず、その係数のまま全成分を合成する。全体位相を一つ許容し、相対位相と零振幅を保つ。

許可ゲートは X、H、Phase、Rx、Ry、CRx、CRz、CNOT。\(R_P(\theta)=e^{-i\theta P/2}\) とし、制御付き回転は制御が1のときにこの回転行列全体を作用させる。Phase は \(|1\rangle\) に \(e^{i\theta}\) を掛ける。測定やリセットを使わず、中立回路 JSON で提出する。
