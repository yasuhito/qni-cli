---
id: timelimit-pilot/states/interference/03
title: 二つの検出振幅からの逆合成
qubits: 5
available_gates:
  - H(target)
  - CZ(control, target)
  - Ry(angle, target)
  - CNOT(control, target)
  - CRy(angle, control, target)
  - S(target)
  - Phase(angle, target)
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
          up_to_global_phase: false
          expected:
            - basis: "|00000>"
              amplitude: {real: 0.21213203435596423, imaginary: 0}
            - basis: "|00010>"
              amplitude: {real: 0, imaginary: -0.282842712474619}
            - basis: "|00100>"
              amplitude: {real: 0, imaginary: 0.282842712474619}
            - basis: "|00110>"
              amplitude: {real: -0.21213203435596423, imaginary: 0}
            - basis: "|01000>"
              amplitude: {real: 0, imaginary: 0.282842712474619}
            - basis: "|01010>"
              amplitude: {real: -0.21213203435596423, imaginary: 0}
            - basis: "|01100>"
              amplitude: {real: 0.21213203435596423, imaginary: 0}
            - basis: "|01110>"
              amplitude: {real: 0, imaginary: -0.282842712474619}
            - basis: "|10000>"
              amplitude: {real: 0, imaginary: 0.282842712474619}
            - basis: "|10010>"
              amplitude: {real: -0.21213203435596423, imaginary: 0}
            - basis: "|10100>"
              amplitude: {real: 0.21213203435596423, imaginary: 0}
            - basis: "|10110>"
              amplitude: {real: 0, imaginary: -0.282842712474619}
            - basis: "|11000>"
              amplitude: {real: -0.21213203435596423, imaginary: 0}
            - basis: "|11010>"
              amplitude: {real: 0, imaginary: 0.282842712474619}
            - basis: "|11100>"
              amplitude: {real: 0, imaginary: -0.282842712474619}
            - basis: "|11110>"
              amplitude: {real: 0.21213203435596423, imaginary: 0}
---

5 線を `|00000>` から始める。番号は 0 始まりで、ket の左から `q0, q1, q2, q3, q4`。出力を $ |xyzba\rangle $ と書き、$x,y,z,b,a\in\{0,1\}$ はそれぞれ重み 1 の 1 ビット変数とする。$a$ は補助線で、終端で $|0\rangle$ に戻す。

各 $x,y,z$ について $ |xyz00\rangle $ と $ |xyz10\rangle $ の振幅を $u$ と $v$ とする。振幅の複素線形結合を二つの検出値
$$
p=3u+4iv,\qquad q=4u-3iv
$$
と定義する。$B=(-1)^{xy}\,5/\sqrt8$ として、全ての $x,y,z$ で次の検出値を与える状態を準備せよ。
$$
(p,q)=
\begin{cases}
(B,0),&x+y+z\text{ が偶数},\\
(0,iB),&x+y+z\text{ が奇数}.
\end{cases}
$$
補助線が $1$ の成分の振幅はすべて 0 とする。

全体位相も指定どおりとし、共通位相による補正は行わない。許容誤差は振幅の実部・虚部それぞれの絶対差で $10^{-9}$ とする。

使用できるゲートは `H`、`CZ`、`Ry`、`CNOT`、`CRy`、`S`、`Phase`。制御は制御線がすべて 1 のときに作用する。測定とリセットは使わない。提出形式は `operations` のみを持つ中立回路 JSON とする。
