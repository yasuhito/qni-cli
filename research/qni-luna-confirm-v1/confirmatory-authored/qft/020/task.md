---
id: "confirmatory-authored/qft/020"
title: "スペクトルの直線位相で試料を移動"
qubits: 3
available_gates:
  - "H(target)"
  - "ControlledPhase(angle, control, target)"
  - "SWAP(target1, target2)"
  - "Phase(angle, target)"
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
          - ["X", "•", "•"]
          - [1, "X", "•"]
          - [1, 1, "X"]
---

# スペクトルの直線位相で試料を移動

8点周期の任意の量子信号 `Σ_x a[x]|x⟩` について、出力を
`Σ_x a[x]|(x+1) mod 8⟩` にする。この移動は、正符号の QFT `F|x⟩ = (1/√8) Σ_k exp(2π i xk/8)|k⟩` の
周波数 k ごとに `exp(2π i k/8)` を掛けて逆変換する作用に等しい。

左から q0、q1、q2 の順で q0 が最上位桁。補助ビットは使わない。

使用できるゲートは `H`、`ControlledPhase`、`SWAP`、`Phase`。全体位相も含めて振幅を一致させること。中立回路 JSON で提出する。
