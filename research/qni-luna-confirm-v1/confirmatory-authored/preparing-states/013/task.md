---
id: confirmatory-authored/preparing-states/013
title: 初期値が 1 の線に重ね合わせを結び付ける
qubits: 3
available_gates:
  - Ry(angle, target)
  - Rx(angle, target)
  - Toffoli(control1, control2, target)
allowed_commands:
  - qni add
grading_cases:
  - id: initial-001
    setup_commands:
      - 'qni state set "1|001>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: true
          expected:
            - basis: "|001>"
              amplitude: {real: 0.4930066485916347, imaginary: 0}
            - basis: "|011>"
              amplitude: {real: 0, imaginary: 0.5590169943749475}
            - basis: "|101>"
              amplitude: {real: 0.44095855184409843, imaginary: 0}
            - basis: "|110>"
              amplitude: {real: 0, imaginary: 0.5}
---

# 初期値が 1 の線に重ね合わせを結び付ける

固定入力は `|001>`。この入力から、次の複素振幅を持つ三量子ビット状態を準備する。

`(√35 |001> + 3i√5 |011> + 2√7 |101> + 6i |110>)/12`

式にない基底の振幅は 0 とする。計算基底 ket の量子ビット順は左から q0、q1、q2。三線とも出力の一部であり、補助量子ビットは使用しない。使用できるゲートは `Ry`、`Rx`、`Toffoli`。各項の相対位相を保てば、一つの共通の全体位相は任意とする。
