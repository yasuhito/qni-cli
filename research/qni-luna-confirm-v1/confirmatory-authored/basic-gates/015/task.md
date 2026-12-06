---
id: confirmatory-authored/basic-gates/015
title: "混合基底のラベル交換と符号"
qubits: 5
available_gates:
  - H(target)
  - CNOT(control, target)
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
        qubits: 5
        cols:
          - [1, "H", 1, 1, 1]
          - [1, 1, 1, "H", 1]
          - ["•", 1, 1, "Z", 1]
          - ["•", 1, 1, "X", 1]
          - [1, "X", 1, 1, "•"]
          - [1, "Z", "•", 1, 1]
          - ["Swap", "Swap", 1, 1, 1]
          - [1, 1, "Swap", "Swap", 1]
          - ["H", 1, 1, 1, 1]
          - [1, 1, "H", 1, 1]
---

`|x_j> = (|0>+(−1)^j |1>)/√2` とします。5線の入力基底を `|a>|x_b>|c>|x_d>|e>` とし、`a,b,c,d,e` はそれぞれ0または1です。入力はその32成分の任意の重ね合わせです。

まず、出力に使うラベルを `b′ = b ⊕ e`、`d′ = d ⊕ a` と定めます。`⊕` は排他的論理和です。次の入出力関係を実装してください。

`|a>|x_b>|c>|x_d>|e> → (−1)^(a·d+c·b′) |x_b′>|a>|x_d′>|c>|e>`

符号に使うのは更新前の `d` と更新後の `b′` です。

入出力とも、積の因子は左から `q0, q1, q2, q3, q4` に対応します。H、CNOT、CZ、SWAP を使用でき、補助ビットは使いません。全体位相を含めて式の作用を再現してください。
