---
id: harder-pilot3/qft/two-conditions/02
title: 周波数のビット順を選ぶ変換
qubits: 5
available_gates:
  - H(target)
  - CNOT(control, target)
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
          - ["X", 1, 1, 1, 1]
          - ["•", "Swap", 1, 1, "Swap"]
          - ["•", 1, "Swap", "Swap", 1]
          - ["X", 1, 1, 1, 1]
---

# 周波数のビット順を選ぶ変換

番号0から4までの5本を ket の左から `q0,q1,q2,q3,q4` と並べる。枝 $b$ は $q_0$ に置き、データは残りの4本に重み $8,4,2,1$ の順で保持する。$|b,x\rangle$ と $|b,y\rangle$ の整数はこの重みで読む。

$y$ の4桁のビット列を反転した整数を $R(y)$ とする。例えば $R(3)=12$ である。枝0は出力ラベル $y$ をそのまま周波数とし、枝1では同じラベルを反転して周波数として読む。この違いを使って、全計算基底で次の変換を実現せよ。

$$
\nu_0(y)=y,\qquad \nu_1(y)=R(y),\qquad
|b,x\rangle\longmapsto
\frac{1}{4}\sum_{y=0}^{15} e^{2\pi i x\nu_b(y)/16}|b,y\rangle.
$$

どちらの枝も指数の符号は正で、入力は全5本の任意の状態とする。補助量子ビットは使わないため、その初期化と返却は不要である。行列の全成分を比較し、両枝に共通の全体位相一つを許す。

使用できるゲートは H、ControlledPhase、SWAP、CNOT、Toffoli。ControlledPhase$(\theta)$ は制御と対象がともに1の成分に $e^{i\theta}$ を掛ける。CNOT と Toffoli はすべての制御が1のとき対象を反転する。
