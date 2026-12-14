---
id: timelimit-pilot/states/interference/08
title: 重根の打ち消し条件からの振幅復元
qubits: 4
available_gates:
  - Ry(angle, target)
  - Phase(angle, target)
  - H(target)
  - CRy(angle, control, target)
  - CNOT(control, target)
  - Z(target)
  - S(target)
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
          up_to_global_phase: false
          expected:
            - basis: "|0000>"
              amplitude: {real: 0.03450327796711771, imaginary: 0}
            - basis: "|0001>"
              amplitude: {real: 0, imaginary: 0.10350983390135314}
            - basis: "|0010>"
              amplitude: {real: -0.17251638983558856, imaginary: 0}
            - basis: "|0011>"
              amplitude: {real: 0, imaginary: -0.24152294576982397}
            - basis: "|0100>"
              amplitude: {real: 0.24152294576982397, imaginary: 0}
            - basis: "|0101>"
              amplitude: {real: 0, imaginary: 0.17251638983558856}
            - basis: "|0110>"
              amplitude: {real: -0.10350983390135314, imaginary: 0}
            - basis: "|0111>"
              amplitude: {real: 0, imaginary: -0.03450327796711771}
            - basis: "|1000>"
              amplitude: {real: 0, imaginary: -0.06900655593423542}
            - basis: "|1001>"
              amplitude: {real: 0.20701966780270628, imaginary: 0}
            - basis: "|1010>"
              amplitude: {real: 0, imaginary: 0.3450327796711771}
            - basis: "|1011>"
              amplitude: {real: -0.48304589153964794, imaginary: 0}
            - basis: "|1100>"
              amplitude: {real: 0, imaginary: -0.48304589153964794}
            - basis: "|1101>"
              amplitude: {real: 0.3450327796711771, imaginary: 0}
            - basis: "|1110>"
              amplitude: {real: 0, imaginary: 0.20701966780270628}
            - basis: "|1111>"
              amplitude: {real: -0.06900655593423542, imaginary: 0}
---

4 線を `|0000>` から始める。番号は 0 始まりで、ket の左から `q0, q1, q2, q3`。基底 $|k\rangle$ の整数は $k=8q_0+4q_1+2q_2+q_3\in\{0,\ldots,15\}$ とする。補助線はない。

出力振幅を $a_k$ とし、複素変数 $z$ に対する振幅多項式
$$
P(z)=\sum_{k=0}^{15} a_k z^k
$$
を考える。次のすべての打ち消し条件を満たす、規格化された状態を準備せよ。
$$
\begin{aligned}
P(i)&=P'(i)=P''(i)=0,\\
P(1)&=P'(1)=P(-1)=P'(-1)=0.
\end{aligned}
$$
加えて、$z^8=-i/2$ を満たすすべての複素数 $z$ に対して $P(z)=0$ とする。導関数は $z$ について取り、定数項 $a_0$ は正の実数とする。

全体位相も指定どおりとし、共通位相による補正は行わない。許容誤差は振幅の実部・虚部それぞれの絶対差で $10^{-9}$ とする。

使用できるゲートは `Ry`、`Phase`、`H`、`CRy`、`CNOT`、`Z`、`S`。制御は制御線がすべて 1 のときに作用する。測定とリセットは使わない。提出形式は `operations` のみを持つ中立回路 JSON とする。
