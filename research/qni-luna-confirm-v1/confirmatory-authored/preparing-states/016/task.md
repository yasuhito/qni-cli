---
id: confirmatory-authored/preparing-states/016
title: 隣り合う二組の同時反転が重なった状態
qubits: 3
available_gates:
  - Rx(angle, target)
  - CNOT(control, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|000>"
          amplitude: {real: 0.7745966692414833, imaginary: 0}
        - basis: "|011>"
          amplitude: {real: 0, imaginary: -0.4472135954999579}
        - basis: "|101>"
          amplitude: {real: -0.22360679774997896, imaginary: 0}
        - basis: "|110>"
          amplitude: {real: 0, imaginary: -0.38729833462074165}
---

# 隣り合う二組の同時反転が重なった状態

`A = X⊗X⊗I`、`B = I⊗X⊗X` とする。テンソル積の各 I は一線の恒等演算子。A は q0,q1 を、B は q1,q2 を同時に反転する。式中で A、B と足し合わせる I は三線の恒等演算子。
a=2/√5、b=1/√5、c=√3/2、d=1/2 とし、
`(c I − i d B)(a I − i b A)|000>` を準備する。
展開すると `ac|000> − ibc|110> − iad|011> − bd|101>` になる。

入力は `|000>`。計算基底 ket の量子ビット順は左から q0、q1、q2。補助量子ビットは使用しない。
使用できるゲートは `Rx`、`CNOT`。一つの共通の全体位相は任意とし、各項の相対位相を保つ。
