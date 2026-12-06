---
id: confirmatory-authored/basic-gates/038
title: "交換方向を記録する位相"
qubits: 2
available_gates:
  - S(target)
  - SWAP(target1, target2)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: unitary
      up_to_global_phase: false
      reference_circuit:
        qubits: 2
        cols:
          - ["Swap", "Swap"]
          - ["S†", 1]
          - [1, "S"]
---

# 交換方向を記録する位相

二線のビットを入れ替え、元の左ビットから右ビットを引いた値に応じて複素振幅を変える。基底上の規則は `|ab⟩ → i^(a−b)|ba⟩`。たとえば `|01⟩` の出力は `−i|10⟩` となる。任意の入力にこの変換を線形に作用させる。

量子ビットは `q0`、`q1` の順で、ket の左端が `q0`。 補助ビットは使わない。全体位相も含めて振幅を一致させること。

使用できるゲートは `S`、`SWAP`。
