---
id: confirmatory-authored/basic-gates/044
title: 三つの基底成分を巡回させて位相を付ける
qubits: 3
available_gates:
  - X(target)
  - Toffoli(control1, control2, target)
  - ControlledPhase(angle, control, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: unitary
      up_to_global_phase: false
      reference_circuit:
        qubits: 3
        cols:
          - [1, "X", 1]
          - ["•", "•", "X"]
          - [1, "X", 1]
          - [1, 1, "X"]
          - ["•", "X", "•"]
          - [1, 1, "X"]
          - ["•", "P(pi/2)", 1]
---

# 三つの基底成分を巡回させて位相を付ける

先頭ビットが1の四つの計算基底成分を、次の対応で変換する。

- `|100⟩ → |101⟩`
- `|101⟩ → i|110⟩`
- `|110⟩ → |100⟩`
- `|111⟩ → i|111⟩`

先頭ビットが0の四つの基底成分は、振幅もラベルもそのまま返す。上の対応を任意の重ね合わせにも線形に適用する。

量子ビットは左から `q0`、`q1`、`q2`。補助ビットは使わない。全体位相も含めて振幅を一致させること。

使用できるゲートは `X`、`Toffoli`、`ControlledPhase`。
