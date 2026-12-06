---
id: "confirmatory-authored/qft/019"
title: "重ね合わせで変換方向を選ぶ QFT"
qubits: 5
available_gates:
  - "H(target)"
  - "ControlledPhase(angle, control, target)"
  - "SWAP(target1, target2)"
  - "MCX(controls, target)"
allowed_commands:
  - "qni add"
checks:
  tolerance: 1e-09
  items:
    - type: "unitary"
      up_to_global_phase: false
      reference_circuit:
        qubits: 5
        cols:
          - ["H", 1, 1, 1, 1]
          - ["P(pi/2)", "•", 1, 1, 1]
          - ["P(pi/4)", 1, "•", 1, 1]
          - ["P(pi/8)", 1, 1, "•", 1]
          - [1, "H", 1, 1, 1]
          - [1, "P(pi/2)", "•", 1, 1]
          - [1, "P(pi/4)", 1, "•", 1]
          - [1, 1, "H", 1, 1]
          - [1, 1, "P(pi/2)", "•", 1]
          - [1, 1, 1, "H", 1]
          - ["Swap", 1, 1, "Swap", 1]
          - [1, "Swap", "Swap", 1, 1]
          - ["X", 1, 1, "•", "•"]
          - ["X", 1, "•", 1, "•"]
          - ["X", "•", 1, 1, "•"]
          - ["X", "•", "•", 1, "•"]
          - ["X", "•", 1, "•", "•"]
          - ["X", 1, "•", "•", "•"]
          - ["X", "•", "•", "•", "•"]
          - [1, "X", 1, "•", "•"]
          - [1, "X", "•", 1, "•"]
          - [1, "X", "•", "•", "•"]
          - [1, 1, "X", "•", "•"]
---

# 重ね合わせで変換方向を選ぶ QFT

四量子ビットのデータと方向ビット s を、左から `|q0 q1 q2 q3 q4⟩ = |x⟩|s⟩`
と配置する。q0 が x の最上位、q4 が s である。任意の入力に対して、各基底成分に次の写像を作用させる。

`|x⟩|s⟩ → (1/4) Σ_{k=0}^{15} exp(2π i (−1)^s xk/16) |k⟩|s⟩`

s が重ね合わせのときも両方向の枝の相対位相を保つ。補助ビットは使わない。

使用できるゲートは `H`、`ControlledPhase`、`SWAP`、`MCX`。全体位相も含めて振幅を一致させること。中立回路 JSON で提出する。
