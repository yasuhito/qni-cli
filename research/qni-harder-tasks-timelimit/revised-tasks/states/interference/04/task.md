---
id: timelimit-pilot/states/interference/04
title: 二次ガウス和の生き残る周波数
qubits: 4
available_gates:
  - H(target)
  - Phase(angle, target)
  - X(target)
  - CZ(control, target)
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
              amplitude: {real: 0.24999999999999997, imaginary: 0.24999999999999997}
            - basis: "|0010>"
              amplitude: {real: 0.35355339059327373, imaginary: 0}
            - basis: "|0100>"
              amplitude: {real: -0.24999999999999997, imaginary: -0.24999999999999997}
            - basis: "|0110>"
              amplitude: {real: 0.35355339059327373, imaginary: 0}
            - basis: "|1001>"
              amplitude: {real: 0.35355339059327373, imaginary: 0}
            - basis: "|1011>"
              amplitude: {real: -0.24999999999999997, imaginary: -0.24999999999999997}
            - basis: "|1101>"
              amplitude: {real: 0.35355339059327373, imaginary: 0}
            - basis: "|1111>"
              amplitude: {real: 0.24999999999999997, imaginary: 0.24999999999999997}
---

4 線の初期状態を `|0000>` とし、出力を $ |t\rangle|k\rangle $ とする。番号は 0 始まりで、ket の左から `q0, q1, q2, q3`。$t=q_0\in\{0,1\}$、$k=4q_1+2q_2+q_3\in\{0,\ldots,7\}$ とする。補助線はない。

$\zeta=e^{2\pi i/8}$ とする。各 $t,k$ に対して、8 個の二次位相の寄与を合成した次の振幅を持つ状態を準備せよ。
$$
A(t,k)=\frac{1}{8\sqrt2}\sum_{x=0}^{7} \zeta^{\,x^2+(k+t)x}.
$$
和の変数 $x$ は線に割り当てない。指数は整数で、$\zeta$ のべきは 8 を法として評価できる。

数学上の正解は、上の式で定まる目標状態に、全成分に共通する位相因子 $e^{i\theta}$（$\theta$ は実数）を掛けた状態である。非零成分間の相対位相は式で定まる。

数値採点では、採点用の目標ベクトルを ket のビット列の辞書順に見て、数値計算した絶対値が最大となる最初の成分を基準にする。目標側の基準成分の偏角が提出側の同じ成分の偏角と一致するよう、目標ベクトル全体を一つの位相因子で回転させる。提出側の基準成分が 0 のときは回転角を 0 とする。提出ベクトルと回転後の目標ベクトルの全成分について、実部どうしの絶対差と虚部どうしの絶対差を別々に求め、すべてが $10^{-9}$ 以下なら合格とする。これらの絶対差が閾値に近い近似状態では、提出状態の全体位相によって数値判定が変わることがある。

使用できるゲートは `H`、`Phase`、`X`、`CZ`、`CNOT`、`Toffoli`。制御は制御線がすべて 1 のときに作用する。測定とリセットは使わない。提出形式は `operations` のみを持つ中立回路 JSON とする。
