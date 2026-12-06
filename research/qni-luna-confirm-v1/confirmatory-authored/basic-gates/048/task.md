---
id: confirmatory-authored/basic-gates/048
title: "三線の二成分だけを符号付きで交換"
qubits: 3
available_gates:
  - X(target)
  - H(target)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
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
          - ["•", "•", "Z"]
          - ["X", 1, 1]
          - ["•", "X", "•"]
          - ["X", 1, 1]
          - ["X", "•", "•"]
          - ["X", 1, 1]
          - ["•", "X", "•"]
          - ["X", 1, 1]
---

# 三線の二成分だけを符号付きで交換

三線の計算基底のうち、`|001⟩` を `|111⟩` に、`|111⟩` を `−|001⟩` に送る。他の六つの基底ラベルとその振幅は保存する。この対応を任意の入力へ線形に適用する。

量子ビットは `q0`、`q1`、`q2` の順で、ket の左端が `q0`。 補助ビットは使わない。全体位相も含めて振幅を一致させること。

使用できるゲートは `X`、`H`、`CNOT`、`Toffoli`。
