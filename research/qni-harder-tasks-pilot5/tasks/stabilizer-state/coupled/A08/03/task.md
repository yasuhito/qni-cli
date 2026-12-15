---
id: harder-pilot5/stabilizer-state/coupled/A08/03
title: 七辺の符号空間における二つの論理固有値
qubits: 7
available_gates:
  - H(target)
  - S(target)
  - X(target)
  - Z(target)
  - CNOT(control, target)
allowed_commands:
  - qni add
grading_cases:
  - id: zero-input
    setup_commands:
      - "qni state set 1|0000000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: true
          expected:
            - basis: "|0001101>"
              amplitude: {real: 0, imaginary: -0.35355339059327373}
            - basis: "|0010011>"
              amplitude: {real: 0, imaginary: -0.35355339059327373}
            - basis: "|0101010>"
              amplitude: {real: 0, imaginary: -0.35355339059327373}
            - basis: "|0110100>"
              amplitude: {real: 0, imaginary: 0.35355339059327373}
            - basis: "|1001000>"
              amplitude: {real: 0.35355339059327373, imaginary: 0}
            - basis: "|1010110>"
              amplitude: {real: -0.35355339059327373, imaginary: 0}
            - basis: "|1101111>"
              amplitude: {real: -0.35355339059327373, imaginary: 0}
            - basis: "|1110001>"
              amplitude: {real: -0.35355339059327373, imaginary: 0}
---

# 七辺の符号空間における二つの論理固有値

7 本の線を区画 $A=(q_0,q_1,q_2,q_3)$ と $B=(q_4,q_5,q_6)$ に分ける。入力 $|0000000\rangle$ から、次の符号生成元と論理条件をすべて満たす純粋状態を準備せよ。

量子ビット番号は 0 始まり。計算基底 $|b_0\ldots b_6\rangle$ の左端が $q_0$ で、全体の基底番号における $b_j$ の重みは $2^{6-j}$ とする。各区画を整数と読む場合も左端が最上位ビットである。全線が出力で、補助線も返却する線もない。

表の各行は $P|\psi\rangle=\lambda|\psi\rangle$ を指定する。パウリ列の左端から順に $q_0$ から $q_6$ に作用し、$I$ は恒等、$Y=iXZ$ とする。

| 条件 | パウリ列 $P$ | 固有値 $\lambda$ |
| --- | --- | ---: |
| 符号生成元 $G_1$ | `ZIIIZZI` | $-1$ |
| 符号生成元 $G_2$ | `ZZIIIIZ` | $-1$ |
| 符号生成元 $G_3$ | `IZZIIZI` | $+1$ |
| 符号生成元 $G_4$ | `IIIZZIZ` | $-1$ |
| 符号生成元 $G_5$ | `YYIIZYI` | $-1$ |
| 論理条件 $L_1$ | `IZYXXYZ` | $+1$ |
| 論理条件 $L_2$ | `XIIZXIY` | $+1$ |

全振幅に共通する全体位相を一つ許し、成分間の相対位相は上の条件に従う。使用できるゲートは `H(target)`、`S(target)`、`X(target)`、`Z(target)`、`CNOT(control, target)`。CNOT の制御線と標的線には異なる線を指定する。
