---
id: harder-pilot2/states/structured-synthesis/05
title: 縮約密度行列とレジスタ間のコヒーレンス
qubits: 4
available_gates:
  - H(target)
  - S(target)
  - Ry(angle, target)
  - CRy(angle, control, target)
  - Phase(angle, target)
  - ControlledPhase(angle, control, target)
  - CNOT(control, target)
allowed_commands:
  - qni add
grading_cases:
  - id: zero-input
    setup_commands:
      - 'qni state set "1|0000>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: true
          expected:
            - basis: "|0000>"
              amplitude: {real: 0.23533936216582085, imaginary: 0}
            - basis: "|0001>"
              amplitude: {real: 0, imaginary: 0.23533936216582085}
            - basis: "|0010>"
              amplitude: {real: 0.4706787243316417, imaginary: 0}
            - basis: "|0011>"
              amplitude: {real: 0, imaginary: 0.4706787243316417}
            - basis: "|0100>"
              amplitude: {real: 0.11766968108291041, imaginary: 0.15689290811054724}
            - basis: "|0101>"
              amplitude: {real: 0.15689290811054724, imaginary: -0.11766968108291041}
            - basis: "|0110>"
              amplitude: {real: -0.11766968108291041, imaginary: -0.15689290811054724}
            - basis: "|0111>"
              amplitude: {real: -0.15689290811054724, imaginary: 0.11766968108291041}
            - basis: "|1000>"
              amplitude: {real: -0.15689290811054724, imaginary: 0.11766968108291041}
            - basis: "|1001>"
              amplitude: {real: 0.11766968108291041, imaginary: 0.15689290811054724}
            - basis: "|1010>"
              amplitude: {real: 0.15689290811054724, imaginary: -0.11766968108291041}
            - basis: "|1011>"
              amplitude: {real: -0.11766968108291041, imaginary: -0.15689290811054724}
            - basis: "|1100>"
              amplitude: {real: 0.11766968108291043, imaginary: 0}
            - basis: "|1101>"
              amplitude: {real: 0, imaginary: 0.11766968108291043}
            - basis: "|1110>"
              amplitude: {real: 0.23533936216582085, imaginary: 0}
            - basis: "|1111>"
              amplitude: {real: 0, imaginary: 0.23533936216582085}
---

# 縮約密度行列とレジスタ間のコヒーレンス

4量子ビットの入力は $|0000\rangle$。0始まりの番号で、左から $q_0,q_1,q_2,q_3$ と書く。レジスタ $A$ は $(q_0,q_1)$、$B$ は $(q_2,q_3)$ で、各レジスタのビット重みは左から2、1である。全線が出力レジスタに属し、補助線はない。

各レジスタで次の単位ベクトルを定義する。

$$
\begin{aligned}
|a_0\rangle&=(2|00\rangle+|11\rangle)/\sqrt5,&
|a_1\rangle&=(|01\rangle+i|10\rangle)/\sqrt2,\\
|b_0\rangle&=(|00\rangle+i|01\rangle+2|10\rangle+2i|11\rangle)/\sqrt{10},&
|b_1\rangle&=(|00\rangle-i|01\rangle-|10\rangle+i|11\rangle)/2.
\end{aligned}
$$

規格化された純粋状態 $|\psi\rangle$ を出力せよ。$|\psi\rangle\langle\psi|$ の縮約密度行列に対し、

$$
\rho_A=\frac9{13}|a_0\rangle\langle a_0|+\frac4{13}|a_1\rangle\langle a_1|,
\qquad
\rho_B=\frac9{13}|b_0\rangle\langle b_0|+\frac4{13}|b_1\rangle\langle b_1|
$$

を要求する。さらに $|a_j b_j\rangle=|a_j\rangle_A\otimes|b_j\rangle_B$ として、次の複素行列要素も固定する。

$$
\langle a_1 b_1|\psi\rangle\langle\psi|a_0 b_0\rangle
=\frac6{13}\frac{3+4i}{5}.
$$

全体位相は自由とする。使えるゲートは $H$、$S$、$Ry(\theta)$、$CRy(\theta)$、Phase$(\theta)$、ControlledPhase$(\theta)$、CNOT。$Ry(\theta)=e^{-i\theta Y/2}$ とする。Phase は対象が1のときに $e^{i\theta}$ を掛け、制御付きゲートは制御が1のときに作用する。回路を中立回路 JSON で提出せよ。
