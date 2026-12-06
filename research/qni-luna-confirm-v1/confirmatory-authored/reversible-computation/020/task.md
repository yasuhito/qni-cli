---
id: confirmatory-authored/reversible-computation/020
title: 選択線で切り替える二値内積の位相
qubits: 5
available_gates:
  - H(target)
  - Toffoli(control1, control2, target)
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
          - [1, "X", 1, "X", 1]
          - ["•", "•", "•", "•", "Z"]
          - [1, 1, 1, "X", 1]
          - ["•", "•", "•", "•", "Z"]
          - [1, "X", "X", 1, "X"]
          - ["•", "•", "•", "•", "Z"]
          - [1, 1, 1, 1, "X"]
          - ["•", "•", "•", "•", "Z"]
          - [1, 1, "X", "X", 1]
          - ["•", "•", "•", "•", "Z"]
          - [1, 1, 1, "X", "X"]
          - ["•", "•", "•", "•", "Z"]
          - [1, 1, 1, 1, "X"]
---

五線の順は `|e a₀ a₁ b₀ b₁>`。二つの二値ベクトルの内積を 2 を法として `p=(a₀b₀+a₁b₁) mod 2` とする。選択線 e が 1 で p が 1 の場合だけ、入力基底状態の係数に −1 を掛ける。ほかの係数は維持し、五線の基底値も変更しない。

全計算基底およびその重ね合わせを対象とし、追加の全体位相は許さない。補助線なし。使用できるゲートは H と Toffoli。
