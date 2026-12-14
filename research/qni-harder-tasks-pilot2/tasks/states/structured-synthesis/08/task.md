---
id: harder-pilot2/states/structured-synthesis/08
title: 軌道部分空間に収まる反対称二粒子状態
qubits: 4
available_gates:
  - X(target)
  - CNOT(control, target)
  - CRy(angle, control, target)
  - Phase(angle, target)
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
          up_to_global_phase: false
          expected:
            - basis: "|0000>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0001>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0010>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0011>"
              amplitude: {real: 0, imaginary: 0.20364675298172566}
            - basis: "|0100>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0101>"
              amplitude: {real: 0, imaginary: 0.20364675298172566}
            - basis: "|0110>"
              amplitude: {real: 0, imaginary: 0.3839999999999999}
            - basis: "|0111>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1000>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1001>"
              amplitude: {real: 0.384, imaginary: 0}
            - basis: "|1010>"
              amplitude: {real: 0.3620386719675123, imaginary: 0.42426406871192845}
            - basis: "|1011>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1100>"
              amplitude: {real: -0.3620386719675123, imaginary: 0.42426406871192845}
            - basis: "|1101>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1110>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1111>"
              amplitude: {real: 0, imaginary: 0}
---

# 軌道部分空間に収まる反対称二粒子状態

4線を $|0000\rangle$ から始める。量子ビット番号は0始まりで、左から $q_0,q_1,q_2,q_3$、整数で読んだ重みは順に $8,4,2,1$。各線は同じ番号のモードの占有を表す。補助線は使わない。

出力は、ちょうど二つのモードが占有された部分空間に属する。$a_{jk}$ を $j<k$ のモードだけが1の ket の振幅とする。複素行列 $M$ を、$j<k$ なら $M_{jk}=a_{jk}$、$M_{kj}=-a_{jk}$、$M_{jj}=0$ と定める。

次の二つの列ベクトルで張る複素部分空間に、$M$ の全列が属するようにせよ。

$$
u=\frac15(4,\;3i/\sqrt2,\;3i/\sqrt2,\;0)^\mathsf{T},\qquad
v=\frac1{25}\bigl(-9,\;(12i-16)/\sqrt2,\;(12i+16)/\sqrt2,\;12\bigr)^\mathsf{T}.
$$

$\sum_{j<k}|a_{jk}|^2=1$ とし、$a_{03}$ を正の実数に固定する。この条件で全体位相も指定される。

許可ゲートは $X$、CNOT、$CRy(\theta)$、Phase$(\theta)$。$CRy(\theta)$ は制御が1のときに対象へ $e^{-i\theta Y/2}$ を作用させる。Phase は対象が1の成分に $e^{i\theta}$ を掛ける。提出形式は中立回路 JSON とする。
