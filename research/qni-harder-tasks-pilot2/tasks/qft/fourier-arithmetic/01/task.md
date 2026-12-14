---
id: harder-pilot2/qft/fourier-arithmetic/01
title: "二乗でずらした相関座標のフーリエ変換"
qubits: 5
available_gates:
  - H(target)
  - X(target)
  - ControlledPhase(angle, control, target)
  - Toffoli(control1, control2, target)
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
          - [1, "•", "X", "•", "•"]
          - [1, "•", 1, "X", "•"]
          - [1, "•", 1, 1, "X"]
          - [1, "X", 1, 1, 1]
          - ["•", "•", "X", 1, 1]
          - [1, "X", 1, 1, 1]
          - ["H", 1, 1, 1, 1]
          - ["P(pi/2)", "•", 1, 1, 1]
          - [1, "H", 1, 1, 1]
          - ["Swap", "Swap", 1, 1, 1]
          - [1, 1, "H", 1, 1]
          - [1, 1, "P(pi/2)", "•", 1]
          - [1, 1, "P(pi/4)", 1, "•"]
          - [1, 1, 1, "H", 1]
          - [1, 1, 1, "P(pi/2)", "•"]
          - [1, 1, 1, 1, "H"]
          - [1, 1, "Swap", 1, "Swap"]
---

# 二乗でずらした相関座標のフーリエ変換

5本の量子ビットに、整数レジスタ $A=(q0,q1)$ と $B=(q2,q3,q4)$ を置く。各ビットの重みは、書いた順に $A$ が $2,1$、$B$ が $4,2,1$。番号は0始まりで、ket の左端が $q0$ である。$\lvert x,y\rangle$ は $A$ に $x$、$B$ に $y$ を格納する。

二つの整数の座標 $(x,y)$ を $(x,(y+x^2)\bmod 8)$ に写したときの、積群 $\mathbb Z_4\times\mathbb Z_8$ 上の正符号フーリエ係数を出力する。具体的には、すべての $0\le x<4,\ 0\le y<8$ に対して次の作用を実装せよ。出力の $u,v$ はそれぞれ $A,B$ に同じ重みで格納する。

$$
 U\lvert x,y\rangle =
 \frac{1}{\sqrt{32}}
 \sum_{u=0}^{3}\sum_{v=0}^{7}
 \exp\!\left(2\pi i\left(\frac{xu}{4}+\frac{(y+x^2)v}{8}\right)\right)
 \lvert u,v\rangle .
$$

任意の重ね合わせには線形に作用する。全行列に共通する位相因子 $e^{i\phi}$ を一つ許す。5本すべてに任意の入力を許し、初期化や返却を要する補助線はない。

使用できるゲートは $H$、$X$、`ControlledPhase`、`Toffoli`、`SWAP`。`ControlledPhase` の角度 $\theta$ は、制御線と対象線がともに1の成分を $e^{i\theta}$ 倍する。
