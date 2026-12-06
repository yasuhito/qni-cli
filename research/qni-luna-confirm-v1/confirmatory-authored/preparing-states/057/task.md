---
id: confirmatory-authored/preparing-states/057
title: 位相差に応じて左の出力を干渉させる
qubits: 2
available_gates:
  - H(target)
  - Ry(angle, target)
  - ControlledPhase(angle, control, target)
allowed_commands:
  - qni add
grading_cases:
  - id: fixed-input
    setup_commands:
      - qni state set "1|10>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: true
          expected:
            - basis: "|01>"
              amplitude: {real: 0.079056941504209458, imaginary: -0.13693063937629152}
            - basis: "|10>"
              amplitude: {real: 0.94868329805051377, imaginary: 0}
            - basis: "|11>"
              amplitude: {real: 0.23717082451262844, imaginary: 0.13693063937629152}
---

# 位相差に応じて左の出力を干渉させる

入力は `|10>`。\(z=e^{i\pi/3}\) と置く。左が 0、右が 0 の成分を打ち消し、右が 1 の二成分には異なる複素係数を持たせる。準備する状態は

\[
\frac{6|10\rangle+(1-z)|01\rangle+(1+z)|11\rangle}{2\sqrt{10}}.
\]

ケットのビット順は左から `q0`、`q1`。補助ビットは使わない。全体位相は任意とし、相対位相は指定どおりにする。使用できるゲートは `H`、`Ry`、`ControlledPhase`。
