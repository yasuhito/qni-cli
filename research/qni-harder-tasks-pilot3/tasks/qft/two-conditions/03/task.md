---
id: harder-pilot3/qft/two-conditions/03
title: 枝ごとに異なる巡回原点
qubits: 4
available_gates:
  - H(target)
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
        qubits: 4
        cols:
          - [1, "X", 1, 1]
          - [1, 1, "X", 1]
          - [1, 1, 1, "X"]
          - ["•", "X", "•", "•"]
          - ["•", 1, "X", "•"]
          - ["•", 1, 1, "X"]
          - [1, "X", 1, 1]
          - [1, 1, "X", 1]
          - [1, 1, 1, "X"]
          - [1, "H", 1, 1]
          - [1, "P(pi/2)", "•", 1]
          - [1, "P(pi/4)", 1, "•"]
          - [1, 1, "H", 1]
          - [1, 1, "P(pi/2)", "•"]
          - [1, 1, 1, "H"]
          - [1, "Swap", 1, "Swap"]
---

# 枝ごとに異なる巡回原点

ket `|b,x>` の左端は0始まりの $q_0$ で、枝の値 $b$ を保持する。$q_1,q_2,q_3$ は順に重み $4,2,1$ の3ビット整数を表し、出力側の $y$ も同じ重みで読む。

長さ8の巡回座標で、枝0はラベル0を原点とし、枝1はラベル1を原点とする。$x$ は物理的な入力ラベル、$[x-b]_8$ は原点から測った座標の $0$ 以上 $8$ 未満の剰余である。出力の周波数には両枝で共通のラベルを使う。任意の $b\in\{0,1\}$ と $x\in\{0,\ldots,7\}$ について、次を実現せよ。

$$
|b,x\rangle\longmapsto
\frac1{\sqrt8}\sum_{y=0}^7 e^{2\pi i[x-b]_8 y/8}|b,y\rangle .
$$

入力の重ね合わせには線形に作用する。補助線はなく、固定する初期値や返却すべき補助状態もない。指数は正符号とし、全ユニタリ行列には両枝を通じて一つの全体位相を許す。

許可ゲートは H、SWAP、ControlledPhase。ControlledPhase$(\theta)$ は制御と対象がともに1のときだけ $e^{i\theta}$ を掛ける。
