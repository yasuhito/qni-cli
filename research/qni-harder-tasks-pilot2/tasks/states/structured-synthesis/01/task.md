---
id: harder-pilot2/states/structured-synthesis/01
title: 積と差で定まる振幅比
qubits: 4
available_gates:
  - Ry(angle, target)
  - CNOT(control, target)
  - S(target)
  - CZ(control, target)
  - ControlledPhase(angle, control, target)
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
              amplitude: {real: 0.26666666666666666, imaginary: 0}
            - basis: "|0001>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0010>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0011>"
              amplitude: {real: 0, imaginary: 0.13333333333333333}
            - basis: "|0100>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0101>"
              amplitude: {real: 0.5333333333333333, imaginary: 0}
            - basis: "|0110>"
              amplitude: {real: -0.5333333333333333, imaginary: 0}
            - basis: "|0111>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1000>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1001>"
              amplitude: {real: 0, imaginary: 0.13333333333333333}
            - basis: "|1010>"
              amplitude: {real: -0.06666666666666667, imaginary: 0}
            - basis: "|1011>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1100>"
              amplitude: {real: 0, imaginary: -0.4}
            - basis: "|1101>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1110>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1111>"
              amplitude: {real: 0, imaginary: 0.4}
---

# 積と差で定まる振幅比

4量子ビットを $|0000\rangle$ から始める。番号は0始まりで、ket は左から $q_0,q_1,q_2,q_3$ の順とする。独立なビットを $x,y,z$ とし、$q_3$ にはパリティ $x\oplus y\oplus z$ を出力する。整数で読んだ ket の重みは順に $8,4,2,1$ である。補助線は使わない。

$|x\,y\,z\,(x\oplus y\oplus z)\rangle$ の複素振幅を $a_{xyz}$ とし、この形の8成分以外は0とする。$a_{000}\ne0$ とする。次の条件をすべて満たす規格化状態を準備せよ。

$$
p=\frac{a_{010}}{a_{000}},\qquad
q=-\frac{a_{110}}{a_{100}},\qquad
p,q>0,\qquad pq=6,\qquad q-p=1,\qquad
a_{100}=\frac{i}{2}a_{000}.
$$

ここで $p,q$ は実数で、すべての $x,y$ に対する残りの条件は

$$
a_{xy1}=
\begin{cases}
(i/2)a_{xy0} & y=0,\\
-a_{xy0} & y=1
\end{cases}
$$

とする。全体に共通する位相因子は自由であり、式が定める相対位相は保つこと。

使えるゲートは $Ry(\theta)$、CNOT、$S$、CZ、ControlledPhase$(\theta)$。$Ry(\theta)=e^{-i\theta Y/2}$ とし、ControlledPhase は制御と対象がともに1の成分に $e^{i\theta}$ を掛ける。制御は1で有効となる。回路を中立回路 JSON で提出せよ。
