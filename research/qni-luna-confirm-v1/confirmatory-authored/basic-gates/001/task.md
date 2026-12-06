---
id: confirmatory-authored/basic-gates/001
title: "反転に伴う虚数位相"
qubits: 1
available_gates:
  - X(target)
  - S(target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: unitary
      up_to_global_phase: false
      reference_circuit:
        qubits: 1
        cols:
          - ["Y"]
---

1線の計算基底ビットを反転させ、入力のビット値に応じて振幅を変える回路を作ってください。

| 入力 | 出力 |
| --- | --- |
| `|0>` | `i|1>` |
| `|1>` | `−i|0>` |

この対応を線形に拡張した作用を、任意の入力に実装してください。

対象は `q0` だけです。使えるゲートは X と S（対角成分が `1, i` のゲート）です。補助ビットは使わず、全体位相まで一致させてください。
