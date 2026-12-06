---
id: confirmatory-authored/preparing-states/018
title: 二つの対の同時励起にだけ付く追加位相
qubits: 4
available_gates:
  - Ry(angle, target)
  - CNOT(control, target)
  - S(target)
  - ControlledPhase(angle, control, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|0000>"
          amplitude: {real: 0.7302967433402214, imaginary: 0}
        - basis: "|0011>"
          amplitude: {real: 0, imaginary: 0.5163977794943223}
        - basis: "|1100>"
          amplitude: {real: 0.3651483716701107, imaginary: 0}
        - basis: "|1111>"
          amplitude: {real: -0.22360679774997896, imaginary: 0.1290994448735806}
---

# 二つの対の同時励起にだけ付く追加位相

q0,q1 の対と q2,q3 の対は、どちらも対の内部で二ビットが一致する状態だけを持つ。
各対が 11 になる測定確率をそれぞれ 1/5、1/3 とし、二対の測定確率は独立とする。
振幅は次式のとおりにそろえる。

`(2√2|0000> + 2i|0011> + √2|1100> + i e^(iπ/3)|1111>)/√15`

入力は `|0000>`。計算基底 ket の量子ビット順は左から q0、q1、q2、q3。補助量子ビットは使用しない。
使用できるゲートは `Ry`、`CNOT`、`S`、`ControlledPhase`。一つの共通の全体位相は任意とし、各項の相対位相を保つ。
