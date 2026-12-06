---
id: confirmatory-authored/qft/040
title: 制御線が選ぶフーリエ変換の向き
qubits: 3
available_gates:
  - H(target)
  - ControlledPhase(angle, control, target)
  - CNOT(control, target)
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
          - [1, "H", 1]
          - [1, "P(1.5707963267948966)", "•"]
          - ["•", "P(-1.5707963267948966)", 1]
          - [1, "P(-1.5707963267948966)", "•"]
          - ["•", 1, "X"]
          - [1, "P(1.5707963267948966)", "•"]
          - ["•", 1, "X"]
          - [1, 1, "H"]
          - [1, "Swap", "Swap"]
---

# 制御線が選ぶフーリエ変換の向き

3本の ket を左から `q0,q1,q2` とします。`q0` は選択ビット s、`q1,q2` は上位から整数 x の2桁です。s=0 の分枝では正符号、s=1 の分枝では負符号の四点フーリエ変換を掛け、選択ビットを保存してください。

`|s,x> → Σ[y=0..3] exp(2πi·(-1)^s·x·y/4) |s,y>/2`

選択ビットとデータは、互いにエンタングルした状態も含めて任意の入力を許します。

補助ビットは使いません。出力は全体位相も含めて指定の振幅に合わせてください。使用できるゲートは `H`、`ControlledPhase`、`CNOT`、`SWAP` です。
