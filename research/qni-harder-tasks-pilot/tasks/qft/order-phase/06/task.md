---
id: harder-pilot/qft/order-phase/06
title: 逆フーリエ出力の文字位相と三次位相
qubits: 3
available_gates:
  - H(target)
  - X(target)
  - Phase(angle, target)
  - ControlledPhase(angle, control, target)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
  - SWAP(target1, target2)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: unitary
      up_to_global_phase: true
      reference_circuit:
        qubits: 3
        cols:
          - ["Swap", "Swap", 1]
          - [1, "H", 1]
          - [1, "P(-pi/2)", "•"]
          - [1, 1, "H"]
          - ["•", "P(-pi/4)", 1]
          - ["•", 1, "P(-pi/2)"]
          - ["H", 1, 1]
          - ["P(pi)", 1, 1]
          - [1, 1, "P(3*pi/2)"]
          - [1, "P(3*pi/4)", 1]
          - ["P(pi/28)", 1, 1]
          - [1, 1, "P(pi/28)"]
          - [1, "P(pi/28)", 1]
          - ["•", 1, "X"]
          - [1, 1, "P(-pi/28)"]
          - ["•", 1, "X"]
          - ["•", "X", 1]
          - [1, "P(-pi/28)", 1]
          - ["•", "X", 1]
          - [1, "X", "•"]
          - [1, "P(-pi/28)", 1]
          - [1, "X", "•"]
          - ["•", "X", 1]
          - [1, "X", "•"]
          - [1, "P(pi/28)", 1]
          - [1, "X", "•"]
          - ["•", "X", 1]
---

3量子ビットの逆QFTに、出力の整数値と3桁の積で決まる位相を組み合わせてください。

量子ビット番号は0始まりで、ket の左から \(q_0,q_1,q_2\) です。整数レジスタでは \((q_0,q_2,q_1)\) の順に重み \((4,2,1)\) を与えます。出力ラベル \(y=4y_0+2y_1+y_2\) の \(y_0,y_1,y_2\) は、それぞれ重み \(4,2,1\) のビットです。

基底入力 \(x=0,\ldots,7\) について、次のユニタリを実現してください。

\[
|x\rangle\longmapsto
\frac{1}{\sqrt{8}}\sum_{y=0}^{7}
\exp\!\left(-\frac{2\pi ixy}{8}
             +\frac{2\pi i\,3y}{8}
             +\frac{i\pi}{7}y_0y_1y_2\right)|y\rangle .
\]

許可ゲートは H、X、Phase、ControlledPhase、CNOT、Toffoli、SWAP です。制御はビット値 \(1\) で有効になり、各位相ゲートは有効時に標的が \(1\) の成分に \(e^{i\theta}\) を掛けます。指定の3量子ビット内の操作を、中立回路 JSON の `operations` に並べて提出してください。全ユニタリの照合で許容する位相自由度は行列に共通の因子一つです。
