---
id: harder-pilot2/states/coherent-interference/02
title: 欠落周波数を持つ逆フーリエ波束
qubits: 4
available_gates:
  - CZ(control, target)
  - ControlledPhase(angle, control, target)
  - H(target)
  - Phase(angle, target)
  - Ry(angle, target)
  - SWAP(target1, target2)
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
              amplitude: {real: 0.004476546109404633, imaginary: 0.2661076734486695}
            - basis: "|0001>"
              amplitude: {real: 0.359139921134291, imaginary: -0.11074389566736012}
            - basis: "|0010>"
              amplitude: {real: 0.30797374997112986, imaginary: -0.05484075480924171}
            - basis: "|0011>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0100>"
              amplitude: {real: 0.25387752203535113, imaginary: 0.19928088335777827}
            - basis: "|0101>"
              amplitude: {real: -0.0016361489450217922, imaginary: -0.3376912572593573}
            - basis: "|0110>"
              amplitude: {real: 0.005976948391607072, imaginary: -0.12378943415663941}
            - basis: "|0111>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1000>"
              amplitude: {real: 0.09576363902693232, imaginary: 0.10799379044025013}
            - basis: "|1001>"
              amplitude: {real: 0.004341521320746418, imaginary: -0.24818341147947515}
            - basis: "|1010>"
              amplitude: {real: -0.09198616909062857, imaginary: -0.1366865232446226}
            - basis: "|1011>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1100>"
              amplitude: {real: -0.22046412698990492, imaginary: -0.07458039539480532}
            - basis: "|1101>"
              amplitude: {real: 0.2706102385236603, imaginary: 0.33147019273608214}
            - basis: "|1110>"
              amplitude: {real: 0.27683742257978566, imaginary: 0.18166313202872167}
            - basis: "|1111>"
              amplitude: {real: 0, imaginary: 0}
---

# 欠落周波数を持つ逆フーリエ波束

4量子ビットを \(|0000\rangle\) から始める。番号は0始まりで、ket の左から \(q_0,q_1,q_2,q_3\) とする。入出力の整数ラベルは左から重み \(8,4,2,1\) の二進表記で表す。4線すべてを出力に使い、補助線はない。

整数 \(j=8a+4b+2c+d\) のビットを \(a,b,c,d\) とし、\(i^2=-1\)、\(\omega=e^{i\pi/4}\) とする。長さ2の配列 \(u,v,w,z\) を添字0、1の順に次で定める。

\[
u=(\sqrt3,i)/2,\qquad v=(1,i)/\sqrt2,\qquad
w=(2,1)/\sqrt5,\qquad z=(1,\sqrt2\,\omega)/\sqrt3.
\]

\[
f_j=(-1)^{cd}u_a v_b w_c z_d,\qquad
g_k=\frac14\sum_{j=0}^{15} e^{-2\pi i jk/16} f_j.
\]

出力を \(\sum_{k=0}^{15}g_k|k\rangle\) にせよ。この式で零になる周波数成分も含め、すべての振幅を指定どおりにする。全体位相を一つ許容する。

許可ゲートは H、Ry、Phase、CZ、ControlledPhase、SWAP。\(R_y(\theta)=e^{-i\theta Y/2}\) とし、Phase は \(|1\rangle\) に \(e^{i\theta}\) を掛ける。ControlledPhase は制御と対象がともに1の成分だけに同じ位相を掛ける。測定やリセットを使わず、中立回路 JSON で提出する。
