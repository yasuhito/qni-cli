---
id: harder-pilot3/qft/branch-coordinate/03
title: 入力の低桁が選ぶ周波数帯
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
              - [1, 1, H, 1]
              - [1, 1, "P(pi/2)", "•"]
              - ["•", 1, 1, "P(pi/2)"]
              - [1, 1, "P(pi/2)", 1]
              - ["•", 1, X, "•"]
              - [1, 1, "P(-pi/2)", 1]
              - ["•", 1, X, "•"]
              - [1, 1, 1, H]
              - [1, 1, Swap, Swap]
              - [1, "•", "P(pi/2)", 1]
              - [1, "•", 1, "P(pi/4)"]
              - ["•", "P(pi/2)", 1, 1]
              - [1, 1, "P(pi/2)", 1]
              - ["•", "•", X, 1]
              - [1, 1, "P(-pi/2)", 1]
              - ["•", "•", X, 1]
              - ["•", "P(-pi/4)", 1, 1]
              - [1, 1, 1, "P(-pi/4)"]
              - ["•", "•", 1, X]
              - [1, 1, 1, "P(pi/4)"]
              - ["•", "•", 1, X]
              - [1, "P(pi)", 1, 1]
              - ["•", "P(pi)", 1, 1]
              - ["•", "P(pi/2)", 1, 1]
              - [1, 1, 1, "P(pi/2)"]
              - ["•", "•", 1, X]
              - [1, 1, 1, "P(-pi/2)"]
              - ["•", "•", 1, X]
---

# 入力の低桁が選ぶ周波数帯

4量子ビットを使う。番号は0から始め、計算基底 ket の左端は $q_0$ とする。左から順に $q_0$ は枝ビット $b$、$q_1$ は低桁 $\ell$、$(q_2,q_3)$ は重み $2,1$ の2ビットレジスタである。入力を $\lvert b,\ell,h\rangle$ と書き、位相の計算に使う整数を $x=2h+\ell$ とする。

出力では $b,\ell$ を保ち、2ビットレジスタには周波数の低い2桁 $k$ を同じ重み $2,1$ で書く。位相に用いる3ビット周波数 $y$ の最上位桁 $d_b(\ell,k)$ は、追加の量子ビットに書き込まず、次の規則で定める。

$$
d_0(\ell,k)=\ell,\qquad d_1(\ell,k)=k\bmod 2,\qquad
y=k+4d_b(\ell,k).
$$

$\zeta=\exp(2\pi i/8)$ とする。すべての $b,\ell\in\{0,1\}$ と $0\le h<4$ に対して、次の作用を実装せよ。

$$
\lvert b,\ell,h\rangle \longmapsto
\frac12\sum_{k=0}^{3}\zeta^{(-1)^b(2h+\ell)(k+4d_b(\ell,k))}
\,\lvert b,\ell,k\rangle .
$$

フーリエの符号は $b=0$ で正、$b=1$ で負である。出力 ket は $k$ を持ち、複素振幅は最上位桁を含む $y$ で定まる。

任意の入力への作用は計算基底上の式の線形拡張とする。補助線は0本で、初期化と返却の条件はない。ユニタリの全行列を全体位相も含めて照合する。

使用できるゲートは `H`、`Phase`、`ControlledPhase`、`Toffoli`、`SWAP`。角度 $\theta$ の `Phase` は $\operatorname{diag}(1,e^{i\theta})$ で、制御付きゲートは全制御ビットが1のときに作用する。測定やリセットは使わない。
