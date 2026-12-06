---
id: confirmatory-authored/basic-gates/003
title: "循環移動と入力位置の位相"
qubits: 4
available_gates:
  - S(target)
  - CZ(control, target)
  - SWAP(target1, target2)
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
          - [1, 1, "Swap", "Swap"]
          - [1, "Swap", "Swap", 1]
          - ["Swap", "Swap", 1, 1]
          - [1, 1, "S", 1]
          - [1, "•", 1, "Z"]
          - ["Z", 1, 1, "•"]
---

4線に入ったビットを、最後尾のビットが先頭へ来るように1位置だけ循環移動させます。位相の条件には移動前のビットを使います。`a,b,c,d ∈ {0,1}` とし、任意の入力で次の基底変換を線形に実装してください。

`|abcd> → i^b (−1)^(ac+cd) |dabc>`

たとえば入力の第3ビット `c` が1なら、第1ビットと第4ビットが食い違う成分に負符号が付きます。

ket の位置は入出力とも左から `q0, q1, q2, q3` です。使用できるのは S、CZ、SWAP です。補助ビットはなく、全体位相も含めて一致させてください。
