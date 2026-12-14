---
id: harder-pilot2/qft/fourier-arithmetic/03
title: "符号付きグレイ符号の三角数位相"
qubits: 4
available_gates:
  - H(target)
  - CNOT(control, target)
  - Phase(angle, target)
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
        qubits: 4
        cols:
          - ["P(pi)", 1, 1, 1]
          - ["•", "X", 1, 1]
          - [1, "•", "X", 1]
          - [1, 1, "•", "X"]
          - ["P(3*pi/2)", 1, 1, 1]
          - [1, "P(3*pi/4)", 1, 1]
          - [1, 1, "P(pi/8)", 1]
          - ["•", 1, 1, "P(pi)"]
          - [1, "•", "P(pi)", 1]
          - [1, "•", 1, "P(pi/2)"]
          - [1, 1, "•", "P(pi/4)"]
          - ["H", 1, 1, 1]
          - ["P(pi/2)", "•", 1, 1]
          - ["P(pi/4)", 1, "•", 1]
          - ["P(pi/8)", 1, 1, "•"]
          - [1, "H", 1, 1]
          - [1, "P(pi/2)", "•", 1]
          - [1, "P(pi/4)", 1, "•"]
          - [1, 1, "H", 1]
          - [1, 1, "P(pi/2)", "•"]
          - [1, 1, 1, "H"]
          - ["Swap", 1, 1, "Swap"]
          - [1, "Swap", "Swap", 1]
---

# 符号付きグレイ符号の三角数位相

4本の量子ビットを使う。番号は0始まりで、入力 ket の左端から $q0,q1,q2,q3$ にグレイ符号のビット $g_3,g_2,g_1,g_0$ が入る。入力は16通りすべてを含む。復号ビットを $b_3=g_3$、$b_j=b_{j+1}\oplus g_j$（$j=2,1,0$）とし、整数を2の補数の重みで読む。

$$
 s=-8b_3+4b_2+2b_1+b_0,\qquad T(s)=\frac{s(s-1)}2.
$$

負の $s$ にもこの三角数の式を適用する。各入力に $T(s)$ による位相を与え、同じ整数 $s$ の剰余16に対する正符号フーリエ係数を出力せよ。出力の $\lvert k\rangle$ は、左から $q0,q1,q2,q3$ に重み $8,4,2,1$ の通常の2進表現で書く。

$$
 U\lvert g_3g_2g_1g_0\rangle =
 \frac14\sum_{k=0}^{15}
 \exp\!\left(\frac{2\pi i}{16}\big(sk+T(s)\big)\right)\lvert k\rangle .
$$

任意の入力にはこの式を線形に延長し、全行列に共通する位相因子 $e^{i\phi}$ を一つ許す。全4本が入出力を担うため、初期化や返却の対象となる補助線はない。

使用できるゲートは $H$、`CNOT`、`Phase`、`ControlledPhase`、`SWAP`。角度 $\theta$ の `Phase` は対象が1の成分に、`ControlledPhase` は制御と対象がともに1の成分に $e^{i\theta}$ を掛ける。
