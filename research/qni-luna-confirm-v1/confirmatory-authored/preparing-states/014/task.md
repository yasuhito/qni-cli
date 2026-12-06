---
id: confirmatory-authored/preparing-states/014
title: 相補ラベルに結び付いた直交する二状態
qubits: 3
available_gates:
  - H(target)
  - X(target)
  - CNOT(control, target)
  - Ry(angle, target)
  - CZ(control, target)
  - S(target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|010>"
          amplitude: {real: 0.6324555320336758, imaginary: 0}
        - basis: "|011>"
          amplitude: {real: 0.3162277660168379, imaginary: 0}
        - basis: "|100>"
          amplitude: {real: 0, imaginary: 0.3162277660168379}
        - basis: "|101>"
          amplitude: {real: 0, imaginary: -0.6324555320336758}
---

# 相補ラベルに結び付いた直交する二状態

q0,q1 の組 `|01>` と `|10>` に、q2 の二つの直交状態を結び付ける。
q2 の状態を `|u> = (2|0> + |1>)/√5` と `|v> = (|0> − 2|1>)/√5` とし、目標を
`(|01> ⊗ |u> + i|10> ⊗ |v>)/√2` とする。

入力は `|000>`。計算基底 ket の量子ビット順は左から q0、q1、q2。補助量子ビットは使用しない。
使用できるゲートは `H`、`X`、`CNOT`、`Ry`、`CZ`、`S`。一つの共通の全体位相は任意とし、各項の相対位相を保つ。
