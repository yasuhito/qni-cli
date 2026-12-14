---
id: harder-pilot3/qft/branch-coordinate/04
title: 環上の変位で定まる二次位相核
qubits: 4
available_gates:
  - H(target)
  - Phase(angle, target)
  - ControlledPhase(angle, control, target)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
  - SWAP(target1, target2)
allowed_commands:
  - qni add
grading_cases:
  - id: full-matrix
    setup_commands:
      - "qni state set '|0000>'"
    checks:
      tolerance: 1e-9
      items:
        - type: unitary
          up_to_global_phase: false
          reference_circuit:
            qubits: 4
            cols:
              - [1, 1, "P(pi/2)", 1]
              - [1, 1, 1, "P(pi/8)"]
              - [1, "•", 1, "P(pi)"]
              - [1, 1, "•", "P(pi/2)"]
              - ["•", 1, "P(pi)", 1]
              - ["•", 1, 1, "P(-pi/4)"]
              - ["•", 1, "P(pi/2)", 1]
              - [1, 1, 1, "P(pi/2)"]
              - ["•", 1, "•", X]
              - [1, 1, 1, "P(-pi/2)"]
              - ["•", 1, "•", X]
              - [1, H, 1, 1]
              - [1, "P(-pi/2)", "•", 1]
              - ["•", 1, "P(pi/2)", 1]
              - [1, "P(pi/2)", 1, 1]
              - ["•", X, "•", 1]
              - [1, "P(-pi/2)", 1, 1]
              - ["•", X, "•", 1]
              - [1, "P(-pi/4)", 1, "•"]
              - ["•", 1, 1, "P(pi/4)"]
              - [1, "P(pi/4)", 1, 1]
              - ["•", X, 1, "•"]
              - [1, "P(-pi/4)", 1, 1]
              - ["•", X, 1, "•"]
              - [1, 1, H, 1]
              - [1, 1, "P(-pi/2)", "•"]
              - ["•", 1, 1, "P(pi/2)"]
              - [1, 1, "P(pi/2)", 1]
              - ["•", 1, X, "•"]
              - [1, 1, "P(-pi/2)", 1]
              - ["•", 1, X, "•"]
              - [1, 1, 1, H]
              - [1, Swap, 1, Swap]
              - [1, 1, "P(pi/2)", 1]
              - [1, 1, 1, "P(pi/8)"]
              - [1, "•", 1, "P(pi)"]
              - [1, 1, "•", "P(pi/2)"]
              - ["•", 1, "P(pi)", 1]
              - ["•", 1, 1, "P(-pi/4)"]
              - ["•", 1, "P(pi/2)", 1]
              - [1, 1, 1, "P(pi/2)"]
              - ["•", 1, "•", X]
              - [1, 1, 1, "P(-pi/2)"]
              - ["•", 1, "•", X]
              - ["•", X, "•", 1]
              - ["•", 1, X, 1]
---

# 環上の変位で定まる二次位相核

4量子ビットを用いる。計算基底 ket は左から、番号0の $q_0$ に続いて $q_1,q_2,q_3$ と並ぶ。$q_0$ の値 $b$ が枝を指定する。後ろの3本は重み $4,2,1$ を持ち、入力では $x$、出力では $z$ を表す。

円環 $\mathbb{Z}/8\mathbb{Z}$ 上で、入力点 $x$ から見た出力点の変位を $d_b(x,z)=[z-x-2b]_8$ とする。$[\,\cdot\,]_8$ は $0,\ldots,7$ への剰余である。$\eta=\exp(2\pi i/16)$ を使い、任意の $b\in\{0,1\}$ と $0\le x<8$ に対して次の二次位相核を実装せよ。

$$
\lvert b,x\rangle \longmapsto
\frac1{\sqrt8}\sum_{z=0}^{7}
  \eta^{\,(-1)^b d_b(x,z)^2}\lvert b,z\rangle .
$$

枝 $b$ は保持する。枝によって変位の原点と二次位相の符号が変わり、核の入力と出力の交差項がフーリエ変換の向きを定める。

全計算基底で上式を満たし、重ね合わせには線形に作用するようにせよ。補助線は0本で、補助線の初期化と返却はともに不要である。全体位相を式どおりに固定して、ユニタリの全行列を照合する。

使用できるゲートは `H`、`Phase`、`ControlledPhase`、`CNOT`、`Toffoli`、`SWAP`。角度 $\theta$ の `Phase` は $\operatorname{diag}(1,e^{i\theta})$ で、制御付きゲートは全制御ビットが1のときに作用する。測定やリセットは使わない。
