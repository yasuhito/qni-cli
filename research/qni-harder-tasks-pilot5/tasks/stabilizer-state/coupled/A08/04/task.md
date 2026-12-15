---
id: harder-pilot5/stabilizer-state/coupled/A08/04
title: 単一論理励起の巡回固有状態
qubits: 8
available_gates:
  - X(target)
  - H(target)
  - Ry(angle, target)
  - CRy(angle, control, target)
  - Phase(angle, target)
  - CNOT(control, target)
  - CZ(control, target)
allowed_commands:
  - qni add
grading_cases:
  - id: zero-input
    setup_commands:
      - qni state set 1|00000000>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: true
          expected:
            - basis: "|00100011>"
              amplitude: {real: -0.14433756729740646, imaginary: -0.25}
            - basis: "|00101110>"
              amplitude: {real: -0.14433756729740646, imaginary: -0.25}
            - basis: "|00110101>"
              amplitude: {real: -0.25, imaginary: 0.14433756729740646}
            - basis: "|00111000>"
              amplitude: {real: -0.25, imaginary: 0.14433756729740646}
            - basis: "|01000110>"
              amplitude: {real: -0.14433756729740646, imaginary: 0.25}
            - basis: "|01001011>"
              amplitude: {real: 0.14433756729740646, imaginary: -0.25}
            - basis: "|01010000>"
              amplitude: {real: -0.25, imaginary: -0.14433756729740646}
            - basis: "|01011101>"
              amplitude: {real: 0.25, imaginary: 0.14433756729740646}
            - basis: "|10000101>"
              amplitude: {real: 0.2886751345948129, imaginary: 0}
            - basis: "|10001000>"
              amplitude: {real: 0.2886751345948129, imaginary: 0}
            - basis: "|10010011>"
              amplitude: {real: 0, imaginary: 0.2886751345948129}
            - basis: "|10011110>"
              amplitude: {real: 0, imaginary: 0.2886751345948129}
---

# 単一論理励起の巡回固有状態

入力は $|00000000\rangle$。ket では左から q0, q1, …, q7 を並べ、q$j$ の重みを $2^{7-j}$ とする。8線すべてが出力であり、初期化・返却を要する補助線はない。パウリ行列は $Y=iXZ$ とし、添字で作用する線を示す。

符号空間は次の5個の演算子の共通 $+1$ 固有空間である。

$$
\begin{gathered}
 Z_0 Z_1 Z_3 Z_4 Z_5,\qquad Z_1 Z_2 Z_3 Z_6,\qquad Z_0 Z_2 Z_4 Z_7,\\
 Z_2 Y_3 X_5 X_6,\qquad Z_1 X_4 X_5 X_7 .
\end{gathered}
$$

3個の論理量子ビットの演算子を表の通り定める。

| 論理位置 | $\bar Z$ | $\bar X$ |
| --- | --- | --- |
| 0 | $Z_0$ | $X_0X_5X_7$ |
| 1 | $Z_1$ | $X_1Z_4X_5X_6$ |
| 2 | $Z_2$ | $X_2Z_3X_6X_7$ |

符号空間で三つの $\bar Z$ がすべて $+1$ となる正規化状態を $|000\rangle_L$ とする。論理基底の位相は $|uvw\rangle_L=\bar X_0^u\bar X_1^v\bar X_2^w|000\rangle_L$ でそろえる。巡回演算子 $R$ の作用は $R|uvw\rangle_L=|wuv\rangle_L$ とする。

単一励起条件 $u+v+w=1$ を満たす論理基底が張る部分空間で、$R$ の固有値 $\exp(-2\pi i/3)$ を持つ正規化状態を準備せよ。出力全体に共通する位相因子を一つ許す。

許可ゲートは`X(target)`、`H(target)`、`Ry(angle, target)`、`CRy(angle, control, target)`、`Phase(angle, target)`、`CNOT(control, target)`、`CZ(control, target)`。提出はトップレベルに `operations` 配列だけを持つ中立回路 JSON とし、配列の各項目を1操作と数える。
