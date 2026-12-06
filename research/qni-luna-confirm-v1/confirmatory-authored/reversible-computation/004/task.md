---
id: confirmatory-authored/reversible-computation/004
title: 予約値を飛ばす双方向カウンタ
qubits: 4
available_gates:
  - X(target)
  - MCX(controls, target)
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
          - [1, "X", 1, 1]
          - [1, 1, "X", 1]
          - ["•", "•", "•", "X"]
          - [1, 1, "X", 1]
          - [1, "X", 1, 1]
          - [1, "X", 1, 1]
          - [1, 1, 1, "X"]
          - ["•", "•", "X", "•"]
          - [1, 1, 1, "X"]
          - [1, "X", 1, 1]
          - [1, 1, 1, "X"]
          - ["•", "•", "X", "•"]
          - [1, 1, 1, "X"]
          - [1, 1, "X", 1]
          - ["•", "•", "•", "X"]
          - [1, 1, "X", 1]
---

# 予約値を飛ばす双方向カウンタ

`q0,q1,q2,q3` の順に、有効ビット e、方向ビット d、上位と下位のカウンタ桁を置きます。カウンタ整数 v が 0、1、2 のとき、e=1,d=0 なら `0→1→2→0` と進め、e=1,d=1 なら逆向きに1つ進めてください。e=0 ではすべての v を保持します。予約値 v=3 は e,d の値によらず保持します。制御ビットを保存し、任意の入力および重ね合わせに同じ写像を作用させます。

補助ビットは使いません。出力は全体位相も含めて指定の振幅に合わせてください。使用できるゲートは `X`、`MCX` です。
