---
id: harder-pilot3/qft/two-conditions/06
title: 半整数の周波数格子と二次位相
qubits: 5
available_gates:
  - H(target)
  - CNOT(control, target)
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
          - ["•", "P(pi/2)", 1, 1, 1]
          - ["•", 1, "P(5*pi/4)", 1, 1]
          - ["•", 1, 1, "P(3*pi/8)", 1]
          - ["•", 1, 1, 1, "P(pi/8)"]
          - ["•", "•", 1, 1, "P(pi)"]
          - ["•", 1, "•", "P(pi)", 1]
          - ["•", 1, "•", 1, "P(pi/2)"]
          - ["•", 1, 1, "•", "P(pi/4)"]
          - [1, "H", 1, 1, 1]
          - [1, "P(pi/2)", "•", 1, 1]
          - [1, "P(pi/4)", 1, "•", 1]
          - [1, "P(pi/8)", 1, 1, "•"]
          - [1, 1, "H", 1, 1]
          - [1, 1, "P(pi/2)", "•", 1]
          - [1, 1, "P(pi/4)", 1, "•"]
          - [1, 1, 1, "H", 1]
          - [1, 1, 1, "P(pi/2)", "•"]
          - [1, 1, 1, 1, "H"]
          - [1, "Swap", 1, 1, "Swap"]
          - [1, 1, "Swap", "Swap", 1]
---

# 半整数の周波数格子と二次位相

5量子ビットを0始まりで番号付けし、ket の左端の $q_0$ を枝 $b$ とする。$q_1,q_2,q_3,q_4$ の重みはそれぞれ $8,4,2,1$ である。これらの線は入力で整数 $x$、出力で整数ラベル $y$ を表す。

枝0では周波数ラベル $y$ がそのまま格子の座標である。枝1の周波数座標は $y+\tfrac12$ とし、その枝の入力には二次位相 $e^{\pi i x^2/16}$ を与える。両枝の指数は正符号を使う。すべての $b\in\{0,1\}$ と $x\in\{0,\ldots,15\}$ について、次式を満たせ。

$$
|b,x\rangle\longmapsto
\frac14\sum_{y=0}^{15}
\exp\!\left(\frac{2\pi i}{16}
\left[x\left(y+\frac b2\right)+\frac{b x^2}{2}\right]\right)|b,y\rangle .
$$

入力はこれらの基底の任意の重ね合わせでよい。すべての線が入出力を兼ね、初期化や返却の対象となる補助線はない。全行列を照合し、枝間も含めて共通の全体位相一つを許す。

使用できるゲートは H、SWAP、CNOT、ControlledPhase。CNOT は制御が1の場合に対象を反転する。ControlledPhase$(\theta)$ は制御と対象がともに1の成分だけに $e^{i\theta}$ を掛ける。
