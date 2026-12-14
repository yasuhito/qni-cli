---
id: harder-pilot/qft/order-phase/03
title: 選択ビットで回転方向を切り替えるQFT
qubits: 4
available_gates:
  - H(target)
  - ControlledPhase(angle, control, target)
  - SWAP(target1, target2)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
  - MCX(controls, target)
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
          - [1, 1, 1, "H"]
          - ["P(pi/2)", 1, 1, "•"]
          - ["•", "P(-pi/2)", 1, 1]
          - ["•", 1, 1, "P(-pi/2)"]
          - [1, "•", 1, "X"]
          - ["•", 1, 1, "P(pi/2)"]
          - [1, "•", 1, "X"]
          - [1, 1, "P(pi/4)", "•"]
          - [1, "P(-pi/4)", "•", 1]
          - [1, 1, "•", "P(-pi/4)"]
          - [1, "•", 1, "X"]
          - [1, 1, "•", "P(pi/4)"]
          - [1, "•", 1, "X"]
          - ["H", 1, 1, 1]
          - ["•", 1, "P(pi/2)", 1]
          - [1, "P(-pi/2)", "•", 1]
          - ["P(-pi/2)", 1, "•", 1]
          - ["X", "•", 1, 1]
          - ["P(pi/2)", 1, "•", 1]
          - ["X", "•", 1, 1]
          - [1, 1, "H", 1]
          - [1, 1, "Swap", "Swap"]
---

選択ビットの値に応じ、同じ3量子ビットのレジスタに順方向QFTまたは逆QFTを作用させてください。選択ビットを含む4量子ビット全体に対するユニタリを実装します。

量子ビット番号は0始まりで、物理 ket の左端から \(q_0,q_1,q_2,q_3\) と並べます。選択ビット \(c\) は \(q_1\) で、整数レジスタの \((q_3,q_0,q_2)\) の重みは順に \((4,2,1)\) です。\(|c;x\rangle\) はこの物理配置で、選択値が \(c\)、レジスタ値が \(x\) の基底 ket を表します。

\[
|c;x\rangle\longmapsto
\frac{1}{\sqrt{8}}\sum_{y=0}^{7}\exp\!\left(
\frac{2\pi i\,(-1)^cxy}{8}\right)|c;y\rangle
\qquad(c\in\{0,1\},\ 0\le x<8).
\]

使用できるゲートは H、ControlledPhase、SWAP、CNOT、Toffoli、MCX です。制御付きゲートはすべての制御ビットが \(1\) の成分で作用します。ControlledPhase が非自明な位相 \(e^{i\theta}\) を掛けるのは、その成分の標的ビットも \(1\) のときです。指定の4量子ビット内の操作を中立回路 JSON の `operations` に並べて提出してください。選択値の重ね合わせも含め、行列全体に対して共通の位相因子一つを許容します。
