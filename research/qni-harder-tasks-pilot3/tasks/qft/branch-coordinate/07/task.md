---
id: harder-pilot3/qft/branch-coordinate/07
title: 二つの座標の和を保つフーリエ変換
qubits: 5
available_gates:
  - H(target)
  - Phase(angle, target)
  - ControlledPhase(angle, control, target)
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
              - ["•", 1, "•", X, "•"]
              - ["•", "•", 1, X, 1]
              - ["•", 1, "•", 1, X]
              - [1, "P(pi)", 1, 1, 1]
              - [1, 1, "P(-pi/2)", 1, 1]
              - [1, 1, "P(pi)", "•", 1]
              - [1, "P(pi)", 1, 1, "•"]
              - [1, 1, "P(-pi/2)", 1, "•"]
              - [1, H, 1, 1, 1]
              - [1, "P(pi/2)", "•", 1, 1]
              - ["•", 1, "P(pi/2)", 1, 1]
              - [1, "P(pi/2)", 1, 1, 1]
              - ["•", X, "•", 1, 1]
              - [1, "P(-pi/2)", 1, 1, 1]
              - ["•", X, "•", 1, 1]
              - [1, 1, H, 1, 1]
              - [1, Swap, Swap, 1, 1]
              - [1, "P(pi)", 1, 1, 1]
              - [1, 1, "P(pi/2)", 1, 1]
              - [1, 1, "P(pi)", "•", 1]
              - [1, "P(pi)", 1, 1, "•"]
              - [1, 1, "P(pi/2)", 1, "•"]
              - ["•", 1, 1, "P(pi/2)", 1]
              - [1, 1, "P(pi/2)", 1, 1]
              - ["•", 1, X, "•", 1]
              - [1, 1, "P(-pi/2)", 1, 1]
              - ["•", 1, X, "•", 1]
              - ["•", 1, 1, 1, "P(pi/2)"]
              - [1, "P(pi/2)", 1, 1, 1]
              - ["•", X, 1, 1, "•"]
              - [1, "P(-pi/2)", 1, 1, 1]
              - ["•", X, 1, 1, "•"]
              - ["•", 1, 1, 1, "P(pi/4)"]
              - [1, 1, "P(pi/4)", 1, 1]
              - ["•", 1, X, 1, "•"]
              - [1, 1, "P(-pi/4)", 1, 1]
              - ["•", 1, X, 1, "•"]
              - ["•", 1, "•", 1, X]
              - ["•", "•", 1, X, 1]
              - ["•", 1, "•", X, "•"]
---

# 二つの座標の和を保つフーリエ変換

5量子ビットを使う。番号は0から始め、ket の左から $q_0,q_1,q_2,q_3,q_4$ と並べる。$q_0$ は枝ビット $b$ で、残りは二つの2ビットレジスタに分ける。各レジスタ内の左と右の重みは $2,1$ である。入力の整数の組は $(u,v)$、出力の組は $(y,z)$ と書く。

枝 $b$ において、出力は入力と同じ不変量 $t=[v+bu]_4=[z+by]_4$ を持つ点だけに現れる。フーリエ変換に入れる座標 $j$ は $j=[u-bt]_4$ とする。$[\,\cdot\,]_4$ は $0,\ldots,3$ への剰余を表す。フーリエの入力座標の原点は、枝 $b=0$ では0、枝 $b=1$ では不変量 $t$ にある。

$\omega=\exp(2\pi i/4)$ とし、すべての $b\in\{0,1\}$ と $0\le u,v<4$ に対して次を実装せよ。

$$
\lvert b,u,v\rangle\longmapsto
\frac12\sum_{y=0}^{3}\omega^{(-1)^b j y+(t+1)(y-u)}
\,\lvert b,y,[t-by]_4\rangle .
$$

$b=0$ で正向き、$b=1$ で逆向きのフーリエ位相を使う。補正項の変位は物理レジスタの整数で測った $y-u$ であり、係数 $t+1$ は同じ不変量を持つ点で一定である。

$b$ は保たれ、任意の重ね合わせにはこの作用を線形に拡張する。補助線は0本で、補助線の初期化と返却はともに不要である。全体位相を固定し、ユニタリの全行列を照合する。

使用できるゲートは `H`、`Phase`、`ControlledPhase`、`Toffoli`、`MCX`、`SWAP`。角度 $\theta$ の `Phase` は $\operatorname{diag}(1,e^{i\theta})$ で、制御付きゲートは全制御ビットが1のときに作用する。測定やリセットは使わない。
