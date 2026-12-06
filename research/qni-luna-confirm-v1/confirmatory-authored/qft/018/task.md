---
id: "confirmatory-authored/qft/018"
title: "逆順出力の三量子ビット QFT"
qubits: 3
available_gates:
  - "H(target)"
  - "Phase(angle, target)"
  - "CNOT(control, target)"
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
---

# 逆順出力の三量子ビット QFT

任意の三量子ビット入力に、正符号の8点 QFT を作用させ、出力をビット逆順で配置する。
入力基底は `|q0 q1 q2⟩ = |x2 x1 x0⟩` と読み、`x = 4x2 + 2x1 + x0` とする。
周波数番号 `k = 4k2 + 2k1 + k0` に対応する成分を、物理線順の `|k0 k1 k2⟩` に
振幅 `exp(2π i xk/8)/√8` で置く。この写像を重ね合わせにも線形に拡張する。補助ビットは使わない。

使用できるゲートは `H`、`Phase`、`CNOT`。全体位相も含めて振幅を一致させること。中立回路 JSON で提出する。
