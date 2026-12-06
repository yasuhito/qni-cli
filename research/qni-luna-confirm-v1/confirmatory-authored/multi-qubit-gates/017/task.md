---
id: confirmatory-authored/multi-qubit-gates/017
title: 転送先でデータの基底を切り替える
qubits: 3
available_gates:
  - CSWAP(control, target1, target2)
  - CNOT(control, target)
  - CH(control, target)
allowed_commands:
  - qni add
grading_cases:
  - id: basis-000
    setup_commands:
      - qni state set "1|000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|000>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-010
    setup_commands:
      - qni state set "1|010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|010>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-100
    setup_commands:
      - qni state set "1|100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|100>"
              amplitude: {real: 0.5, imaginary: 0}
            - basis: "|101>"
              amplitude: {real: 0.5, imaginary: 0}
            - basis: "|110>"
              amplitude: {real: -0.5, imaginary: 0}
            - basis: "|111>"
              amplitude: {real: -0.5, imaginary: 0}
  - id: basis-110
    setup_commands:
      - qni state set "1|110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|100>"
              amplitude: {real: 0.5, imaginary: 0}
            - basis: "|101>"
              amplitude: {real: -0.5, imaginary: 0}
            - basis: "|110>"
              amplitude: {real: -0.5, imaginary: 0}
            - basis: "|111>"
              amplitude: {real: 0.5, imaginary: 0}
---

量子ビットは左から `q0`、`q1`、`q2` の順です。`q0` は転送を選ぶ線、`q1` はデータの入力線、`q2` は $|0\rangle$ で始める転送先です。`q0` と `q1` には、もつれを含めて任意の状態を入力できます。

任意の1量子ビット状態 $|\psi\rangle$ に対し、次の写像を線形に適用してください。$|-\rangle=(|0\rangle-|1\rangle)/\sqrt{2}$ で、$H$ はアダマールゲートです。

$$
\begin{aligned}
|0\rangle|\psi\rangle|0\rangle &\longmapsto |0\rangle|\psi\rangle|0\rangle, \\
|1\rangle|\psi\rangle|0\rangle &\longmapsto |1\rangle|-\rangle(H|\psi\rangle).
\end{aligned}
$$

転送する枝では、データは `q2` に移り、空いた `q1` に $|-\rangle$ が残ります。使えるゲートは `CSWAP`、`CNOT`、`CH` です。追加の補助量子ビットは使いません。枝の間の相対位相と回路全体に共通の位相も含め、式のとおりに変換してください。
