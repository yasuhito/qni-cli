---
id: confirmatory-authored/basic-gates/025
title: "八分の一回転の位相を戻す"
qubits: 1
available_gates:
  - Z(target)
  - S(target)
  - T(target)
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
          - ["T"]
          - ["T"]
          - ["T"]
          - ["T"]
          - ["T"]
          - ["T"]
          - ["T"]
---

# 八分の一回転の位相を戻す

基底 `|0>` を係数 `1` のまま保ち、`|1>` を `exp(−iπ/4)|1>` に写してください。
この規則を任意の入力 `α|0> + β|1>` に適用します。

一本の線を `q0` とします。補助ビットは使いません。係数は全体位相も含めて一致させてください。使えるゲートは `Z`、`S`、`T` です。
