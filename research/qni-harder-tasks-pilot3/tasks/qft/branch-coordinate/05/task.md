---
id: harder-pilot3/qft/branch-coordinate/05
title: 巡回群と直積群のフーリエ座標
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
              - ["•", "•", X, 1]
              - [1, H, 1, 1]
              - [1, "•", "P(pi/2)", 1]
              - [1, "•", 1, "P(pi/4)"]
              - ["•", "P(-pi/4)", 1, 1]
              - [1, 1, "P(-pi/4)", 1]
              - ["•", "•", X, 1]
              - [1, 1, "P(pi/4)", 1]
              - ["•", "•", X, 1]
              - ["•", "P(-pi/8)", 1, 1]
              - [1, 1, 1, "P(-pi/8)"]
              - ["•", "•", 1, X]
              - [1, 1, 1, "P(pi/8)"]
              - ["•", "•", 1, X]
              - [1, 1, H, 1]
              - [1, 1, "P(pi/2)", "•"]
              - ["•", 1, 1, "P(pi/2)"]
              - [1, 1, "P(pi/2)", 1]
              - ["•", 1, X, "•"]
              - [1, 1, "P(-pi/2)", 1]
              - ["•", 1, X, "•"]
              - [1, 1, 1, H]
              - [1, 1, Swap, Swap]
              - ["•", "P(-pi/4)", 1, 1]
              - [1, 1, "P(-pi/4)", 1]
              - ["•", "•", X, 1]
              - [1, 1, "P(pi/4)", 1]
              - ["•", "•", X, 1]
              - ["•", "P(-pi/8)", 1, 1]
              - [1, 1, 1, "P(-pi/8)"]
              - ["•", "•", 1, X]
              - [1, 1, 1, "P(pi/8)"]
              - ["•", "•", 1, X]
              - ["•", X, 1, "•"]
---

# 巡回群と直積群のフーリエ座標

4量子ビットで、順方向の8点フーリエ変換と、逆方向の直積フーリエ変換を枝ごとに実装せよ。番号は0から始め、ket は左から $q_0,q_1,q_2,q_3$ と読む。入力 $\lvert b,a,u\rangle$ では $q_0=b$、$q_1=a$、$(q_2,q_3)$ は重み $2,1$ の $u$ である。出力 $\lvert b,d,v\rangle$ では $q_0=b$ を保持し、$q_1=d$、$(q_2,q_3)$ の重み $2,1$ で $v$ を書く。

$\zeta=\exp(2\pi i/8)$ とし、すべての $a\in\{0,1\}$ と $0\le u<4$ に対して、以下の二つの作用を指定する。

- $b=0$ では巡回群 $\mathbb{Z}/8\mathbb{Z}$ 上の入出力ラベルを $x=4a+u$、$y=2v+d$ とし、振幅を $\zeta^{xy}/\sqrt8$ とする。
- $b=1$ では直積群 $\mathbb{Z}/4\mathbb{Z}\times\mathbb{Z}/2\mathbb{Z}$ 上の入力座標を $(u',a)$、出力の双対座標を $(v,d')$ とする。$u'=u\oplus(2a)$、$d'=d\oplus(v\bmod2)$ であり、$\oplus$ は同じ幅のビット列の排他的論理和である。逆向きの直積フーリエ位相に $\zeta^{-d'v}$ を掛け、振幅を $\zeta^{-2u'v-4ad'-d'v}/\sqrt8$ とする。

いずれの枝も出力は $d=0,1$、$v=0,\ldots,3$ にわたる $\lvert b,d,v\rangle$ の和である。入力は任意の重ね合わせとし、作用を線形に拡張する。補助線は0本で、初期化や返却が必要な補助線はない。全体位相まで式で固定し、ユニタリの全行列を照合する。

使用できるゲートは `H`、`Phase`、`ControlledPhase`、`Toffoli`、`SWAP`。角度 $\theta$ の `Phase` は $\operatorname{diag}(1,e^{i\theta})$ で、制御付きゲートは全制御ビットが1のときに作用する。測定やリセットは使わない。
