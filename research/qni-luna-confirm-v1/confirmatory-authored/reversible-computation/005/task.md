---
id: confirmatory-authored/reversible-computation/005
title: 隣り合う変化と交互パターンを可逆に符号化する
qubits: 3
available_gates:
  - CNOT(control, target)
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
          - [X, "•", 1]
          - [1, X, "•"]
          - ["•", "•", X]
---

# 隣り合う変化と交互パターンを可逆に符号化する

左から `q0,q1,q2` に入力ビット a,b,c を置きます。出力の最初の2本には、左から順に a と b の差分、b と c の差分を置いてください。差分は、異なるなら 1、等しいなら 0 です。最後の1本には元の c を置きますが、入力が交互に切り替わる `010` または `101` の場合に限り、c を反転してから出力します。

式では `d0=a XOR b`、`d1=b XOR c` として、`|a,b,c> → |d0,d1,c XOR (d0 AND d1)>` です。全8通りの基底入力にこの写像を適用し、その任意の重ね合わせにも線形に作用させてください。

全体位相を含めて振幅を合わせてください。使えるゲートは `CNOT` と `Toffoli` です。補助ビットは使いません。
