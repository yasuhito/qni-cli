---
id: confirmatory-authored/preparing-states/045
title: 二つの印がそろう枝だけ第三ビットを落とす
qubits: 3
available_gates:
  - Ry(angle, target)
  - H(target)
  - X(target)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
allowed_commands:
  - qni add
grading_cases:
  - id: fixed-input
    setup_commands:
      - qni state set "1|011>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: true
          expected:
            - basis: "|001>"
              amplitude: {real: 0.63245553203367588, imaginary: 0}
            - basis: "|011>"
              amplitude: {real: -0.63245553203367588, imaginary: 0}
            - basis: "|101>"
              amplitude: {real: 0.31622776601683794, imaginary: 0}
            - basis: "|110>"
              amplitude: {real: -0.31622776601683794, imaginary: 0}
---

# 二つの印がそろう枝だけ第三ビットを落とす

入力は `|011>`。第三ビットは、先頭の二つがともに 1 になる枝でだけ 0 とし、それ以外の枝では 1 とする。準備する状態は

\[
\frac{2|001\rangle-2|011\rangle+|101\rangle-|110\rangle}{\sqrt{10}}.
\]

先頭の二つが \(01\) または \(11\) の枝に付く負号も保持する。

ケットのビット順は左から `q0`、`q1`、`q2`。補助ビットは使わない。全体位相は任意とし、相対位相は指定どおりにする。使用できるゲートは `Ry`、`H`、`X`、`CNOT`、`Toffoli`。
