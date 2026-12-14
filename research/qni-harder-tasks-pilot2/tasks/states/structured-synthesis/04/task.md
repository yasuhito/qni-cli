---
id: harder-pilot2/states/structured-synthesis/04
title: 三つの複素ベクトルに直交する単一励起
qubits: 4
available_gates:
  - X(target)
  - CRy(angle, control, target)
  - CNOT(control, target)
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
          up_to_global_phase: true
          expected:
            - basis: "|0000>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0001>"
              amplitude: {real: 0.3481553119113957, imaginary: 0.6963106238227914}
            - basis: "|0010>"
              amplitude: {real: 0.5222329678670935, imaginary: -0.17407765595569785}
            - basis: "|0011>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0100>"
              amplitude: {real: 0.17407765595569785, imaginary: 0.17407765595569785}
            - basis: "|0101>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0110>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0111>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1000>"
              amplitude: {real: 0.17407765595569785, imaginary: 0}
            - basis: "|1001>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1010>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1011>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1100>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1101>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1110>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1111>"
              amplitude: {real: 0, imaginary: 0}
---

# 三つの複素ベクトルに直交する単一励起

入力を $|0000\rangle$ とする。量子ビットは0から数え、左から $q_0,q_1,q_2,q_3$ の順に書く。4ビットの整数重みは左から $8,4,2,1$ である。全線が出力に含まれ、補助線はない。

出力はちょうど1本の線が1となる部分空間に属する。$|e_j\rangle$ を $q_j$ だけが1の ket とし、出力を $\sum_{j=0}^3 a_j|e_j\rangle$ と書く。係数ベクトル $a=(a_0,a_1,a_2,a_3)^\mathsf{T}$ は、エルミート内積で次の三つのベクトルすべてに直交しなければならない。

$$
w_1=(1-i,-1,0,0)^\mathsf{T},\qquad
w_2=(2,i,-1,0)^\mathsf{T},\qquad
w_3=(0,1,-i,-1)^\mathsf{T}.
$$

すなわち $w_k^\dagger a=0$ を各 $k$ について満たすこと。$\sum_j|a_j|^2=1$ とし、全体位相を自由とする。

許可ゲートは $X$、$CRy(\theta)$、CNOT、Phase$(\theta)$。$CRy(\theta)$ は制御が1のときに対象へ $e^{-i\theta Y/2}$ を作用させる。Phase は対象が1の成分に $e^{i\theta}$ を掛ける。中立回路 JSON で回路を提出せよ。
