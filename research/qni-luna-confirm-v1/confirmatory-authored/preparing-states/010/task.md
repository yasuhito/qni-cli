---
id: confirmatory-authored/preparing-states/010
title: 和と差を別々の出力に持つ干渉状態
qubits: 2
available_gates:
  - H(target)
  - Rx(angle, target)
  - CH(control, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|00>"
          amplitude: {real: 0.6035533905932737, imaginary: -0.25}
        - basis: "|01>"
          amplitude: {real: 0.25, imaginary: -0.10355339059327373}
        - basis: "|10>"
          amplitude: {real: 0.10355339059327373, imaginary: 0.25}
        - basis: "|11>"
          amplitude: {real: -0.25, imaginary: -0.6035533905932737}
---

# 和と差を別々の出力に持つ干渉状態

q1 の一量子ビット状態を `|u> = (|0> − i|1>)/√2`、
`|v> = ((1−i)|0> + (1+i)|1>)/2` と定義する。
q0 が 0 の成分に二状態の和、q0 が 1 の成分に差を持つ、次の状態を準備する。

`(|0> ⊗ (|u> + |v>) + |1> ⊗ (|u> − |v>))/2`

入力は `|00>`。計算基底 ket の量子ビット順は左から q0、q1。補助量子ビットは使用しない。
使用できるゲートは `H`、`Rx`、`CH`。一つの共通の全体位相は任意とし、各項の相対位相を保つ。
