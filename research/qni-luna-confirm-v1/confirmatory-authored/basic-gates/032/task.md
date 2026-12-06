---
id: confirmatory-authored/basic-gates/032
title: "制御値によって二種の位相付けを使い分ける"
qubits: 2
available_gates:
  - X(target)
  - CH(control, target)
  - H(target)
  - S(target)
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
          - ["•", "H"]
          - [1, "S"]
          - [1, "H"]
          - ["•", "H"]
---

# 制御値によって二種の位相付けを使い分ける

各基底入力 `|a,b>` を、`q0` の値を保ったまま `|a,0>` と `|a,1>` の二項に写してください。
各 `|a,t>` の振幅は、`a=0` なら `i^b (−1)^(b·t)/√2`、`a=1` なら `i^t (−1)^(b·t)/√2` とします。
任意の入力はこの規則を線形に適用して変換します。

ket の量子ビット順は左から `q0`、`q1` です。補助ビットは使いません。係数は全体位相も含めて一致させてください。使えるゲートは `X`、`CH`、`H`、`S` です。
