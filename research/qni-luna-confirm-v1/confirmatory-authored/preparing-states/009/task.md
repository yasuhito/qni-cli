---
id: confirmatory-authored/preparing-states/009
title: 異なる二つの局所状態の積
qubits: 2
available_gates:
  - H(target)
  - S(target)
  - T(target)
  - Ry(angle, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|00>"
          amplitude: {real: 0.6123724356957945, imaginary: 0}
        - basis: "|01>"
          amplitude: {real: 0.35355339059327373, imaginary: 0}
        - basis: "|10>"
          amplitude: {real: 0.43301270189221935, imaginary: 0.43301270189221924}
        - basis: "|11>"
          amplitude: {real: 0.25, imaginary: 0.24999999999999997}
---

# 異なる二つの局所状態の積

q0 の状態を `(|0> + e^(iπ/4)|1>)/√2` にし、q1 の状態を `(√3 |0> + |1>)/2` にする。出力はこの順で取った二状態のテンソル積とする。

入力は `|00>`。計算基底 ket の量子ビット順は左から q0、q1。補助量子ビットは使用しない。
使用できるゲートは `H`、`S`、`T`、`Ry`。一つの共通の全体位相は任意とし、各項の相対位相を保つ。
