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

全体位相を一つだけ許容する。振幅の比較では、採点値の絶対値が最大になる最初の成分を基準に、提出状態の共通位相を揃える。成分順は ket のビット列の辞書順とする。許容誤差は振幅の実部・虚部それぞれの絶対差で $10^{-9}$ とする。

使用できるゲートは `H`、`Phase`、`X`、`CZ`、`CNOT`、`Toffoli`。制御は制御線がすべて 1 のときに作用する。測定とリセットは使わない。提出形式は `operations` のみを持つ中立回路 JSON とする。
