---
id: harder-pilot2/qft/fourier-arithmetic/04
title: "低桁を巡回、高桁をウォルシュで読む混合フーリエ核"
qubits: 5
available_gates:
  - H(target)
  - ControlledPhase(angle, control, target)
  - SWAP(target1, target2)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: unitary
      up_to_global_phase: true
      reference_circuit:
        qubits: 5
        cols:
          - [1, 1, "H", 1, 1]
          - [1, 1, "P(pi/2)", "•", 1]
          - [1, 1, "P(pi/4)", 1, "•"]
          - [1, 1, 1, "H", 1]
          - [1, 1, 1, "P(pi/2)", "•"]
          - [1, 1, 1, 1, "H"]
          - [1, 1, "Swap", 1, "Swap"]
          - ["•", 1, "P(pi/2)", 1, 1]
          - ["•", 1, 1, "P(pi/4)", 1]
          - ["•", 1, 1, 1, "P(pi/8)"]
          - [1, "•", "P(pi/4)", 1, 1]
          - [1, "•", 1, "P(pi/8)", 1]
          - [1, "•", 1, 1, "P(pi/16)"]
          - ["H", 1, 1, 1, 1]
          - [1, "H", 1, 1, 1]
---

# 低桁を巡回、高桁をウォルシュで読む混合フーリエ核

5本の量子ビットにレジスタ $A=(q0,q1)$、$B=(q2,q3,q4)$ を置く。番号は0始まりで、ket の左端が $q0$。両レジスタ内のビットの重みは左からそれぞれ $2,1$ と $4,2,1$ である。

時点 $x=a+4b$ と周波数 $k=v+8u$ を考える。通常の32点フーリエ核の指数 $xk/32$ は、整数を除いて $bv/8+av/32+au/4$ になる。このうち $a,u$ の項をビットごとのウォルシュ指標に置き換えた、次の作用を実装せよ。$a=a_0+2a_1$、$u=u_0+2u_1$ とする。

$$
 U\lvert a,b\rangle =
 \frac{1}{\sqrt{32}}
 \sum_{u=0}^{3}\sum_{v=0}^{7}
 (-1)^{a_0u_0+a_1u_1}
 e^{2\pi i(bv/8+av/32)} \lvert u,v\rangle .
$$

すべての $0\le a<4,\ 0\le b<8$ に対し、入力 $a,b$ と出力 $u,v$ をそれぞれ $A,B$ に格納する。この作用を任意の重ね合わせに線形に延長する。全行列に共通する位相因子 $e^{i\phi}$ を一つ許す。5本ともデータ線で、初期化や返却を要する補助線はない。

使用できるゲートは $H$、`ControlledPhase`、`SWAP`。`ControlledPhase` は制御と対象がともに1の成分に $e^{i\theta}$ を掛ける。
