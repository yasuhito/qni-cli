---
id: timelimit-pilot/states/interference/01
title: ブール標識による経路の消去
qubits: 4
available_gates:
  - H(target)
  - S(target)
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
              amplitude: {real: 0.35355339059327373, imaginary: 0}
            - basis: "|0011>"
              amplitude: {real: 0.35355339059327373, imaginary: 0}
            - basis: "|0100>"
              amplitude: {real: 0.35355339059327373, imaginary: 0}
            - basis: "|0111>"
              amplitude: {real: -0.35355339059327373, imaginary: 0}
            - basis: "|1000>"
              amplitude: {real: 0, imaginary: 0.35355339059327373}
            - basis: "|1011>"
              amplitude: {real: 0, imaginary: 0.35355339059327373}
            - basis: "|1101>"
              amplitude: {real: 0, imaginary: 0.35355339059327373}
            - basis: "|1110>"
              amplitude: {real: 0, imaginary: -0.35355339059327373}
---

4 線を `|0000>` から始める。線の番号は 0 始まりで、ket の左から `q0, q1, q2, q3`。出力を $ |xyzt\rangle $ と書く。$x,y,z,t$ はそれぞれ $\{0,1\}$ の 1 ビット変数で、各変数の重みは 1 とする。4 線すべてを出力に使い、補助線はない。

経路番号 $s\in\{0,1\}$ の二つの寄与を足した状態を準備せよ。$x y$ は通常のビットの積、$\oplus$ は排他的論理和とし、指数内の加算は整数の加算とする。各基底 $ |xyzt\rangle $ の振幅は
$$
A(x,y,z,t)
=\frac{i^{\,x+2yz}}{4\sqrt 2}
 \sum_{s=0}^1 (-1)^{\,s\,[t+(xy\oplus z)]}
$$
である。$s$ は式の中だけの添字で、出力に含まない。

全体位相を一つだけ許容する。振幅の比較では、採点値の絶対値が最大になる最初の成分を基準に、提出状態の共通位相を揃える。成分順は ket のビット列の辞書順とする。許容誤差は振幅の実部・虚部それぞれの絶対差で $10^{-9}$ とする。

使用できるゲートは `H`、`S`、`CZ`、`CNOT`、`Toffoli`。制御は制御線がすべて 1 のときに作用する。測定とリセットは使わない。提出形式は `operations` のみを持つ中立回路 JSON とする。
