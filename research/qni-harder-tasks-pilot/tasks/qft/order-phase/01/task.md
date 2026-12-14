---
id: harder-pilot/qft/order-phase/01
title: 反転した入力桁の逆フーリエ変換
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
          - [1, "Swap", "Swap", 1]
          - ["Swap", 1, 1, "Swap"]
          - [1, 1, "H", 1]
          - ["•", 1, "P(-pi/2)", 1]
          - [1, 1, "P(-pi/4)", "•"]
          - [1, "•", "P(-pi/8)", 1]
          - ["H", 1, 1, 1]
          - ["P(-pi/2)", 1, 1, "•"]
          - ["P(-pi/4)", "•", 1, 1]
          - [1, 1, 1, "H"]
          - [1, "•", 1, "P(-pi/2)"]
          - [1, "H", 1, 1]
          - [1, "Swap", "Swap", 1]
          - ["Swap", 1, 1, "Swap"]
---

4量子ビットで、入力の二進桁を反転してから逆量子フーリエ変換を施すユニタリを合成してください。

量子ビット番号は0始まりで、ket は左から \(q_0,q_1,q_2,q_3\) です。整数レジスタでは \((q_2,q_0,q_3,q_1)\) に順に重み \((8,4,2,1)\) を割り当てます。\(x=8a+4b+2c+d\) に対し、桁反転を \(r(x)=8d+4c+2b+a\) と定義します。

すべての \(x\in\{0,\ldots,15\}\) に対し、同じ整数レジスタ上で次の作用を実現してください。

\[
|x\rangle\longmapsto
\frac{1}{4}\sum_{y=0}^{15}
\exp\!\left(-\frac{2\pi i\,r(x)y}{16}\right)|y\rangle.
\]

使用できるゲートは H、ControlledPhase、SWAP です。ControlledPhase は制御と標的がともに \(1\) の成分に \(e^{i\theta}\) を掛けます。指定の4量子ビットだけを使うユニタリ回路を、操作列を `operations` に持つ中立回路 JSON で提出してください。行列全体に共通の位相因子一つを許容し、すべての行列要素をその同じ因子で照合します。
