---
id: harder-pilot/qft/order-phase/07
title: 巡回シフト入力とフィードバック出力置換
qubits: 4
available_gates:
  - H(target)
  - X(target)
  - Phase(angle, target)
  - ControlledPhase(angle, control, target)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
  - MCX(controls, target)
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
          - ["Swap", 1, "Swap", 1]
          - [1, "Swap", 1, "Swap"]
          - [1, 1, "H", 1]
          - [1, "•", "P(pi/2)", 1]
          - [1, "H", 1, 1]
          - [1, 1, "P(pi/4)", "•"]
          - [1, "P(pi/2)", 1, "•"]
          - [1, 1, 1, "H"]
          - ["•", 1, "P(pi/8)", 1]
          - ["•", "P(pi/4)", 1, 1]
          - ["•", 1, 1, "P(pi/2)"]
          - ["H", 1, 1, 1]
          - ["P(pi)", 1, 1, 1]
          - [1, 1, 1, "P(pi/2)"]
          - [1, "P(5*pi/4)", 1, 1]
          - [1, 1, "P(5*pi/8)", 1]
          - ["X", 1, 1, 1]
          - [1, 1, 1, "X"]
          - [1, "X", 1, 1]
          - ["X", "•", 1, "•"]
          - [1, "X", 1, 1]
          - [1, 1, 1, "X"]
          - ["Swap", 1, "Swap", 1]
          - ["Swap", "Swap", 1, 1]
          - ["Swap", 1, 1, "Swap"]
---

4量子ビットの入力整数を \(5\) だけ巡回シフトし、順方向QFTの出力を可逆なフィードバック規則で配置してください。

量子ビット番号は0始まりです。物理 ket の左端から \(q_0,q_1,q_2,q_3\) と番号を付けます。レジスタを \((q_0,q_3,q_1,q_2)\) の順に読み、重みを \((8,4,2,1)\) とします。QFTの和の添字 \(y\) の二進桁を重い順に \((a,b,c,d)\) とし、\(G(y)\) の桁列は \((b,c,d,a\oplus(b\lor c))\) と定めます。ここで \(\lor\) は論理和、\(\oplus\) は排他的論理和です。

\[
|x\rangle\longmapsto
\frac{1}{4}\sum_{y=0}^{15}
\exp\!\left(\frac{2\pi i\,((x+5)\bmod 16)y}{16}\right)|G(y)\rangle
\qquad(0\le x<16).
\]

使用できるゲートは H、X、Phase、ControlledPhase、CNOT、Toffoli、MCX、SWAP です。制御はすべての制御ビットが \(1\) のときに有効です。Phase と ControlledPhase は有効時に標的が \(1\) の成分に \(e^{i\theta}\) を掛けます。指定の4量子ビットだけでユニタリ回路を構成し、中立回路 JSON の `operations` で提出してください。照合では行列全体に共通する位相因子一つを許容します。
