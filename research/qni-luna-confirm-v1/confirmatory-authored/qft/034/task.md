---
id: confirmatory-authored/qft/034
title: 逆変換を下位桁から受け取る
qubits: 3
available_gates:
  - H(target)
  - ControlledPhase(angle, control, target)
  - SWAP(target1, target2)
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
          - ["P(-1.5707963267948966)", "•", 1]
          - ["P(-0.7853981633974483)", 1, "•"]
          - [1, "H", 1]
          - [1, "P(-1.5707963267948966)", "•"]
          - [1, 1, "H"]
---

# 逆変換を下位桁から受け取る

入力の整数 x は `q0,q1,q2` の順に上位桁から読みます。三線で、任意の入力に対して次の基底写像を線形に拡張した変換を実装してください。

`|x> → Σ[y=0..7] exp(-2πixy/8) |rev₃(y)> / √8`

右辺の ket も左端が `q0` です。`rev₃` は3桁のビット列を反転する関数で、例えば出力インデックス y=3 は `|110>` に現れます。

補助ビットは使いません。出力は全体位相も含めて指定の振幅に合わせてください。使用できるゲートは `H`、`ControlledPhase`、`SWAP` です。
