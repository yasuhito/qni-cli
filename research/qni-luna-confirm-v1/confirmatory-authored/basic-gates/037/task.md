---
id: confirmatory-authored/basic-gates/037
title: 二線の基底ラベルごとに位相を付ける
qubits: 2
available_gates:
  - S(target)
  - X(target)
  - ControlledPhase(angle, control, target)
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
          - [1, "T"]
          - ["•", "P(-pi/4)"]
          - ["S", 1]
---

# 二線の基底ラベルごとに位相を付ける

任意の二量子ビット入力に対し、計算基底のラベルを保存しながら次の係数を掛ける。複数の基底成分が重なっているときも、それぞれの振幅に指定の係数を掛ける。

- `|00⟩` には `1`
- `|01⟩` には `exp(iπ/4)`
- `|10⟩` と `|11⟩` には `i`

`ControlledPhase(θ, control, target)` は、制御と対象がともに1の成分に `exp(iθ)` を掛ける。

量子ビットは左から `q0`、`q1`。補助ビットは使わない。全体位相も含めて振幅を一致させること。使用できるゲートは `S`、`X`、`ControlledPhase`。
