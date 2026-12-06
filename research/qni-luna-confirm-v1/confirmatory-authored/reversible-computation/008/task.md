---
id: confirmatory-authored/reversible-computation/008
title: 許可信号付きの巡回インクリメント
qubits: 4
available_gates:
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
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
          - [1, "X", "X", 1]
          - ["•", "•", "•", "X"]
          - [1, 1, "X", "X"]
          - ["•", "•", "X", "•"]
          - ["•", "•", "X", "•"]
          - [1, 1, 1, "X"]
          - ["•", "•", "•", "X"]
          - [1, 1, 1, "X"]
          - ["•", "•", "X", "•"]
          - [1, "X", "X", 1]
          - ["•", "X", "•", "•"]
          - ["•", "X", "•", "•"]
          - [1, 1, 1, "X"]
          - ["•", "•", "•", "X"]
          - [1, 1, 1, "X"]
          - ["•", "X", "•", "•"]
          - ["•", "X", "•", "•"]
          - [1, 1, "X", 1]
          - ["•", "•", "X", "•"]
          - [1, 1, "X", 1]
          - ["•", "X", "•", "•"]
          - ["•", "X", "•", "•"]
          - [1, 1, "X", 1]
          - ["•", "•", "X", "•"]
          - [1, 1, 1, "X"]
          - ["•", "•", "•", "X"]
          - [1, 1, 1, "X"]
          - ["•", "•", "X", "•"]
          - [1, 1, "X", 1]
          - ["•", "X", "•", "•"]
          - [1, 1, "X", "X"]
---

量子ビット順を左から `|e x₂ x₁ x₀>` とする。3 ビットのレジスタの値を `x=4x₂+2x₁+x₀` とし、許可信号 `e` が 1 のときだけ 1 を加える。出力は `|e y₂ y₁ y₀>` とし、`y=(x+e) mod 8` を満たすこと。

全計算基底入力でこの写像を係数 +1 で実装する。重ね合わせ上ではその線形拡張となり、入力全体に共通する追加位相も許さない。補助線なし。使用できるゲートは CNOT、Toffoli、MCX。
