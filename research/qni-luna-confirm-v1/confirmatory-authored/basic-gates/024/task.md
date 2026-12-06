---
id: confirmatory-authored/basic-gates/024
title: "制御回転の枝ごとの位相をそろえる"
qubits: 2
available_gates:
  - CRz(angle, control, target)
  - Phase(angle, target)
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
          - ["•", "P(π/3)"]
---

# 制御回転の枝ごとの位相をそろえる

任意の2量子ビット入力に対し、`|00>`、`|01>`、`|10>` の係数をそのまま保ち、
`|11>` の係数だけを `exp(iπ/3)` 倍してください。
`CRz(θ)` は制御が `1` のときだけ対象に `diag(exp(−iθ/2), exp(iθ/2))` を作用させます。
`Phase(φ)` は指定した線の `|1>` 成分だけを `exp(iφ)` 倍します。角度はラジアンです。

ket の量子ビット順は左から `q0`、`q1` です。補助ビットは使いません。係数は全体位相も含めて一致させてください。使えるゲートは `CRz`、`Phase` です。
