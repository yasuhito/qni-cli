---
id: confirmatory-authored/basic-gates/050
title: 離れた二つの基底成分を複素振幅で混ぜる
qubits: 3
available_gates:
  - X(target)
  - H(target)
  - CNOT(control, target)
  - ControlledPhase(angle, control, target)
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
          - ["X", 1, "•"]
          - [1, "X", "•"]
          - [1, 1, "H"]
          - ["•", "P(pi/4)", 1]
          - ["•", 1, "P(pi/4)"]
          - [1, "•", "X"]
          - ["•", 1, "P(-pi/4)"]
          - [1, "•", "X"]
          - [1, 1, "H"]
          - [1, "X", "•"]
          - ["X", 1, "•"]
---

# 離れた二つの基底成分を複素振幅で混ぜる

三量子ビットの計算基底のうち、`|001⟩` と `|110⟩` が張る部分だけを次のように変換する。

- `|001⟩ → ((1+i)|001⟩ + (1−i)|110⟩)/2`
- `|110⟩ → ((1−i)|001⟩ + (1+i)|110⟩)/2`

他の六つの基底状態は、振幅もラベルもそのまま返す。任意の入力にはこの対応を線形に作用させる。たとえば、指定の二成分と他の六成分が混在するときも同じ式を使う。

量子ビットは左から `q0`、`q1`、`q2`。補助ビットは使わない。全体位相も含めて振幅を一致させること。

使用できるゲートは `X`、`H`、`CNOT`、`ControlledPhase`。

`ControlledPhase(θ, control, target)` の角度 `θ` はラジアンで指定する。制御ビットと対象ビットがともに1の計算基底成分の振幅に `exp(iθ)` を掛け、それ以外の成分はそのまま返す。たとえば、`θ = π/2` なら該当する振幅を `i` 倍し、`θ = −π/2` なら `−i` 倍する。提出 JSON では角度を `angle` に文字列で指定する。
