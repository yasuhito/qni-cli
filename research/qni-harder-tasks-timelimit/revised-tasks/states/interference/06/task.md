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

数学上の正解は、上の式で定まる目標状態に、全成分に共通する位相因子 $e^{i\theta}$（$\theta$ は実数）を掛けた状態である。非零成分間の相対位相は式で定まる。

数値採点では、採点用の目標ベクトルを ket のビット列の辞書順に見て、数値計算した絶対値が最大となる最初の成分を基準にする。目標側の基準成分の偏角が提出側の同じ成分の偏角と一致するよう、目標ベクトル全体を一つの位相因子で回転させる。提出側の基準成分が 0 のときは回転角を 0 とする。提出ベクトルと回転後の目標ベクトルの全成分について、実部どうしの絶対差と虚部どうしの絶対差を別々に求め、すべてが $10^{-9}$ 以下なら合格とする。これらの絶対差が閾値に近い近似状態では、提出状態の全体位相によって数値判定が変わることがある。

使用できるゲートは `Ry`、`S`、`CZ`、`Phase`、`H`、`X`、`MCX`、`Z`。制御は制御線がすべて 1 のときに作用する。測定とリセットは使わない。提出形式は `operations` のみを持つ中立回路 JSON とする。
