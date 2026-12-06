---
id: confirmatory-authored/basic-gates/033
title: "虚数を含む二つの基底状態を交換する"
qubits: 1
available_gates:
  - X(target)
  - Y(target)
  - Z(target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: unitary
      up_to_global_phase: false
      reference_circuit:
        qubits: 1
        cols:
          - ["Z"]
---

# 虚数を含む二つの基底状態を交換する

`|r> = (|0> + i|1>)/√2` と `|l> = (|0> − i|1>)/√2` を、係数を変えずに交換してください。
すなわち任意の入力 `α|r> + β|l>` の出力は `α|l> + β|r>` です。

一本の線を `q0` とします。補助ビットは使いません。係数は全体位相も含めて一致させてください。使えるゲートは `X`、`Y`、`Z` です。
