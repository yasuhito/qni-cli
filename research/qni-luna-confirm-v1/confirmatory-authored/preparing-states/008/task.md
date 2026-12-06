---
id: confirmatory-authored/preparing-states/008
title: 異なる局所基底で相関を持つ二量子ビット
qubits: 2
available_gates:
  - Ry(angle, target)
  - CNOT(control, target)
  - H(target)
  - S(target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|00>"
          amplitude: {real: 0.6830127018922193, imaginary: 0}
        - basis: "|01>"
          amplitude: {real: 0, imaginary: 0.1830127018922193}
        - basis: "|10>"
          amplitude: {real: 0.1830127018922193, imaginary: 0}
        - basis: "|11>"
          amplitude: {real: 0, imaginary: 0.6830127018922193}
---

# 異なる局所基底で相関を持つ二量子ビット

`|±> = (|0> ± |1>)/√2`、`|±i> = (|0> ± i|1>)/√2` とする。q0 では実係数の基底、q1 では虚係数の基底を使って、次の状態を準備する。

`(√3/2) |+> ⊗ |+i> + (1/2) |−> ⊗ |−i>`

入力は `|00>`。計算基底 ket の量子ビット順は左から q0、q1。補助量子ビットは使用しない。
使用できるゲートは `Ry`、`CNOT`、`H`、`S`。一つの共通の全体位相は任意とし、各項の相対位相を保つ。
