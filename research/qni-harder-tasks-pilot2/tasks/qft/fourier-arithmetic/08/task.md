---
id: harder-pilot2/qft/fourier-arithmetic/08
title: "16元の二面体群のフーリエ係数を詰める"
qubits: 4
available_gates:
  - H(target)
  - X(target)
  - Ry(angle, target)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
  - MCX(controls, target)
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
          - [1, "H", 1, 1]
          - [1, "P(pi/2)", "•", 1]
          - [1, "P(pi/4)", 1, "•"]
          - [1, 1, "H", 1]
          - [1, 1, "P(pi/2)", "•"]
          - [1, 1, 1, "H"]
          - [1, "Swap", 1, "Swap"]
          - ["•", "X", 1, 1]
          - ["•", 1, "X", 1]
          - ["•", 1, 1, "X"]
          - ["•", "X", "•", "•"]
          - ["•", 1, "X", "•"]
          - ["•", 1, 1, "X"]
          - [1, 1, "X", 1]
          - [1, 1, 1, "X"]
          - ["Ry(-pi/4)", 1, 1, 1]
          - ["H", 1, 1, 1]
          - ["X", 1, "•", "•"]
          - ["H", 1, 1, 1]
          - ["Ry(pi/4)", 1, 1, 1]
          - [1, 1, 1, "X"]
          - [1, 1, "X", 1]
---

# 16元の二面体群のフーリエ係数を詰める

関係式 $r^8=s^2=1,\ srs=r^{-1}$ を持つ16元の二面体群を扱う。入力 $\lvert c,x\rangle$ は群要素 $r^xs^c$ を表す。番号は0始まりで、ket の左端が $q0$。$c$ は重み1の $q0$、$x$ は左から重み $4,2,1$ の $(q1,q2,q3)$ に置く。すべての $c\in\{0,1\}$、$0\le x<8$ を入力として扱う。

出力 $\lvert u,k\rangle$ は同じ線配置を使う。$k=0,4$ では、$u$ が反射 $s$ の指標の符号 $(-1)^u$ を指定する。それ以外の $k$ は2次元表現の番号 $j=\min(k,8-k)$ と列番号 $w$ を表し、$k\le 3$ なら $w=0$、$k\ge 5$ なら $w=1$ である。行番号は $u\oplus w$ で読む。

$\omega=e^{2\pi i/8}$ とし、行列要素が次の正符号のフーリエ変換を実装せよ。$\mathbf 1_{u=c}$ は $u=c$ のとき1、それ以外では0である。

$$
 \langle u,k\rvert U\lvert c,x\rangle =
 \begin{cases}
 \dfrac14(-1)^{uc}\omega^{kx} & (k=0,4),\$$4pt]
 \dfrac{1}{\sqrt 8}\,\mathbf 1_{u=c}\,
      \omega^{(-1)^{u\oplus w} jx} & (k\in\{1,2,3,5,6,7\}).
 \end{cases}
$$

この式は任意の重ね合わせに線形に作用する。行列全体に共通する位相因子 $e^{i\phi}$ を一つ許す。4本すべてが入出力を担い、初期化や返却を要する補助線はない。

使用できるゲートは $H$、$X$、`Ry`、`CNOT`、`Toffoli`、`MCX`、`ControlledPhase`、`SWAP`。`Ry` は $e^{-i\theta Y/2}$、`ControlledPhase` は制御と対象がともに1の成分に $e^{i\theta}$ を掛けるゲートである。`MCX` は指定した制御線がすべて1のときだけ対象を反転する。
