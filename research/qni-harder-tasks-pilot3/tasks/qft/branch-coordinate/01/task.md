---
id: harder-pilot3/qft/branch-coordinate/01
title: 出力座標のアフィン変換と周波数勾配
qubits: 4
available_gates:
  - H(target)
  - Phase(angle, target)
  - ControlledPhase(angle, control, target)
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
              - ["•", 1, "P(pi)", 1]
              - ["•", 1, 1, "P(-pi/2)"]
              - ["•", X, 1, "•"]
              - [1, H, 1, 1]
              - [1, "P(pi/2)", "•", 1]
              - [1, "P(pi/4)", 1, "•"]
              - [1, 1, H, 1]
              - [1, 1, "P(pi/2)", "•"]
              - [1, 1, 1, H]
              - [1, Swap, 1, Swap]
              - [1, 1, "P(pi)", 1]
              - [1, 1, 1, "P(pi/2)"]
              - ["•", "P(pi)", 1, 1]
              - ["•", 1, "P(pi/2)", 1]
              - ["•", 1, 1, "P(pi/4)"]
---

# 出力座標のアフィン変換と周波数勾配

4量子ビットを使う。番号は0から始め、計算基底 ket は左から $q_0,q_1,q_2,q_3$ の順とする。$q_0$ は枝ラベル $b$ を表し、$(q_1,q_2,q_3)$ は左から重み $4,2,1$ を持つ。任意の $b\in\{0,1\}$ と $0\le x<8$ が入力 $\lvert b,x\rangle$ を指定する。

出力では、和に使う周波数 $y$ を物理レジスタに書く際に、枝ごとに目盛りと原点を変える。書き込む整数は
$$
z_b(y)=[(1+2b)y+2b]_8
$$
とする。$[\,\cdot\,]_8$ は $0,\ldots,7$ への剰余を表す。出力の枝ラベルは $b$ のままで、$z_b(y)$ は入力の $x$ と同じ重みで符号化する。

$\zeta=\exp(2\pi i/8)$ とし、次の作用を実装せよ。

$$
\lvert b,x\rangle \longmapsto
\frac{1}{\sqrt8}\sum_{y=0}^{7}
  \zeta^{(-1)^bxy+(2+b)z_b(y)}\,
  \lvert b,z_b(y)\rangle .
$$

フーリエ項の符号は $b=0$ で正、$b=1$ で負である。位相の第2項には、読み替え後の整数を用いる。

全計算基底でこの作用を指定し、重ね合わせには線形に拡張する。補助線は0本で、補助線の初期化と返却はともに不要である。全体位相も式の値に固定し、ユニタリの全行列を照合する。

使用できるゲートは `H`、`Phase`、`ControlledPhase`、`Toffoli`、`SWAP`。角度 $\theta$ の `Phase` は $\operatorname{diag}(1,e^{i\theta})$ で、制御付きゲートは全制御ビットが1のときに作用する。測定やリセットは使わない。
