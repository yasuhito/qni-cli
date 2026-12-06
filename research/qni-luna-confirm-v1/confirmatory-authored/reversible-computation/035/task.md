---
id: confirmatory-authored/reversible-computation/035
title: "初期値が未知の補助線で四ビットを位相照合"
qubits: 5
available_gates:
  - X(target)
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
          - [1, "X", 1, 1, 1]
          - ["•", "•", "•", "Z", 1]
          - [1, "X", 1, 1, 1]
---

# 初期値が未知の補助線で四ビットを位相照合

データ四線の語が `1011` のときだけ振幅に `−1` を掛けよ。ほかの語には `+1` を掛け、データのビット値は保つ。ket の順序は `|x0 x1 x2 x3 w>` で、左から `q0` 〜 `q4` とする。

作業用の `w` の入力値は未知で、0 と 1 の両方で同じ規則が成り立つ必要がある。任意の重ね合わせやデータと既に相関した入力でも、指定の作用はデータ四線だけにかかり、`w` に対する作用は恒等とする。全体位相まで一致させる。追加の補助線は使わず、使用できるゲートは X、H、Toffoli。
