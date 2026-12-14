---
id: harder-pilot3/qft/branch-coordinate/02
title: 二つの入力ラベルで決まる原点と二次位相
qubits: 5
available_gates:
  - H(target)
  - Phase(angle, target)
  - ControlledPhase(angle, control, target)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
  - MCX(controls, target)
  - SWAP(target1, target2)
allowed_commands:
  - qni add
grading_cases:
  - id: full-matrix
    setup_commands:
      - "qni state set '|00000>'"
    checks:
      tolerance: 1e-9
      items:
        - type: unitary
          up_to_global_phase: false
          reference_circuit:
            qubits: 5
            cols:
              - [1, "•", 1, X, 1]
              - [1, "•", X, "•", 1]
              - ["•", 1, 1, 1, X]
              - ["•", 1, 1, X, "•"]
              - ["•", 1, X, "•", "•"]
              - ["•", "•", 1, 1, X]
              - ["•", "•", 1, X, "•"]
              - ["•", "•", X, "•", "•"]
              - [1, 1, 1, "P(pi)", 1]
              - [1, 1, 1, 1, "P(pi/4)"]
              - [1, 1, 1, "•", "P(pi)"]
              - ["•", "P(pi/2)", 1, 1, 1]
              - [1, 1, 1, "P(pi/2)", 1]
              - ["•", "•", 1, X, 1]
              - [1, 1, 1, "P(-pi/2)", 1]
              - ["•", "•", 1, X, 1]
              - ["•", "P(pi/4)", 1, 1, 1]
              - [1, 1, 1, 1, "P(pi/4)"]
              - ["•", "•", 1, 1, X]
              - [1, 1, 1, 1, "P(-pi/4)"]
              - ["•", "•", 1, 1, X]
              - [1, 1, H, 1, 1]
              - [1, 1, "P(pi/2)", "•", 1]
              - ["•", 1, 1, "P(pi/2)", 1]
              - [1, 1, "P(pi/2)", 1, 1]
              - ["•", 1, X, "•", 1]
              - [1, 1, "P(-pi/2)", 1, 1]
              - ["•", 1, X, "•", 1]
              - [1, 1, "P(pi/4)", 1, "•"]
              - ["•", 1, 1, 1, "P(-pi/4)"]
              - [1, 1, "P(-pi/4)", 1, 1]
              - ["•", 1, X, 1, "•"]
              - [1, 1, "P(pi/4)", 1, 1]
              - ["•", 1, X, 1, "•"]
              - [1, 1, 1, H, 1]
              - [1, 1, 1, "P(pi/2)", "•"]
              - ["•", 1, 1, 1, "P(pi/2)"]
              - [1, 1, 1, "P(pi/2)", 1]
              - ["•", 1, 1, X, "•"]
              - [1, 1, 1, "P(-pi/2)", 1]
              - ["•", 1, 1, X, "•"]
              - [1, 1, 1, 1, H]
              - [1, 1, Swap, 1, Swap]
---

# 二つの入力ラベルで決まる原点と二次位相

5量子ビットを使い、番号は0から始める。計算基底 ket は左端から $q_0,q_1,q_2,q_3,q_4$ の順である。$q_0=b$ が枝を、$q_1=r$ が原点の選択に使うビットを表す。残る $(q_2,q_3,q_4)$ の重みは $4,2,1$ で、入力整数 $x$ と出力整数 $y$ をこの順で符号化する。

枝ごとの原点 $o_b(r)$ と、入力の局所座標 $t$ を次で定める。

$$
o_0(r)=2r,\qquad o_1(r)=1+3r,\qquad
t=[x-o_b(r)]_8 .
$$

ここで $[\,\cdot\,]_8$ は $0,\ldots,7$ への剰余を表す。$\zeta=\exp(2\pi i/8)$ とする。すべての $b,r\in\{0,1\}$ と $0\le x<8$ に対し、次の変換を実装せよ。

$$
\lvert b,r,x\rangle \longmapsto
\frac{1}{\sqrt8}\sum_{y=0}^{7}
  \zeta^{\,(-1)^bty+t^2+2brt}\lvert b,r,y\rangle .
$$

$b,r$ は出力でも保持する。フーリエ項の符号は $b=0$ で正、$b=1$ で負とし、二次位相と $b,r$ の両方に依存する位相も同じ局所座標 $t$ で評価する。

任意の重ね合わせに対する作用は、この式の線形拡張とする。補助線は0本で、初期化や返却が必要な補助線はない。全行列を照合し、式に示す全体位相を固定する。

使用できるゲートは `H`、`Phase`、`ControlledPhase`、`CNOT`、`Toffoli`、`MCX`、`SWAP`。角度 $\theta$ の `Phase` は $\operatorname{diag}(1,e^{i\theta})$ で、制御付きゲートは全制御ビットが1のときに作用する。測定やリセットは使わない。
