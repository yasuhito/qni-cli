---
id: confirmatory-authored/basic-gates/020
title: "両端が異なるときだけ中央を混ぜる"
qubits: 3
available_gates:
  - CNOT(control, target)
  - CH(control, target)
  - H(target)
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
          - ["X", 1, "•"]
          - ["•", "H", 1]
          - ["X", 1, "•"]
---

# 両端が異なるときだけ中央を混ぜる

任意の3量子ビット入力に対し、両端を保ったまま中央にだけ作用する回路を作ってください。
基底入力 `|a,b,c>` で `a=c` ならそのまま通します。`a≠c` なら出力は
`(|a,0,c> + (−1)^b |a,1,c>)/√2` です。基底上の規則を重ね合わせに線形に適用します。

ket の量子ビット順は左から `q0`、`q1`、`q2` です。補助ビットは使いません。係数は全体位相も含めて一致させてください。使えるゲートは `CNOT`、`CH`、`H` です。
