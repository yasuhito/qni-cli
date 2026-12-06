---
id: confirmatory-authored/basic-gates/021
title: "一方の値だけ反転して交換する"
qubits: 2
available_gates:
  - SWAP(target1, target2)
  - X(target)
  - CNOT(control, target)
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
          - [1, "X"]
          - ["Swap", "Swap"]
---

# 一方の値だけ反転して交換する

2線の任意の入力に対して、右から来た値を反転して左へ置き、左から来た値をそのまま右へ置いてください。
つまり各基底入力で `|a,b> → |1−b,a>` とし、重ね合わせにはこの規則を線形に適用します。

ket の量子ビット順は左から `q0`、`q1` です。補助ビットは使いません。係数は全体位相も含めて一致させてください。使えるゲートは `SWAP`、`X`、`CNOT` です。
