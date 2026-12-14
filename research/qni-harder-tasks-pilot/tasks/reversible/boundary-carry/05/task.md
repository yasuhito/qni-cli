---
id: harder-pilot/reversible/boundary-carry/05
title: 幅の異なる二の補数の符号付き比較
qubits: 6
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
        qubits: 6
        cols:
          - [1, 1, "X", 1, 1, 1]
          - ["•", 1, "•", 1, "X", 1]
          - [1, 1, "X", 1, 1, 1]
          - [1, "X", 1, 1, 1, 1]
          - ["•", "•", "•", 1, "X", 1]
          - [1, 1, 1, 1, 1, "X"]
          - [1, 1, "X", 1, 1, 1]
          - ["X", 1, 1, 1, 1, 1]
          - ["•", "•", "•", "•", "X", "•"]
          - [1, 1, "X", 1, 1, 1]
          - ["X", 1, 1, 1, 1, 1]
          - [1, "X", 1, 1, 1, 1]
          - ["•", "•", "•", "•", "X", "•"]
          - [1, 1, 1, 1, 1, "X"]
---

6量子ビットで、幅の異なる二の補数の整数を比較する。量子ビット番号は0始まりで、ket の左端から `q0, q1, q2, q3, q4, q5` とする。

| レジスタ | 符号付きの値 |
| --- | --- |
| 3ビットの整数 `a` | `−4q0 + 2q2 + q5` |
| 2ビットの整数 `b` | `−2q1 + q3` |
| 比較フラグ `f` | `q4` |

`a,b` を保持し、整数としての差 `a−b` が負の場合に限り `f` を反転する。比較の境界は差0である。下位の桁からの借りやキャリーが符号桁に及ぶときも、差の符号は整数として判定する。例えば差は `−5` から `5` まで取り得る。

`f` を含む任意の計算基底入力を対象とする。出力の係数は常に `+1` とし、全体位相まで固定する。ここに示した6本だけで実現する。

使用できるゲートは `CNOT(control, target)`、`Toffoli(control1, control2, target)`、`MCX(controls, target)`。制御付きゲートは、すべての制御ビットが `1` のときに作用する。提出は、`operations` だけを持つ中立回路 JSON とする。
