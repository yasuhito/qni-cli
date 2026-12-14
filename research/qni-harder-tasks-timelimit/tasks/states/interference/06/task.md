---
id: timelimit-pilot/states/interference/06
title: 複素射影による振幅の反射
qubits: 4
available_gates:
  - Ry(angle, target)
  - S(target)
  - CZ(control, target)
  - Phase(angle, target)
  - H(target)
  - X(target)
  - MCX(controls, target)
  - Z(target)
allowed_commands:
  - qni add
grading_cases:
  - id: zero-input
    setup_commands:
      - "qni state set 1|0000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: true
          expected:
            - basis: "|0010>"
              amplitude: {real: 0, imaginary: 0.632455532033676}
            - basis: "|0100>"
              amplitude: {real: -0.31622776601683783, imaginary: 0}
            - basis: "|0110>"
              amplitude: {real: 0, imaginary: -0.31622776601683783}
            - basis: "|1000>"
              amplitude: {real: -0.31622776601683783, imaginary: 0}
            - basis: "|1010>"
              amplitude: {real: 0, imaginary: -0.31622776601683783}
            - basis: "|1100>"
              amplitude: {real: 0.31622776601683783, imaginary: 0}
            - basis: "|1110>"
              amplitude: {real: 0, imaginary: 0.31622776601683783}
---

4 線を `|0000>` から始める。番号は 0 始まりで、ket の左から `q0, q1, q2, q3`。$q_0,q_1,q_2$ の値を $x_0,x_1,x_2\in\{0,1\}$ とし、データ添字は $x=4x_0+2x_1+x_2\in\{0,\ldots,7\}$。$q_3$ は重み 1 の補助線で、終端で $|0\rangle$ に戻す。

8 成分の二つの複素ベクトル $u,\psi$ を
$$
u_x=\frac{i^{x_2}(-1)^{x_0 x_1}}{\sqrt8},\qquad
\psi_x=\frac{\delta_{x,0}+3i\,\delta_{x,1}}{\sqrt{10}}
$$
と定める。$\delta_{x,j}$ は $x=j$ のとき 1、それ以外で 0。$\psi$ のうち $u$ への正射影に当たる成分だけの符号を反転した状態を、指定の初期状態から準備せよ。$ |x\rangle|0\rangle $ の振幅は
$$
A(x)=\psi_x-2u_x\sum_{j=0}^7\overline{u_j}\psi_j
$$
とし、補助線が 1 の成分はすべて 0 とする。

全体位相を一つだけ許容する。振幅の比較では、採点値の絶対値が最大になる最初の成分を基準に、提出状態の共通位相を揃える。成分順は ket のビット列の辞書順とする。許容誤差は振幅の実部・虚部それぞれの絶対差で $10^{-9}$ とする。

使用できるゲートは `Ry`、`S`、`CZ`、`Phase`、`H`、`X`、`MCX`、`Z`。制御は制御線がすべて 1 のときに作用する。測定とリセットは使わない。提出形式は `operations` のみを持つ中立回路 JSON とする。
