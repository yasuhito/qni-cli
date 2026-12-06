---
id: confirmatory-authored/reversible-computation/012
title: 環状二値列の立ち上がりを位相に刻む
qubits: 4
available_gates:
  - X(target)
  - ControlledPhase(angle, control, target)
  - CZ(control, target)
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
          - ["X", "X", "X", 1]
          - ["•", "•", "•", "S"]
          - [1, 1, "X", "X"]
          - ["•", "•", "•", "S"]
          - [1, 1, 1, "X"]
          - ["•", "•", "•", "S"]
          - [1, "X", "X", "X"]
          - ["•", "•", "•", "S"]
          - [1, 1, 1, "X"]
          - ["•", "•", "•", "Z"]
          - [1, 1, "X", "X"]
          - ["•", "•", "•", "S"]
          - [1, 1, 1, "X"]
          - ["•", "•", "•", "S"]
          - ["X", "X", "X", "X"]
          - ["•", "•", "•", "S"]
          - [1, 1, 1, "X"]
          - ["•", "•", "•", "S"]
          - [1, 1, "X", "X"]
          - ["•", "•", "•", "Z"]
          - [1, 1, 1, "X"]
          - ["•", "•", "•", "S"]
          - [1, "X", "X", "X"]
          - ["•", "•", "•", "S"]
          - [1, 1, 1, "X"]
          - ["•", "•", "•", "S"]
          - [1, 1, "X", "X"]
          - ["•", "•", "•", "S"]
          - [1, 1, 1, "X"]
---

左から `|x₀ x₁ x₂ x₃>` と読む。末尾の次は先頭として、隣り合う順序付き対 `(x₀,x₁)`、`(x₁,x₂)`、`(x₂,x₃)`、`(x₃,x₀)` のうち、値が (0,1) の対の個数を k とする。四ビットを保ったまま、基底状態ごとの振幅に iᵏ を掛ける回路を作れ。i は虚数単位。

全計算基底入力とその重ね合わせに作用し、追加の全体位相は許さない。補助線なし。使用できるゲートは X、ControlledPhase、CZ。
