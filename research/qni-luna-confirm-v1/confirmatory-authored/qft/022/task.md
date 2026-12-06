---
id: "confirmatory-authored/qft/022"
title: "特定の周波数組だけを反転"
qubits: 3
available_gates:
  - "H(target)"
  - "ControlledPhase(angle, control, target)"
  - "SWAP(target1, target2)"
  - "CZ(control, target)"
allowed_commands:
  - "qni add"
checks:
  tolerance: 1e-09
  items:
    - type: "unitary"
      up_to_global_phase: false
      reference_circuit:
        qubits: 3
        cols:
          - ["H", 1, 1]
          - ["P(pi/2)", "•", 1]
          - ["P(pi/4)", 1, "•"]
          - [1, "H", 1]
          - [1, "P(pi/2)", "•"]
          - [1, 1, "H"]
          - ["Swap", 1, "Swap"]
          - [1, "•", "Z"]
          - ["Swap", 1, "Swap"]
          - [1, 1, "H"]
          - [1, "P(-(pi/2))", "•"]
          - [1, "H", 1]
          - ["P(-(pi/4))", 1, "•"]
          - ["P(-(pi/2))", "•", 1]
          - ["H", 1, 1]
---

# 特定の周波数組だけを反転

8点の任意の時系列振幅を受け取る。正符号の QFT
`F[k,x] = exp(2π i kx/8)/√8` で得られる周波数成分のうち、k = 3 と k = 7 の振幅だけに
−1 を掛け、逆変換で時系列に戻す。これを任意の入力に同じ回路で実行する。
三量子ビットは左から q0、q1、q2 で、時系列と周波数の整数はいずれも q0 が最上位桁。
補助ビットは使わない。

使用できるゲートは `H`、`ControlledPhase`、`SWAP`、`CZ`。全体位相も含めて振幅を一致させること。中立回路 JSON で提出する。
