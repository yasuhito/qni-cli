---
id: harder-pilot3/reversible/dependent-boundaries/01
title: 二つの桁あふれと更新後の標識による線の交換
qubits: 7
available_gates:
  - X(target)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
  - MCX(controls, target)
  - CSWAP(control, target1, target2)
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
          - [1, "•", "•", 1, "•", "X", 1]
          - ["•", "•", "•", "•", 1, "X", 1]
          - ["•", 1, "•", "•", "•", "X", 1]
          - [1, 1, "X", 1, 1, 1, 1]
          - [1, "•", "•", 1, "•", 1, "X"]
          - ["•", "•", "•", "•", 1, 1, "X"]
          - ["•", 1, "•", "•", "•", 1, "X"]
          - [1, 1, "X", 1, 1, 1, 1]
          - ["•", "•", "X", "•", 1, 1, 1]
          - ["•", "X", 1, "•", 1, 1, 1]
          - ["X", 1, 1, "•", 1, 1, 1]
          - [1, "•", "X", 1, "•", 1, 1]
          - [1, "X", 1, 1, "•", 1, 1]
          - [1, 1, 1, "Swap", "Swap", "•", 1]
          - [1, 1, 1, "Swap", "Swap", 1, "•"]
---

# 二つの桁あふれと更新後の標識による線の交換

7量子ビットの可逆変換を作ってください。線番号は0始まりで、ket の左端が q0 です。q0、q1、q2 を重み (1,2,4) のレジスタ、q3、q4 を重み (1,2) のレジスタとします。前者の符号なしの値を (u)、同じビット列を3ビットの2の補数で読んだ値を (x=u-8[uge4])、後者の符号なしの値を (y) とします。q5 と q6 の入力値をそれぞれ (a,b) とします。([P]) は条件 (P) が真なら1、偽なら0です。

入力から無符号の繰上がり (c=[u+yge8]) と、符号付きの上限超過 (v=[x+y>3]) を求めます。q0〜q2 の出力値は ((u+y)mod8)、q5、q6 の出力値はそれぞれ (a'=aoplus c, b'=boplus v) です。q3、q4 の出力には、(a'
e b') なら入力の q4、q3 をこの順で置き、(a'=b') なら入力の q3、q4 をこの順で置きます。(oplus) は排他的論理和です。

7線すべての入力値は任意です。補助線はありません。各計算基底入力を上で指定した出力 ket に係数 (+1) で写し、任意の重ね合わせへの作用を線形に定めます。全体位相は固定します。許可ゲートは X、CNOT、Toffoli、MCX、CSWAP です。
