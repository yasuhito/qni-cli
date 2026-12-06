---
id: "confirmatory-authored/qft/030"
title: "スペクトルを保ったまま時系列の剰余を記録"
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
          - [1, 1, 1, "H", 1]
          - [1, 1, 1, "P(pi/2)", "•"]
          - [1, 1, 1, 1, "H"]
          - [1, 1, 1, "Swap", "Swap"]
          - ["X", 1, 1, "•", 1]
          - [1, "X", 1, 1, "•"]
          - ["X", "•", 1, 1, "•"]
          - [1, 1, 1, "Swap", "Swap"]
          - [1, 1, 1, 1, "H"]
          - [1, 1, 1, "P(-(pi/2))", "•"]
          - [1, 1, 1, "H", 1]
---

# スペクトルを保ったまま時系列の剰余を記録

q0、q1、q2 を8点の周波数レジスタ、q3、q4 を4点の記録レジスタとする。どちらも左側の線が
最上位桁で、全体の基底順は q0 から q4。正符号の8点 QFT の列を
`|φ_x⟩ = (1/√8) Σ_k exp(2π i xk/8)|k⟩` と定める。

任意の x と記録値 r に対して `|φ_x⟩|r⟩ → |φ_x⟩|(r+x) mod 4⟩` を実現する。
重ね合わせではこの写像を線形に適用し、周波数側の `|φ_x⟩` を保持する。
記録レジスタは r = 0 から使えば x の下位2桁を得られるが、回路は他の r に対しても同じ加算を行う。
これらの五線以外に補助ビットは使わない。

使用できるゲートは `H`、`ControlledPhase`、`SWAP`、`MCX`。全体位相も含めて振幅を一致させること。中立回路 JSON で提出する。
