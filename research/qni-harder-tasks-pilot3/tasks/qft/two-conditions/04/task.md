---
id: harder-pilot3/qft/two-conditions/04
title: グレイ符号からのフーリエ変換
qubits: 5
available_gates:
  - H(target)
  - Toffoli(control1, control2, target)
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
          - ["•", "•", 1, 1, "X"]
          - ["•", 1, "•", 1, "X"]
          - ["•", 1, 1, "•", "X"]
          - ["•", "•", 1, "X", 1]
          - ["•", 1, "•", "X", 1]
          - ["•", "•", "X", 1, 1]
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

# グレイ符号からのフーリエ変換

5線の ket は左から0始まりの $q_0,q_1,q_2,q_3,q_4$。$q_0$ の枝の値 $b$ は出力でも保持する。データの物理的な入力ビットを $d_1,d_2,d_3,d_4$ とし、出力整数 $y$ は $q_1,q_2,q_3,q_4$ を重み $8,4,2,1$ で読んだ値とする。

枝0では入力もこの重みによる通常の二進表記とする。枝1では入力ビット列がグレイ符号であり、通常の二進桁に戻した上でフーリエ変換を行う。$\oplus$ を排他的論理和とし、フーリエ変換に渡す座標を次で定義する。

$$
u_{0,j}=d_j,\qquad u_{1,j}=\bigoplus_{k=1}^{j}d_k,\qquad
z_b(d)=\sum_{j=1}^4 2^{4-j}u_{b,j}.
$$

すべての $b$ と入力ビット列 $d$ に対して、目標は次の作用である。

$$
|b,d_1d_2d_3d_4\rangle\longmapsto
\frac{1}{4}\sum_{y=0}^{15} e^{2\pi i z_b(d)y/16}|b,y\rangle .
$$

任意の入力状態への作用はこの式の線形拡張とする。初期値の指定や返却条件が必要な補助線はない。指数の符号は両枝で正とし、全行列の照合では一つの共通の全体位相を許す。

使用できるゲートは H、ControlledPhase、SWAP、Toffoli。ControlledPhase$(\theta)$ は制御と対象がともに1なら $e^{i\theta}$ を掛ける。Toffoli は二つの制御がともに1の場合に対象を反転する。
