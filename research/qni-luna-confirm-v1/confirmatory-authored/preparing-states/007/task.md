---
id: confirmatory-authored/preparing-states/007
title: 二つのレジスターをまたぐ位相付き交換
qubits: 5
available_gates:
  - Ry(angle, target)
  - H(target)
  - Z(target)
  - CNOT(control, target)
  - X(target)
  - CSWAP(control, target1, target2)
  - T(target)
  - ControlledPhase(angle, control, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|00010>"
          amplitude: {real: 0.5477225575051661, imaginary: 0}
        - basis: "|01110>"
          amplitude: {real: -0.5477225575051661, imaginary: 0}
        - basis: "|11000>"
          amplitude: {real: 0.31622776601683794, imaginary: 0.3162277660168379}
        - basis: "|11011>"
          amplitude: {real: 0.3162277660168379, imaginary: -0.31622776601683794}
---

# 二つのレジスターをまたぐ位相付き交換

二量子ビットのレジスター A を q1,q2、B を q3,q4 とする。各レジスター内もこの順で読む。
`|Bminus> = (|00> − |11>)/√2`、`|Bi> = (|00> − i|11>)/√2` と定義する。
準備する状態は次の二項の和。

- `√(3/5) |0> ⊗ |Bminus>_A ⊗ |10>_B`
- `e^(iπ/4) √(2/5) |1> ⊗ |10>_A ⊗ |Bi>_B`

各項の先頭は q0 で、二項間の相対位相にも従う。

入力は `|00000>`。計算基底 ket の量子ビット順は左から q0、q1、q2、q3、q4。補助量子ビットは使用しない。
使用できるゲートは `Ry`、`H`、`Z`、`CNOT`、`X`、`CSWAP`、`T`、`ControlledPhase`。一つの共通の全体位相は任意とし、各項の相対位相を保つ。
