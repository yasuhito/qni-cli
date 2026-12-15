---
id: harder-pilot4/qft/noncommuting-branches/A03/03
title: 奇数倍のアフィン写像とフーリエ座標の移送
qubits: 8
available_gates:
  - X(target)
  - H(target)
  - CH(control, target)
  - Phase(angle, target)
  - ControlledPhase(angle, control, target)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
  - SWAP(target1, target2)
  - CSWAP(control, target1, target2)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: unitary
      up_to_global_phase: true
      reference_circuit:
        qubits: 8
        cols:
          - [1, 1, 1, "Swap", "•", 1, 1, "Swap"]
          - [1, 1, "Swap", 1, "•", 1, "Swap", 1]
          - [1, "Swap", 1, 1, "•", "Swap", 1, 1]
          - [1, "H", 1, 1, 1, 1, 1, 1]
          - [1, "P(pi/2)", "•", 1, 1, 1, 1, 1]
          - [1, "P(pi/4)", 1, "•", 1, 1, 1, 1]
          - [1, 1, "H", 1, 1, 1, 1, 1]
          - [1, 1, "P(pi/2)", "•", 1, 1, 1, 1]
          - [1, 1, 1, "H", 1, 1, 1, 1]
          - [1, "Swap", 1, "Swap", 1, 1, 1, 1]
          - [1, 1, 1, 1, 1, 1, 1, "X"]
          - ["•", 1, 1, 1, 1, "X", 1, "•"]
          - ["X", 1, 1, "•", 1, 1, "•", 1]
          - ["•", 1, 1, 1, 1, "X", 1, "•"]
          - ["X", 1, 1, "•", 1, 1, "•", 1]
          - [1, 1, 1, 1, 1, 1, 1, "X"]
          - [1, 1, 1, "•", 1, 1, "X", "•"]
          - [1, 1, 1, "•", 1, "X", "•", 1]
          - [1, 1, 1, "•", 1, 1, "X", 1]
          - [1, 1, "•", 1, 1, "X", 1, 1]
          - [1, 1, 1, "P(pi/4)", 1, 1, 1, 1]
          - [1, 1, "P(pi/2)", 1, 1, 1, 1, 1]
          - [1, "P(pi)", 1, 1, 1, 1, 1, 1]
          - [1, 1, 1, 1, 1, 1, 1, "P(pi/2)"]
          - [1, 1, 1, 1, 1, 1, "P(pi)", 1]
          - [1, "Swap", 1, 1, "•", "Swap", 1, 1]
          - [1, 1, "Swap", 1, "•", 1, "Swap", 1]
          - [1, 1, 1, "Swap", "•", 1, 1, "Swap"]
          - [1, "Swap", 1, "Swap", 1, 1, 1, 1]
          - [1, 1, 1, "H", 1, 1, 1, 1]
          - [1, 1, "P(-pi/2)", "•", 1, 1, 1, 1]
          - [1, 1, "H", 1, 1, 1, 1, 1]
          - [1, "P(-pi/4)", 1, "•", 1, 1, 1, 1]
          - [1, "P(-pi/2)", "•", 1, 1, 1, 1, 1]
          - [1, "H", 1, 1, 1, 1, 1, 1]
---

# 奇数倍のアフィン写像とフーリエ座標の移送

8線の ket の左から q0、q1、…、q7 と番号を付ける。q0 は借用線 $d$、q4 は選択線 $s$ とする。データの読み方は $X$ が $x=4q_1+2q_2+q_3$、$Y$ が $y=4q_5+2q_6+q_7$ で、入力と出力で同じ重みを用いる。借用線の初期値は任意で、0と1のどちらでも位相を含めて恒等に返す。

$\omega=e^{2\pi i/8}$ とおき、$F_8|r\rangle=8^{-1/2}\sum_{j=0}^{7}\omega^{rj}|j\rangle$ とする。$s$ の値を維持しながら、枝ごとに以下を行う。

- $s=0$ では初めに $X$ に $F_8$ を作用させる。この変換の出力成分を $j$、変換していない $Y$ の値を $w=y$ とする。
- $s=1$ では初めに $Y$ に $F_8$ を作用させる。この変換の出力成分を $j$、変換していない $X$ の値を $w=x$ とする。

次に、変換していない側の $w$ を

$$
v=\big((1+2(j\bmod 2))w+2j\big)\bmod 8
$$

に更新し、振幅に $\omega^{j+2v}$ を掛ける。最後に、どちらの枝でも物理レジスタ $X$ に $F_8^\dagger$ を作用させる。従って逆変換の入力は $s=0$ で $j$、$s=1$ で $v$ となり、逆変換の出力は $X$ に入る。$Y$ の出力は $s=0$ で $v$、$s=1$ で $j$ となる。

上の式で定まる作用を任意の8線入力に線形に延長する。許す全体位相は行列全体に共通の一つで、枝ごとの位相は式で固定する。

使用できるゲートは `X(target)`、`H(target)`、`CH(control, target)`、`Phase(angle, target)`、`ControlledPhase(angle, control, target)`、`CNOT(control, target)`、`Toffoli(control1, control2, target)`、`SWAP(target1, target2)`、`CSWAP(control, target1, target2)`。各操作の制御線と標的線はすべて別の線とする。
