---
id: confirmatory-authored/preparing-states/053
title: 全体位相を指定したマイナス状態
qubits: 1
available_gates:
  - H(target)
  - S(target)
allowed_commands:
  - qni add
grading_cases:
  - id: fixed-input
    setup_commands:
      - qni state set "1|1>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0>"
              amplitude: {real: 0, imaginary: 0.70710678118654746}
            - basis: "|1>"
              amplitude: {real: 0, imaginary: -0.70710678118654746}
---

# 全体位相を指定したマイナス状態

与えられる入力は `|1>`。出力を \(i(|0\rangle-|1\rangle)/\sqrt2\) にする。\(|0\rangle\) と \(|1\rangle\) の係数はそれぞれ \(+i/\sqrt2\) と \(-i/\sqrt2\) である。

左端が `q0`。補助ビットは使わない。全体位相も指定どおりにする。使用できるゲートは `H`、`S`。
