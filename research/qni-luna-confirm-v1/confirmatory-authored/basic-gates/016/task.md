---
id: confirmatory-authored/basic-gates/016
title: "干渉する二成分の組を切り替える"
qubits: 3
available_gates:
  - H(target)
  - S(target)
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
          - [1, 1, H]
          - ["•", "•", Z]
          - [1, S, 1]
          - [1, H, 1]
          - ["•", "•", Z]
          - [1, 1, H]
---

# 干渉する二成分の組を切り替える

3量子ビットに作用する回路を作ってください。先頭ビットが0のときは、中央だけが違う二成分を干渉させます。先頭ビットが1のときは、中央と末尾の両方が違う二成分を干渉させます。

各入力 `|abc>`（`a,b,c ∈ {0,1}`）に対する出力を、次の式で定めます。

`|abc> → (i^b/√2) (|a 0 (c⊕ab)> + (−1)^b |a 1 (c⊕a(1⊕b))>)`

ここで `⊕` は排他的論理和で、ビットの積は通常の積です。たとえば `|111>` は `(i|100> − i|111>)/√2` に写ります。8つの計算基底状態の任意の重ね合わせに対して、この対応を線形に実装してください。

ket の並びは左から `q0, q1, q2` です。使えるゲートは H、S と Toffoli です。S は `|1>` の振幅を `i` 倍し、Toffoli は二つの制御がともに1のときに対象を反転します。補助ビットは使わず、全体位相も式に合わせてください。
