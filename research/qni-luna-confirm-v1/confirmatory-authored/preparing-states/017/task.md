---
id: confirmatory-authored/preparing-states/017
title: 三線に共有された負の相対符号
qubits: 3
available_gates:
  - H(target)
  - Z(target)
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
          amplitude: {real: 0.7071067811865475, imaginary: 0}
        - basis: "|111>"
          amplitude: {real: -0.7071067811865475, imaginary: 0}
---

# 三線に共有された負の相対符号

三線すべてが 0 の成分と、三線すべてが 1 の成分を同じ重みで持たせる。振幅は二成分で逆符号とし、`(|000> − |111>)/√2` を準備する。

入力は `|000>`。計算基底 ket の量子ビット順は左から q0、q1、q2。補助量子ビットは使用しない。
使用できるゲートは `H`、`Z`、`CNOT`。一つの共通の全体位相は任意とし、各項の相対位相を保つ。
