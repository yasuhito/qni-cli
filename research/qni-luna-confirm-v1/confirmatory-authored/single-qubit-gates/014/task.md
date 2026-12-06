---
id: confirmatory-authored/single-qubit-gates/014
title: X の負固有状態を借りた位相キックバック
qubits: 3
available_gates:
- CRx(angle, control, target)
allowed_commands:
- qni add
grading_cases:
- id: data-00
  setup_commands:
  - qni state set "0.7071067811865476|000> - 0.7071067811865476|001>"
  checks:
    tolerance: 1e-9
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|000>'
        amplitude:
          real: 0.7071067811865475
          imaginary: 0
      - basis: '|001>'
        amplitude:
          real: -0.7071067811865475
          imaginary: 0
- id: data-01
  setup_commands:
  - qni state set "0.7071067811865476|010> - 0.7071067811865476|011>"
  checks:
    tolerance: 1e-9
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|010>'
        amplitude:
          real: 0.5
          imaginary: -0.49999999999999994
      - basis: '|011>'
        amplitude:
          real: -0.5
          imaginary: 0.49999999999999994
- id: data-10
  setup_commands:
  - qni state set "0.7071067811865476|100> - 0.7071067811865476|101>"
  checks:
    tolerance: 1e-9
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|100>'
        amplitude:
          real: 0.35355339059327384
          imaginary: 0.6123724356957945
      - basis: '|101>'
        amplitude:
          real: -0.35355339059327384
          imaginary: -0.6123724356957945
- id: data-11
  setup_commands:
  - qni state set "0.7071067811865476|110> - 0.7071067811865476|111>"
  checks:
    tolerance: 1e-9
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|110>'
        amplitude:
          real: 0.6830127018922193
          imaginary: 0.18301270189221924
      - basis: '|111>'
        amplitude:
          real: -0.6830127018922193
          imaginary: -0.18301270189221924
---

# X の負固有状態を借りた位相キックバック

q0、q1 に任意の2線状態 |ψ> が与えられ、q2 は補助ビットとして |−> = (|0> − |1>)/√2 に初期化されています。q0 に diag(1, exp(iπ/3))、q1 に diag(1, exp(−iπ/4)) を作用させてください。出力の q2 はデータから分離した元の |−> に返します。

使用できるゲートは CRx です。制御値が 1 のときに対象線へ Rx(θ) = exp(−iθX/2) を作用させます。ket は左から q0、q1、q2 です。全体位相まで一致する回路を `operations` の JSON で提出してください。
