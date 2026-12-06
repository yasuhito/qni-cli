---
id: "confirmatory-authored/qft/027"
title: "二次元 QFT と格子上のチャープ"
qubits: 6
available_gates:
  - "ControlledPhase(angle, control, target)"
  - "H(target)"
  - "SWAP(target1, target2)"
  - "CNOT(control, target)"
allowed_commands:
  - "qni add"
checks:
  tolerance: 1e-09
  items:
    - type: "unitary"
      up_to_global_phase: false
      reference_circuit:
        qubits: 6
        cols:
          - ["•", 1, 1, 1, 1, "P(pi/1)"]
          - [1, "•", 1, 1, "P(pi/1)", 1]
          - [1, "•", 1, 1, 1, "P(pi/2)"]
          - [1, 1, "•", "P(pi/1)", 1, 1]
          - [1, 1, "•", 1, "P(pi/2)", 1]
          - [1, 1, "•", 1, 1, "P(pi/4)"]
          - ["H", 1, 1, 1, 1, 1]
          - ["P(pi/2)", "•", 1, 1, 1, 1]
          - ["P(pi/4)", 1, "•", 1, 1, 1]
          - [1, "H", 1, 1, 1, 1]
          - [1, "P(pi/2)", "•", 1, 1, 1]
          - [1, 1, "H", 1, 1, 1]
          - ["Swap", 1, "Swap", 1, 1, 1]
          - [1, 1, 1, "H", 1, 1]
          - [1, 1, 1, "P(pi/2)", "•", 1]
          - [1, 1, 1, "P(pi/4)", 1, "•"]
          - [1, 1, 1, 1, "H", 1]
          - [1, 1, 1, 1, "P(pi/2)", "•"]
          - [1, 1, 1, 1, 1, "H"]
          - [1, 1, 1, "Swap", 1, "Swap"]
          - [1, 1, "•", "X", 1, 1]
---

# 二次元 QFT と格子上のチャープ

左から q0、q1、q2 を x レジスタ、q3、q4、q5 を y レジスタとし、各組の左端を最上位桁とする。
任意の入力に対して、基底 `|x⟩|y⟩` の出力を次の係数で定める。

`(1/8) Σ_{u,v=0}^7 exp(2π i (xu + yv + xy)/8) |u⟩|(v + 4(u mod 2)) mod 8⟩`

この写像を重ね合わせに線形に適用する。出力のレジスタと桁順は入力と同じ。
補助ビットは使わない。

使用できるゲートは `ControlledPhase`、`H`、`SWAP`、`CNOT`。全体位相も含めて振幅を一致させること。中立回路 JSON で提出する。
