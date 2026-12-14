---
id: timelimit-pilot/states/interference/02
title: 巡回畳み込みの複素核
qubits: 4
available_gates:
  - H(target)
  - S(target)
  - T(target)
  - Ry(angle, target)
  - CRy(angle, control, target)
  - Phase(angle, target)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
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
            - basis: "|0000>"
              amplitude: {real: 0.4008918628686366, imaginary: 0}
            - basis: "|0010>"
              amplitude: {real: 0.2672612419124244, imaginary: 0}
            - basis: "|0011>"
              amplitude: {real: 0, imaginary: -0.1336306209562122}
            - basis: "|0100>"
              amplitude: {real: 0.0944911182523068, imaginary: -0.0944911182523068}
            - basis: "|0101>"
              amplitude: {real: 0.2834733547569204, imaginary: 0.2834733547569204}
            - basis: "|0111>"
              amplitude: {real: 0.1889822365046136, imaginary: 0.1889822365046136}
            - basis: "|1000>"
              amplitude: {real: 0, imaginary: 0.2672612419124244}
            - basis: "|1001>"
              amplitude: {real: 0.1336306209562122, imaginary: 0}
            - basis: "|1010>"
              amplitude: {real: 0, imaginary: 0.4008918628686366}
            - basis: "|1101>"
              amplitude: {real: -0.1889822365046136, imaginary: 0.1889822365046136}
            - basis: "|1110>"
              amplitude: {real: 0.0944911182523068, imaginary: 0.0944911182523068}
            - basis: "|1111>"
              amplitude: {real: -0.2834733547569204, imaginary: 0.2834733547569204}
---

$\mathbb Z/4\mathbb Z$ 上の行 $r$ と列 $c$ を、4 線の基底 $ |r\rangle|c\rangle $ で表す。初期状態は `|0000>`。番号は 0 始まりで、ket の左から `q0, q1, q2, q3`。$r=2q_0+q_1$、$c=2q_2+q_3$ とし、代表値はいずれも $0,1,2,3$ とする。補助線はない。

二つの列を $u=(1,i,0,0)$、$v=(1,-i,1,-2i)$ とする。その巡回畳み込みを
$$
w_d=\sum_{j=0}^{3}u_j v_{(d-j)\bmod 4},\qquad d\in\{0,1,2,3\}
$$
と定める。合同類の添字は $0,1,2,3$ に戻して使う。各行でこの核をずらし、行に応じた複素位相を掛けた状態を準備せよ。全基底の振幅は
$$
A(r,c)=\frac{e^{i\pi r/4}\,w_{(c-r)\bmod4}}{2\sqrt{\sum_{d=0}^{3}|w_d|^2}}
$$
である。

数学上の正解は、上の式で定まる目標状態に、全成分に共通する位相因子 $e^{i\theta}$（$\theta$ は実数）を掛けた状態である。非零成分間の相対位相は式で定まる。

数値採点では、採点用の目標ベクトルを ket のビット列の辞書順に見て、数値計算した絶対値が最大となる最初の成分を基準にする。目標側の基準成分の偏角が提出側の同じ成分の偏角と一致するよう、目標ベクトル全体を一つの位相因子で回転させる。提出側の基準成分が 0 のときは回転角を 0 とする。提出ベクトルと回転後の目標ベクトルの全成分について、実部どうしの絶対差と虚部どうしの絶対差を別々に求め、すべてが $10^{-9}$ 以下なら合格とする。これらの絶対差が閾値に近い近似状態では、提出状態の全体位相によって数値判定が変わることがある。

使用できるゲートは `H`、`S`、`T`、`Ry`、`CRy`、`Phase`、`CNOT`、`Toffoli`。制御は制御線がすべて 1 のときに作用する。測定とリセットは使わない。提出形式は `operations` のみを持つ中立回路 JSON とする。
