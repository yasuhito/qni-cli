---
id: confirmatory-authored/reversible-computation/022
title: 二項目の表から指定ビットを読み出す
qubits: 4
available_gates:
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
        qubits: 4
        cols:
          - ["X", 1, 1, 1]
          - ["•", "•", "•", "X"]
          - ["X", "X", "X", 1]
          - ["•", "•", "•", "X"]
          - [1, "X", 1, 1]
          - ["•", "•", "•", "X"]
          - [1, 1, "X", 1]
          - ["•", "•", "•", "X"]
---

左から `|d₀ d₁ s t>` とする。表の二項目 d₀、d₁ とアドレス s を保持し、s が指す項目 dₛ を記録線 t に XOR する。アドレスの値 0 が左の項目、1 が右の項目を指す。t を含めて入力はすべて任意。

全計算基底で所定の出力に係数 +1 を与え、重ね合わせもその線形拡張で変換する。全体位相の差は許さない。補助線なし。使用できるゲートは CNOT と Toffoli。
