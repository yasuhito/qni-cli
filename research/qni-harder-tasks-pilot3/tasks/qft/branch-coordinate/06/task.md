---
id: harder-pilot3/qft/branch-coordinate/06
title: 周波数で付け替わる枝ラベルと半刻み位相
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
              - [1, H, 1, 1]
              - [1, "P(pi/2)", "•", 1]
              - ["•", 1, "P(pi/2)", 1]
              - [1, "P(pi/2)", 1, 1]
              - ["•", X, "•", 1]
              - [1, "P(-pi/2)", 1, 1]
              - ["•", X, "•", 1]
              - [1, "P(pi/4)", 1, "•"]
              - ["•", 1, 1, "P(-pi/4)"]
              - [1, "P(-pi/4)", 1, 1]
              - ["•", X, 1, "•"]
              - [1, "P(pi/4)", 1, 1]
              - ["•", X, 1, "•"]
              - [1, 1, H, 1]
              - [1, 1, "P(pi/2)", "•"]
              - ["•", 1, 1, "P(pi/2)"]
              - [1, 1, "P(pi/2)", 1]
              - ["•", 1, X, "•"]
              - [1, 1, "P(-pi/2)", 1]
              - ["•", 1, X, "•"]
              - [1, 1, 1, H]
              - [1, Swap, 1, Swap]
              - [X, "•", 1, "•"]
              - ["P(pi/8)", 1, 1, 1]
              - ["•", "P(pi)", 1, 1]
              - ["•", 1, "P(pi/2)", 1]
              - ["•", 1, 1, "P(pi/4)"]
---

# 周波数で付け替わる枝ラベルと半刻み位相

4量子ビットで、周波数に応じてフーリエ変換の枝ラベルを書き換えるユニタリを実装せよ。番号は0から始め、ket は左から $q_0,q_1,q_2,q_3$ と読む。入力の $q_0$ は枝 $b$、出力の $q_0$ は新しいラベル $c$ である。$(q_1,q_2,q_3)$ は重み $4,2,1$ で、入力整数 $x$ と出力周波数 $z$ を表す。

$z=4z_2+2z_1+z_0$ と書くとき、新しいラベルを $c_b(z)=b\oplus (z_2z_0)$ とする。$\oplus$ は1ビットの排他的論理和である。位相の補正には、新しいラベルで選んだ半刻みの値 $c_b(z)(z+\tfrac12)$ を使う。$\zeta=\exp(2\pi i/8)$、$\eta=\exp(2\pi i/16)$ とすると、求める作用は次のとおりである。

$$
\lvert b,x\rangle \longmapsto
\frac1{\sqrt8}\sum_{z=0}^{7}
  \zeta^{(-1)^b xz}\eta^{\,c_b(z)(2z+1)}\,\lvert c_b(z),z\rangle .
$$

フーリエの向きは入力の $b=0$ で正、$b=1$ で負とする。

すべての $b\in\{0,1\}$ と $0\le x<8$ にこの式を適用し、任意の重ね合わせには線形に拡張する。補助線は使わず、初期化や返却の対象となる補助線は0本である。全体位相も指定値に固定し、ユニタリの全行列を照合する。

使用できるゲートは `H`、`Phase`、`ControlledPhase`、`CNOT`、`Toffoli`、`SWAP`。角度 $\theta$ の `Phase` は $\operatorname{diag}(1,e^{i\theta})$ で、制御付きゲートは全制御ビットが1のときに作用する。測定やリセットは使わない。
