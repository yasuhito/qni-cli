---
id: confirmatory-authored/basic-gates/039
title: "両端の基底ラベルだけに付く負号"
qubits: 4
available_gates:
  - X(target)
  - H(target)
  - CNOT(control, target)
  - MCX(controls, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: unitary
      up_to_global_phase: false
      reference_circuit:
        qubits: 4
        cols:
          - ["•", "•", "•", "Z"]
          - ["X", 1, 1, 1]
          - [1, "X", 1, 1]
          - [1, 1, "X", 1]
          - [1, 1, 1, "X"]
          - ["•", "•", "•", "Z"]
          - [1, 1, 1, "X"]
          - [1, 1, "X", 1]
          - [1, "X", 1, 1]
          - ["X", 1, 1, 1]
---

# 両端の基底ラベルだけに付く負号

四量子ビットの状態について、`|0000⟩` と `|1111⟩` の振幅だけに `−1` を掛ける。残る十四個の基底成分は振幅もラベルも保存する。たとえば両端成分の重ね合わせとそれ以外の成分が混在していても、この係数を成分ごとに適用する。

量子ビットは `q0`、`q1`、`q2`、`q3` の順で、ket の左端が `q0`。 補助ビットは使わない。全体位相も含めて振幅を一致させること。

使用できるゲートは `X`、`H`、`CNOT`、`MCX`。
