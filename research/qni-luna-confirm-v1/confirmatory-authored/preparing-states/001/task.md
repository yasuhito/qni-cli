---
id: confirmatory-authored/preparing-states/001
title: 虚数位相を持つ一量子ビット
qubits: 1
available_gates:
  - Ry(angle, target)
  - S(target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|0>"
          amplitude: {real: 0.9428090415820635, imaginary: 0}
        - basis: "|1>"
          amplitude: {real: 0, imaginary: 0.3333333333333333}
---

# 虚数位相を持つ一量子ビット

1 の測定確率が 1/9 で、`|1>` が `|0>` より π/2 進んだ状態を準備する。目標状態は
`(2√2 |0> + i |1>)/3`。

入力は `|0>`。計算基底 ket の量子ビット順は左から q0。補助量子ビットは使用しない。
使用できるゲートは `Ry`、`S`。一つの共通の全体位相は任意とし、各項の相対位相を保つ。
