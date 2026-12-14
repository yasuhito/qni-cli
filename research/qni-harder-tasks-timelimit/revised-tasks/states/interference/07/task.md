---
id: timelimit-pilot/states/interference/07
title: 順序の異なる履歴の干渉
qubits: 4
available_gates:
  - H(target)
  - Ry(angle, target)
  - CNOT(control, target)
  - CSWAP(control, target1, target2)
  - S(target)
  - X(target)
  - Phase(angle, target)
  - SWAP(target1, target2)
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
            - basis: "|0001>"
              amplitude: {real: 0, imaginary: 0.4}
            - basis: "|0010>"
              amplitude: {real: 0.1, imaginary: 0.4}
            - basis: "|0100>"
              amplitude: {real: 0.1, imaginary: 0.4}
            - basis: "|0111>"
              amplitude: {real: 0.4, imaginary: 0}
            - basis: "|1010>"
              amplitude: {real: 0.1, imaginary: -0.4}
            - basis: "|1100>"
              amplitude: {real: -0.1, imaginary: 0.4}
---

4 線の初期状態は `|0000>`。番号は 0 始まりで、ket の左から `q0, q1, q2, q3`。左端を出力のラベル $b\in\{0,1\}$、残る 3 線を位置 $w=(w_0,w_1,w_2)\in\{0,1\}^3$ に使う。$b$ の重みは 1、位置の整数表現は $4w_0+2w_1+w_2$ とする。補助線はない。

履歴の出発点には $x,y,z\in\{0,1\}$ のうち $z=x\oplus y$ を満たす点だけを使う。ここで $\oplus$ は排他的論理和。二つの履歴の終点を
$$
F(x,y,z)=(y,1-x,z),\qquad G(x,y,z)=(1-y,x,z)
$$
とする。$[w=u]$ は二つの位置が一致すれば 1、それ以外では 0。最終状態の振幅を
$$
A(b,w)=
\frac{1}{10}
\sum_{\substack{x,y,z\in\{0,1\}\\ z=x\oplus y}}
(1+x)(1+y)\bigl(i^x[w=F(x,y,z)]+(-1)^b i^y[w=G(x,y,z)]\bigr)
$$
とする。すべての $b,w$ でこの和または差を実現する状態を準備せよ。

数学上の正解は、上の式で定まる目標状態に、全成分に共通する位相因子 $e^{i\theta}$（$\theta$ は実数）を掛けた状態である。非零成分間の相対位相は式で定まる。

数値採点では、採点用の目標ベクトルを ket のビット列の辞書順に見て、数値計算した絶対値が最大となる最初の成分を基準にする。目標側の基準成分の偏角が提出側の同じ成分の偏角と一致するよう、目標ベクトル全体を一つの位相因子で回転させる。提出側の基準成分が 0 のときは回転角を 0 とする。提出ベクトルと回転後の目標ベクトルの全成分について、実部どうしの絶対差と虚部どうしの絶対差を別々に求め、すべてが $10^{-9}$ 以下なら合格とする。これらの絶対差が閾値に近い近似状態では、提出状態の全体位相によって数値判定が変わることがある。

使用できるゲートは `H`、`Ry`、`CNOT`、`CSWAP`、`S`、`X`、`Phase`、`SWAP`。制御は制御線がすべて 1 のときに作用する。測定とリセットは使わない。提出形式は `operations` のみを持つ中立回路 JSON とする。
