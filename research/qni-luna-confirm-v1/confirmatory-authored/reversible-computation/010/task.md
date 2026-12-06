---
id: confirmatory-authored/reversible-computation/010
title: 二つの符号なし整数の厳密比較
qubits: 5
available_gates:
  - X(target)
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
        qubits: 5
        cols:
          - ["X", "X", "X", 1, 1]
          - ["•", "•", "•", "•", "X"]
          - [1, 1, "X", "X", 1]
          - ["•", "•", "•", "•", "X"]
          - [1, 1, 1, "X", 1]
          - ["•", "•", "•", "•", "X"]
          - [1, "X", 1, "X", 1]
          - ["•", "•", "•", "•", "X"]
          - [1, 1, 1, "X", 1]
          - ["•", "•", "•", "•", "X"]
          - ["X", "X", 1, 1, 1]
          - ["•", "•", "•", "•", "X"]
          - [1, "X", 1, 1, 1]
---

左から `|a_H a_L b_H b_L t>` の順。上位桁 H、下位桁 L から、二つの符号なし整数 `A=2a_H+a_L` と `B=2b_H+b_L` を読む。A が B より小さい場合だけ t を反転する。同値では反転しない。二つの整数のレジスタは元のまま返す。

t を含め全計算基底入力を対象とする。出力係数は +1 で、重ね合わせには線形に作用し、追加の全体位相も許さない。補助線なし。使用できるゲートは X、CNOT、Toffoli、MCX。
