---
id: confirmatory-authored/basic-gates/029
title: "同じ状態ベクトルにマイナスを付ける"
qubits: 1
available_gates:
  - X(target)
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
          - ["X"]
          - ["Z"]
          - ["X"]
---

# 同じ状態ベクトルにマイナスを付ける

任意の入力 `α|0> + β|1>` を `−α|0> − β|1>` に写してください。
この課題では状態ベクトルの符号を指定しています。

一本の線を `q0` とします。補助ビットは使いません。係数は全体位相も含めて一致させてください。使えるゲートは `X`、`Z` です。
