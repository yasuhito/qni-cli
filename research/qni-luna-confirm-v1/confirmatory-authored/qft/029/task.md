---
id: "confirmatory-authored/qft/029"
title: "二点フーリエ基底を使う循環畳み込み"
qubits: 1
available_gates:
  - "H(target)"
  - "Phase(angle, target)"
allowed_commands:
  - "qni add"
checks:
  tolerance: 1e-09
  items:
    - type: "unitary"
      up_to_global_phase: false
      reference_circuit:
        qubits: 1
        cols:
          - ["H"]
          - ["P(pi/2)"]
          - ["H"]
---

# 二点フーリエ基底を使う循環畳み込み

1量子ビットの任意の入力 `a|0⟩ + b|1⟩` を、二点の周期信号とみなす。
循環畳み込みの係数を `c = (1+i)/2`、`d = (1−i)/2` とし、出力を
`(ca+db)|0⟩ + (da+cb)|1⟩` にする。二点 QFT の基底では、これは
和の成分に係数 1、差の成分に係数 i を掛ける作用に対応する。
唯一の線は q0 で、補助ビットは使わない。

使用できるゲートは `H`、`Phase`。全体位相も含めて振幅を一致させること。中立回路 JSON で提出する。
