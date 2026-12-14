---
id: harder-pilot/qft/order-phase/02
title: 反転出力に書き込むパリティ位相
qubits: 4
available_gates:
  - H(target)
  - Phase(angle, target)
  - ControlledPhase(angle, control, target)
  - CNOT(control, target)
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
          - ["•", 1, "P(pi/2)", 1]
          - ["H", 1, 1, 1]
          - [1, 1, "P(pi/4)", "•"]
          - ["P(pi/2)", 1, 1, "•"]
          - [1, 1, 1, "H"]
          - [1, "•", "P(pi/8)", 1]
          - ["P(pi/4)", "•", 1, 1]
          - [1, "•", 1, "P(pi/2)"]
          - [1, "H", 1, 1]
          - [1, "Swap", "Swap", 1]
          - ["Swap", 1, 1, "Swap"]
          - [1, "P(pi/4)", 1, 1]
          - ["P(pi/4)", 1, 1, 1]
          - ["P(-pi/2)", "•", 1, 1]
          - [1, 1, "P(3*pi/8)", "•"]
---

4量子ビットの順方向QFTの結果を桁反転し、反転後の出力桁が定める対角位相を加えてください。

ket の並びは左から \(q_0,q_1,q_2,q_3\) で、番号は0始まりです。整数レジスタの重み \((8,4,2,1)\) は、この順に \((q_1,q_3,q_0,q_2)\) に割り当てます。入力を \(|x\rangle\)、順方向QFTの和の添字を \(y=8y_0+4y_1+2y_2+y_3\) とします。出力の桁列 \(z\) は \((z_0,z_1,z_2,z_3)=(y_3,y_2,y_1,y_0)\) で、\(|z\rangle\) も同じ重みで読みます。

\[
|x\rangle \longmapsto
\frac{1}{4}\sum_{y=0}^{15}
\exp\!\left(\frac{2\pi ixy}{16}+i\phi(z)\right)|z\rangle,
\qquad
\phi(z)=\frac{\pi}{4}(z_0\mathbin{\oplus}z_2)+\frac{3\pi}{8}z_1z_3.
\]

\(\oplus\) は排他的論理和です。その値とビットの積は、位相角の式では整数として扱います。この作用は \(0\le x<16\) の各基底入力に適用します。

許可ゲートは H、Phase、ControlledPhase、CNOT、SWAP です。Phase は標的が \(1\) の成分に、ControlledPhase は制御と標的がともに \(1\) の成分に \(e^{i\theta}\) を掛けます。指定の4量子ビット内でユニタリを構成し、`operations` を持つ中立回路 JSON で提出してください。位相の自由度は行列全体に共通の因子一つです。
