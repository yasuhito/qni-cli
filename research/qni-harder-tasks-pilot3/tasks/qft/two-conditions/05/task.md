---
id: harder-pilot3/qft/two-conditions/05
title: 巡回群と直積群のフーリエ変換
qubits: 4
available_gates:
  - X(target)
  - H(target)
  - CNOT(control, target)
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
          - [1, "H", 1, 1]
          - [1, "P(pi/2)", "•", 1]
          - ["X", 1, 1, 1]
          - ["•", "P(pi/4)", 1, "•"]
          - [1, 1, "H", 1]
          - ["•", 1, "P(pi/2)", "•"]
          - [1, 1, 1, "H"]
          - ["•", "Swap", 1, "Swap"]
          - ["X", 1, 1, 1]
          - ["•", "Swap", "Swap", 1]
---

# 巡回群と直積群のフーリエ変換

4本の並びは左から $q_0,q_1,q_2,q_3$ で、番号0の $q_0$ が枝 $b$ を保持する。残る3ビットの重みは順に $4,2,1$。入力整数を $x$、出力整数を $y$ とする。

枝0では3ビットを一つの巡回座標とみなす。枝1では上位2ビットと最下位ビットを別々の巡回座標とみなす。具体的に $x=2a+t$、$y=2c+s$ と分けると $a,c\in\{0,1,2,3\}$、$t,s\in\{0,1\}$ である。次の二つの指数を使い、全基底で指定の変換を実現せよ。

$$
\phi_0(x,y)=\frac{xy}{8},\qquad
\phi_1(x,y)=\frac{ac}{4}+\frac{ts}{2},\qquad
|b,x\rangle\longmapsto
\frac1{\sqrt8}\sum_{y=0}^{7} e^{2\pi i\phi_b(x,y)} |b,y\rangle .
$$

入力は4線の任意の状態。固定値から始める補助線や返却する補助線はない。両枝とも正符号のフーリエ規約を使い、全成分の照合では行列全体に共通の位相因子を一つ許す。

許可ゲートは X、H、CNOT、ControlledPhase、CSWAP。ControlledPhase$(\theta)$ は制御と対象の両方が1のとき $e^{i\theta}$ を掛ける。CNOT と CSWAP の制御は1で有効になる。
