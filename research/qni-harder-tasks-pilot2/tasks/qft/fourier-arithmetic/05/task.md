---
id: harder-pilot2/qft/fourier-arithmetic/05
title: "出力周波数が指定する奇数部分空間の反射"
qubits: 5
available_gates:
  - H(target)
  - X(target)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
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
          - [1, 1, 1, "H", 1]
          - [1, 1, 1, "P(pi/2)", "•"]
          - [1, 1, 1, 1, "H"]
          - [1, 1, 1, "Swap", "Swap"]
          - [1, "P(pi/2)", 1, 1, "•"]
          - ["P(pi)", 1, 1, 1, "•"]
          - [1, "P(pi)", 1, "•", 1]
          - ["H", 1, 1, 1, 1]
          - [1, "H", 1, 1, 1]
          - ["X", 1, 1, 1, 1]
          - [1, "X", 1, 1, 1]
          - [1, 1, "H", 1, 1]
          - ["•", "•", "X", 1, 1]
          - [1, 1, "H", 1, 1]
          - [1, "X", 1, 1, 1]
          - ["X", 1, 1, 1, 1]
          - ["H", 1, 1, 1, 1]
          - [1, "H", 1, 1, 1]
          - [1, "P(-pi)", 1, "•", 1]
          - ["P(-pi)", 1, 1, 1, "•"]
          - [1, "P(-pi/2)", 1, 1, "•"]
---

# 出力周波数が指定する奇数部分空間の反射

5本を $X=(q0,q1,q2)$ と $Y=(q3,q4)$ に分ける。番号は0始まりで、ket の左端が $q0$。レジスタ内の重みは左から $X$ が $4,2,1$、$Y$ が $2,1$。すべての $0\le x<8,\ 0\le y<4$ を入力に取る。

$Y$ に出力する周波数を $\ell\in\{0,1,2,3\}$ とする。その周波数ごとに、$X$ の奇数位置に次の規格化されたモードを定める。$R_\ell$ はこのモードの符号を反転し、直交補空間を保つ反射である。

$$
 \omega=e^{2\pi i/8},\qquad
 \lvert v_\ell\rangle=\frac12\sum_{z\in\{1,3,5,7\}}
       \omega^{-\ell z}\lvert z\rangle,\qquad
 R_\ell=I_8-2\lvert v_\ell\rangle\langle v_\ell\rvert .
$$

$Y$ の正符号フーリエ係数と $X$ の反射を組み合わせた次のユニタリを実装せよ。出力は $R_\ell\lvert x\rangle$ を $X$ に、$\ell$ を $Y$ に置く。

$$
 U\lvert x,y\rangle=\frac12\sum_{\ell=0}^3
 e^{2\pi i y\ell/4}\,(R_\ell\lvert x\rangle)\otimes\lvert\ell\rangle .
$$

基底以外の入力は線形性で定まる。全行列に共通する位相因子 $e^{i\phi}$ を一つ許す。5本すべてに任意の入力を許し、初期値や返却状態を指定する補助線はない。

使用できるゲートは $H$、$X$、`CNOT`、`Toffoli`、`ControlledPhase`、`SWAP`。`ControlledPhase` は制御と対象がともに1の成分に $e^{i\theta}$ を掛ける。
