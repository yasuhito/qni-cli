---
id: confirmatory-authored/preparing-states/049
title: 一つの励起を枝に応じて別の位置に運ぶ
qubits: 3
available_gates:
  - Ry(angle, target)
  - CSWAP(control, target1, target2)
  - Phase(angle, target)
allowed_commands:
  - qni add
grading_cases:
  - id: fixed-input
    setup_commands:
      - qni state set "1|010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: true
          expected:
            - basis: "|010>"
              amplitude: {real: 0.55470019622522915, imaginary: 0}
            - basis: "|101>"
              amplitude: {real: 0.41602514716892197, imaginary: -0.7205766921228921}
---

# 一つの励起を枝に応じて別の位置に運ぶ

入力は `|010>`。右の二線には、片方にだけ 1 がある。左端が 0 の枝ではこの 1 を中央に、左端が 1 の枝では右端に置き、次の状態を準備する。

\[
\frac{2|010\rangle+3e^{-i\pi/3}|101\rangle}{\sqrt{13}}.
\]

ケットのビット順は左から `q0`、`q1`、`q2`。補助ビットは使わない。全体位相は任意とし、相対位相は指定どおりにする。使用できるゲートは `Ry`、`CSWAP`、`Phase`。
