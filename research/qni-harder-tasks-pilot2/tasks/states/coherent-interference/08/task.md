---
id: harder-pilot2/states/coherent-interference/08
title: 四辺のサイクルにおける境界振幅
qubits: 4
available_gates:
  - CNOT(control, target)
  - Phase(angle, target)
  - Rx(angle, target)
  - S(target)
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
              amplitude: {real: 0.5830951894845301, imaginary: 0}
            - basis: "|0001>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0010>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0011>"
              amplitude: {real: 0, imaginary: -0.5144957554275266}
            - basis: "|0100>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0101>"
              amplitude: {real: 0.2425356250363329, imaginary: -0.24253562503633305}
            - basis: "|0110>"
              amplitude: {real: -0.1455213750217998, imaginary: -0.14552137502179976}
            - basis: "|0111>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1000>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1001>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1010>"
              amplitude: {real: 0.27439773622801417, imaginary: 0}
            - basis: "|1011>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1100>"
              amplitude: {real: -0.1455213750217998, imaginary: -0.14552137502179976}
            - basis: "|1101>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1110>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1111>"
              amplitude: {real: -0.2425356250363329, imaginary: 0.24253562503633305}
---

# 四辺のサイクルにおける境界振幅

4量子ビットを \(|0000\rangle\) から始める。番号は0始まりで、ket の左から \(q_0,q_1,q_2,q_3\) とする。出力は頂点 \(0,1,2,3\) のビット列 \(x=(x_0,x_1,x_2,x_3)\) で、整数として読む場合の重みは左から \(8,4,2,1\) とする。補助線はない。

無向辺 \(e_j\) を添字 \(j=0,1,2,3\) の順に \((0,1),(1,2),(2,3),(3,0)\) と並べ、辺の重みを \(t=(2,2,1,4)\) とする。辺部分集合 \(S\subseteq\{0,1,2,3\}\) の境界 \(\partial S\) は、各頂点に接する選択辺の本数を2で割った余りのビット列である。\(i^2=-1\)、\(\omega=e^{i\pi/4}\) とおく。

出力の \(|x\rangle\) に次の振幅を持たせよ。積の空積は1、該当する辺部分集合がない和は0とする。

\[
\frac{i^{x_0+x_2}\omega^{x_1+2x_3}}{\sqrt{\prod_{j=0}^{3}(1+t_j^2)}}
\sum_{\substack{S\subseteq\{0,1,2,3\}\\\partial S=x}}
(-i)^{|S|}\prod_{j\in S}t_j .
\]

全体位相を一つ許容し、相対位相と零振幅を保つ。

許可ゲートは S、Phase、Rx、CNOT。\(S=\operatorname{diag}(1,i)\)、\(R_x(\theta)=e^{-i\theta X/2}\) とする。Phase は \(|1\rangle\) に \(e^{i\theta}\) を掛け、CNOT は制御ビットが1のときに対象を反転する。測定やリセットを使わず、中立回路 JSON で提出する。
