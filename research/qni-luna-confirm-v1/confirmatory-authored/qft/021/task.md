---
id: "confirmatory-authored/qft/021"
title: "奇数番の二点信号を変換"
qubits: 2
available_gates:
  - "X(target)"
  - "Z(target)"
allowed_commands:
  - "qni add"
grading_cases:
  - id: "odd-pair"
    checks:
      tolerance: 1e-09
      items:
        - type: "run"
          up_to_global_phase: false
          expected:
            - {"basis": "|00>", "amplitude": {"real": 0.7071067811865475, "imaginary": 0}}
            - {"basis": "|10>", "amplitude": {"real": -0.7071067811865475, "imaginary": 0}}
    setup_commands:
      - "qni state set \"0.7071067811865476|01> + 0.7071067811865476|11>\""
---

# 奇数番の二点信号を変換

二量子ビットの入力は `(|01⟩ + |11⟩)/√2`。基底は左から q0、q1 で、q0 を最上位桁と読む。
4点 QFT の振幅を `F[k,x] = exp(2π i kx/4)/2` と定め、この入力を F で変換した状態を出力する。
補助ビットは使わない。

使用できるゲートは `X`、`Z`。全体位相も含めて振幅を一致させること。中立回路 JSON で提出する。
