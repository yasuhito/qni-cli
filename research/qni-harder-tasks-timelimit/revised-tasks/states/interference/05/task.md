---
id: timelimit-pilot/states/interference/05
title: 重なりのある二軌道の反対称化
qubits: 5
available_gates:
  - H(target)
  - X(target)
  - CNOT(control, target)
  - Z(target)
  - CRy(angle, control, target)
  - S(target)
  - CZ(control, target)
allowed_commands:
  - qni add
grading_cases:
  - id: zero-input
    setup_commands:
      - "qni state set 1|00000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: true
          expected:
            - basis: "|00100>"
              amplitude: {real: -0.4472135954999579, imaginary: 0}
            - basis: "|00110>"
              amplitude: {real: 0, imaginary: 0.22360679774997896}
            - basis: "|01100>"
              amplitude: {real: 0, imaginary: -0.4472135954999579}
            - basis: "|01110>"
              amplitude: {real: -0.22360679774997896, imaginary: 0}
            - basis: "|10000>"
              amplitude: {real: 0.4472135954999579, imaginary: 0}
            - basis: "|10010>"
              amplitude: {real: 0, imaginary: 0.4472135954999579}
            - basis: "|11000>"
              amplitude: {real: 0, imaginary: -0.22360679774997896}
            - basis: "|11010>"
              amplitude: {real: 0.22360679774997896, imaginary: 0}
---

5 線の初期状態は `|00000>`。線の番号は 0 始まりで、ket の左から `q0, q1, q2, q3, q4`。基底を $ |r\rangle|s\rangle|a\rangle $ と書く。$r=2q_0+q_1$ と $s=2q_2+q_3$ はそれぞれ $0,1,2,3$ を取る。$a=q_4$ は重み 1 の補助線で、終端で $|0\rangle$ に戻す。

同じ 4 個の位置に対する二つの複素列を
$$
u=(1,i,2,-i),\qquad v=(1,i,0,0)
$$
とする。位置 $r,s$ をこの順に観測する振幅について、二つの割り当ての寄与 $u_r v_s$ と $v_r u_s$ を交換に対して反対称に合成する。各 $ |r\rangle|s\rangle|0\rangle $ の振幅が
$$
A(r,s)=\frac{u_r v_s-v_r u_s}{N}
$$
となる状態を準備せよ。$N>0$ は状態を規格化する共通の定数とする。補助線が 1 の成分はすべて 0 とする。

数学上の正解は、上の式で定まる目標状態に、全成分に共通する位相因子 $e^{i\theta}$（$\theta$ は実数）を掛けた状態である。非零成分間の相対位相は式で定まる。

数値採点では、採点用の目標ベクトルを ket のビット列の辞書順に見て、数値計算した絶対値が最大となる最初の成分を基準にする。目標側の基準成分の偏角が提出側の同じ成分の偏角と一致するよう、目標ベクトル全体を一つの位相因子で回転させる。提出側の基準成分が 0 のときは回転角を 0 とする。提出ベクトルと回転後の目標ベクトルの全成分について、実部どうしの絶対差と虚部どうしの絶対差を別々に求め、すべてが $10^{-9}$ 以下なら合格とする。これらの絶対差が閾値に近い近似状態では、提出状態の全体位相によって数値判定が変わることがある。

使用できるゲートは `H`、`X`、`CNOT`、`Z`、`CRy`、`S`、`CZ`。制御は制御線がすべて 1 のときに作用する。測定とリセットは使わない。提出形式は `operations` のみを持つ中立回路 JSON とする。
