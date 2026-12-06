---
id: confirmatory-authored/qft/036
title: 二つの周波数だけ符号を反転する
qubits: 3
available_gates:
  - H(target)
  - ControlledPhase(angle, control, target)
  - SWAP(target1, target2)
  - X(target)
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
          - ["H", 1, 1]
          - ["P(1.5707963267948966)", "•", 1]
          - ["P(0.7853981633974483)", 1, "•"]
          - [1, "H", 1]
          - [1, "P(1.5707963267948966)", "•"]
          - [1, 1, "H"]
          - ["Swap", 1, "Swap"]
          - ["X", 1, 1]
          - [1, 1, "X"]
          - [1, 1, "H"]
          - ["•", "•", "X"]
          - [1, 1, "H"]
          - [1, 1, "X"]
          - ["X", 1, 1]
          - [1, "X", 1]
          - [1, 1, "H"]
          - ["•", "•", "X"]
          - [1, 1, "H"]
          - [1, "X", 1]
          - ["H", 1, 1]
          - ["P(-1.5707963267948966)", "•", 1]
          - ["P(-0.7853981633974483)", 1, "•"]
          - [1, "H", 1]
          - [1, "P(-1.5707963267948966)", "•"]
          - [1, 1, "H"]
          - ["Swap", 1, "Swap"]
---

# 二つの周波数だけ符号を反転する

`q0,q1,q2` を上位から並べた三線に任意の状態を入力します。周波数 k の波 `|w_k> = Σ[x=0..7] exp(-2πikx/8)|x>/√8` を考えます。k=2 と k=5 の波だけに −1 を掛け、他の六つの波には +1 を掛けてください。入力が複数の波の重ね合わせでも、指定した符号変更をコヒーレントに適用します。

補助ビットは使いません。出力は全体位相も含めて指定の振幅に合わせてください。使用できるゲートは `H`、`ControlledPhase`、`SWAP`、`X`、`Toffoli` です。
