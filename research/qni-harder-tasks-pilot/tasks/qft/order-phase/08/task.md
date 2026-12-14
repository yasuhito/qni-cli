---
id: harder-pilot/qft/order-phase/08
title: ゼロ制御QFTと枝間の定数位相
qubits: 4
available_gates:
  - X(target)
  - Ry(angle, target)
  - Rz(angle, target)
  - CZ(control, target)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
  - ControlledPhase(angle, control, target)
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
          - [1, 1, "Rz(-3*pi/8)", 1]
          - [1, 1, "X", 1]
          - [1, "X", 1, "•"]
          - [1, "•", "•", "X"]
          - [1, "X", 1, "•"]
          - [1, 1, 1, "Ry(pi/4)"]
          - [1, 1, "•", "X"]
          - [1, 1, 1, "Ry(-pi/4)"]
          - [1, 1, "P(pi/4)", "•"]
          - ["P(pi/4)", 1, 1, "•"]
          - ["X", 1, "•", 1]
          - ["P(-pi/4)", 1, 1, "•"]
          - ["X", 1, "•", 1]
          - ["Ry(pi/4)", 1, 1, 1]
          - ["X", 1, "•", 1]
          - ["Ry(-pi/4)", 1, 1, 1]
          - [1, 1, "P(pi/8)", "•"]
          - [1, "P(pi/8)", 1, "•"]
          - [1, "X", "•", 1]
          - [1, "P(-pi/8)", 1, "•"]
          - [1, "X", "•", 1]
          - ["•", 1, "P(pi/4)", 1]
          - ["•", "P(pi/4)", 1, 1]
          - [1, "X", "•", 1]
          - ["•", "P(-pi/4)", 1, 1]
          - [1, "X", "•", 1]
          - [1, "Ry(pi/4)", 1, 1]
          - [1, "X", "•", 1]
          - [1, "Ry(-pi/4)", 1, 1]
          - [1, 1, "X", 1]
---

選択値 \(c=0\) の枝で順方向QFTを行い、\(c=1\) の枝には \(c=0\) を基準として定数位相 \(-3\pi/8\) を与えてください。

量子ビットは0始まりで、物理 ket は左から \(q_0,q_1,q_2,q_3\) と並びます。選択ビット \(c\) は \(q_2\) です。整数レジスタでは \((q_1,q_0,q_3)\) の順に重み \((4,2,1)\) を与え、\(|c;x\rangle\) をその配置での基底 ket とします。各 \(x\in\{0,\ldots,7\}\) について次を実現してください。

\[
\begin{aligned}
|0;x\rangle &\longmapsto
 \frac{1}{\sqrt{8}}\sum_{y=0}^{7}
 \exp\!\left(\frac{2\pi ixy}{8}\right)|0;y\rangle,\\
|1;x\rangle &\longmapsto e^{-3\pi i/8}|1;x\rangle .
\end{aligned}
\]

許可ゲートは X、Ry、Rz、CZ、CNOT、Toffoli、ControlledPhase です。\(R_y(\theta)=\exp(-i\theta Y/2)\)、\(R_z(\theta)=\exp(-i\theta Z/2)\) とします。制御ビットは \(1\) で有効で、ControlledPhase は制御と標的がともに \(1\) の成分に \(e^{i\theta}\) を掛けます。指定の4量子ビット内のユニタリ回路を、中立回路 JSON の `operations` で提出してください。行列全体に共通の位相因子一つを許容し、枝間の位相も同じ行列照合で評価します。
