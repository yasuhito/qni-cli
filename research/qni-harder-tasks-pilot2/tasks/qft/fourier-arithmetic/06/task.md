---
id: harder-pilot2/qft/fourier-arithmetic/06
title: "3点と4点をコヒーレントに切り替える周期付きシフト"
qubits: 4
available_gates:
  - H(target)
  - X(target)
  - Ry(angle, target)
  - CNOT(control, target)
  - CH(control, target)
  - Toffoli(control1, control2, target)
  - ControlledPhase(angle, control, target)
  - CSWAP(control, target1, target2)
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
          - ["X", 1, 1, 1]
          - ["•", 1, "•", "X"]
          - [1, 1, "Ry(-pi/4)", 1]
          - [1, 1, "H", 1]
          - ["•", 1, "X", "•"]
          - [1, 1, "H", 1]
          - [1, 1, "Ry(pi/4)", 1]
          - ["•", 1, "•", "X"]
          - [1, 1, "X", 1]
          - [1, 1, 1, "Ry(-acos(1/sqrt(3)))"]
          - [1, 1, 1, "H"]
          - ["•", 1, "•", "X"]
          - [1, 1, 1, "H"]
          - [1, 1, 1, "Ry(acos(1/sqrt(3)))"]
          - [1, 1, "X", 1]
          - [1, 1, 1, "X"]
          - ["•", 1, 1, "P(pi/4)"]
          - [1, 1, "•", "P(pi/4)"]
          - ["•", 1, "X", 1]
          - [1, 1, "•", "P(-pi/4)"]
          - ["•", 1, "X", 1]
          - [1, 1, 1, "X"]
          - ["•", 1, "•", "X"]
          - [1, 1, "Ry(-pi/4)", 1]
          - [1, 1, "H", 1]
          - ["•", 1, "X", "•"]
          - [1, 1, "H", 1]
          - [1, 1, "Ry(pi/4)", 1]
          - ["•", 1, "•", "X"]
          - ["•", 1, "P(pi/6)", 1]
          - [1, "•", "P(pi/6)", 1]
          - ["•", "X", 1, 1]
          - [1, "•", "P(-pi/6)", 1]
          - ["•", "X", 1, 1]
          - ["•", 1, 1, "P(pi/12)"]
          - [1, "•", 1, "P(pi/12)"]
          - ["•", "X", 1, 1]
          - [1, "•", 1, "P(-pi/12)"]
          - ["•", "X", 1, 1]
          - ["X", 1, 1, 1]
          - ["•", 1, "H", 1]
          - ["•", 1, "P(pi/4)", 1]
          - [1, 1, "P(pi/4)", "•"]
          - ["•", 1, 1, "X"]
          - [1, 1, "P(-pi/4)", "•"]
          - ["•", 1, 1, "X"]
          - ["•", 1, 1, "H"]
          - ["•", 1, "Swap", "Swap"]
          - [1, "•", "P(pi)", 1]
          - [1, "•", 1, "P(pi/2)"]
---

# 3点と4点をコヒーレントに切り替える周期付きシフト

4本の量子ビットを左から $q0,q1,q2,q3$ とする。番号は0始まりで、ket の左端が $q0$。$\lvert m,d,y\rangle$ では $q0$ が重み1のモード $m$、$q1$ が重み1のシフト量 $d$、$(q2,q3)$ が重み $2,1$ の整数 $y$ である。

周期 $N=3+m$ を選び、$y<N$ なら剰余 $N$ で $d$ を加えた座標の正符号フーリエ係数を出力する。$m=0,y=3$ のときは未使用ラベル3を振幅 $+1$ で返す。すべての $m,d\in\{0,1\}$、$0\le y<4$ に対して次を実装せよ。

$$
 U\lvert m,d,y\rangle =
 \begin{cases}
 \displaystyle\frac{1}{\sqrt N}\sum_{k=0}^{N-1}
 e^{2\pi i (y+d)k/N}\lvert m,d,k\rangle & (y<N),\$$4pt]
 \lvert m,d,3\rangle & (m=0,\ y=3).
 \end{cases}
$$

出力レジスタの配置と重みは入力と同じで、変換はモードの重ね合わせにも線形に作用する。許す位相因子 $e^{i\phi}$ は全行列を通じて共通の一つとする。全4本に任意の入力を許し、固定初期値や返却条件を持つ補助線はない。

使用できるゲートは $H$、$X$、`Ry`、`CNOT`、`CH`、`Toffoli`、`ControlledPhase`、`CSWAP`。`Ry` は $e^{-i\theta Y/2}$、`ControlledPhase` は制御と対象がともに1の成分に $e^{i\theta}$ を掛けるゲートである。
