---
id: confirmatory-authored/basic-gates/043
title: "四線にまたがる二項の振幅"
qubits: 4
available_gates:
  - H(target)
  - S(target)
  - CNOT(control, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: unitary
      up_to_global_phase: true
      reference_circuit:
        qubits: 4
        cols:
          - ["H", 1, 1, 1]
          - [1, 1, "S†", 1]
          - [1, 1, "H", 1]
          - [1, 1, 1, "H"]
          - ["•", "X", 1, 1]
          - [1, "X", "•", 1]
          - [1, "X", 1, "•"]
          - [1, "S†", 1, 1]
          - [1, "X", 1, "•"]
          - [1, "X", "•", 1]
          - ["•", "X", 1, 1]
          - [1, 1, 1, "H"]
          - [1, 1, "H", 1]
          - [1, 1, "S", 1]
          - ["H", 1, 1, 1]
---

# 四線にまたがる二項の振幅

計算基底入力 `|a b c d⟩` に対し、次の等振幅の二項を出力する。上線はビット反転を表す。

`|a b c d⟩ → (|a b c d⟩ − (−1)^(b+c) |ā b c̄ d̄⟩)/√2`

反転するのは q0、q2、q3 の三線。指数の b と c は入力値を使う。この式をすべての基底入力に適用し、任意の重ね合わせでも線形に作用させる。

量子ビットは `q0`、`q1`、`q2`、`q3` の順で、ket の左端が `q0`。 補助ビットは使わない。回路全体に共通する全体位相は許容する。入力ごとの位相差は保つこと。

使用できるゲートは `H`、`S`、`CNOT`。
