---
id: confirmatory-authored/reversible-computation/003
title: 二つの因数を保持する乗算加算器
qubits: 7
available_gates:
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
        qubits: 7
        cols:
          - [1, "•", 1, "•", "X", "•", "•"]
          - [1, "•", 1, "•", 1, "X", "•"]
          - [1, "•", 1, "•", 1, 1, "X"]
          - ["•", 1, 1, "•", "X", "•", 1]
          - ["•", 1, 1, "•", 1, "X", 1]
          - [1, "•", "•", 1, "X", "•", 1]
          - [1, "•", "•", 1, 1, "X", 1]
          - ["•", 1, "•", 1, "X", 1, 1]
---

# 二つの因数を保持する乗算加算器

7本を左から `q0`〜`q6` とします。`q0,q1` で整数 A、`q2,q3` で整数 B、`q4,q5,q6` で累算値 Y を表し、各レジスタの左端を最上位桁とします。任意の入力について以下の写像を実装してください。積 AB は通常の整数の積です。

`|A,B,Y> → |A,B,(Y+AB) mod 8>`

たとえば A=B=3、Y=6 のとき累算値は 7 になります。累算値は任意の初期値を取り、3レジスタとも重ね合わせ入力を許します。

補助ビットは使いません。出力は全体位相も含めて指定の振幅に合わせてください。使用できるゲートは `Toffoli`、`MCX` です。
