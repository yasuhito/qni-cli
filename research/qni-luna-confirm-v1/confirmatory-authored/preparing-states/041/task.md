---
id: confirmatory-authored/preparing-states/041
title: 枝の記録を消して振幅を干渉させる
qubits: 2
available_gates:
  - CNOT(control, target)
  - H(target)
allowed_commands:
  - qni add
grading_cases:
  - id: fixed-input
    setup_commands:
      - qni state set "0.6|00> + 0.8i|11>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: true
          expected:
            - basis: "|00>"
              amplitude: {real: 0.42426406871192851, imaginary: 0.56568542494923801}
            - basis: "|10>"
              amplitude: {real: 0.42426406871192851, imaginary: -0.56568542494923801}
---

# 枝の記録を消して振幅を干渉させる

与えられる入力は \((3|00\rangle+4i|11\rangle)/5\)。右のビットを \(|0\rangle\) にそろえ、左のビットに入力の二つの係数の和と差を載せた、次の状態を準備する。

\[
\frac{(3+4i)|00\rangle+(3-4i)|10\rangle}{5\sqrt2}.
\]

ケットのビット順は左から `q0`、`q1`。`q1` は入力に含まれる記録ビットで、出力では \(|0\rangle\) にする。追加の補助ビットは使わない。全体位相は任意とし、相対位相は指定どおりにする。使用できるゲートは `CNOT`、`H`。
