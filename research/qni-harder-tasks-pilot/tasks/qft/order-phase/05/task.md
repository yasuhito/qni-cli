---
id: harder-pilot/qft/order-phase/05
title: 非線形の入力置換と置換前の位相
qubits: 4
available_gates:
  - H(target)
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
        qubits: 4
        cols:
          - ["X", 1, "•", "•"]
          - [1, 1, "Swap", "Swap"]
          - ["Swap", 1, "Swap", 1]
          - [1, 1, "P(pi/3)", 1]
          - ["P(pi/3)", 1, 1, 1]
          - ["•", 1, 1, "P(-2*pi/15)"]
          - ["•", 1, "P(-2*pi/3)", 1]
          - [1, 1, "P(pi/5)", "•"]
          - ["•", 1, 1, "P(2*pi/15)"]
          - ["•", 1, "P(2*pi/15)", 1]
          - [1, 1, "X", "•"]
          - ["•", 1, "P(-2*pi/15)", 1]
          - [1, 1, "X", "•"]
          - [1, "Swap", 1, "Swap"]
          - ["Swap", 1, "Swap", 1]
          - [1, "H", 1, 1]
          - ["•", "P(pi/2)", 1, 1]
          - ["H", 1, 1, 1]
          - [1, "P(pi/4)", "•", 1]
          - ["P(pi/2)", 1, "•", 1]
          - [1, 1, "H", 1]
          - [1, "P(pi/8)", 1, "•"]
          - ["P(pi/4)", 1, 1, "•"]
          - [1, 1, "P(pi/2)", "•"]
          - [1, 1, 1, "H"]
---

入力の4桁を参照して位相を与え、非線形の可逆置換を施した値に順方向QFTを適用するユニタリを合成してください。

量子ビットは0始まりで、ket の物理順は左から \(q_0,q_1,q_2,q_3\) です。入力の桁 \((a,b,c,d)\) はそれぞれ \((q_3,q_2,q_0,q_1)\) にあり、重みは順に \((8,4,2,1)\) です。置換後の整数 \(u\) は、上位桁から \((b,\ c\oplus(ab),\ a,\ d)\) と読んだ値です。\(\oplus\) は排他的論理和、\(ab\) と \(bc\) はビットの積です。

すべての \(a,b,c,d\in\{0,1\}\) に対して、次の作用を実現してください。\(|y\rangle\) には入力と同じ整数レジスタの重みを用います。

\[
|8a+4b+2c+d\rangle\longmapsto
\frac{\exp\!\left(i\left[\frac{\pi}{3}(a\oplus c)+\frac{\pi}{5}bc\right]\right)}{4}
\sum_{y=0}^{15}\exp\!\left(\frac{2\pi iuy}{16}\right)|y\rangle .
\]

許可ゲートは H、Phase、ControlledPhase、CNOT、Toffoli、SWAP です。制御ビットは \(1\) で有効です。Phase と ControlledPhase は有効時に標的が \(1\) の成分に \(e^{i\theta}\) を掛けます。指定の4量子ビット内のユニタリ回路を中立回路 JSON の `operations` で提出してください。入力に依存する位相を含め、行列全体に共通の位相因子一つだけを許容します。
