---
id: "confirmatory-authored/qft/017"
title: "交互符号を持つフーリエ出力"
qubits: 2
available_gates:
  - "X(target)"
  - "H(target)"
  - "Z(target)"
allowed_commands:
  - "qni add"
grading_cases:
  - id: "alternating"
    checks:
      tolerance: 1e-09
      items:
        - type: "run"
          up_to_global_phase: false
          expected:
            - {"basis": "|00>", "amplitude": {"real": 0.5, "imaginary": 0}}
            - {"basis": "|01>", "amplitude": {"real": -0.5, "imaginary": 0}}
            - {"basis": "|10>", "amplitude": {"real": 0.5, "imaginary": 0}}
            - {"basis": "|11>", "amplitude": {"real": -0.5, "imaginary": 0}}
    setup_commands:
      - "qni state set \"1|10>\""
---

# 交互符号を持つフーリエ出力

入力は二量子ビットの `|10⟩`。基底 `|q0 q1⟩` は左端の q0 を最上位ビットとする。
4点の量子フーリエ変換を、入力整数 x から出力整数 k への振幅が
`exp(2π i xk/4)/2` となる向きで作用させる。この入力に対する出力状態を作る。補助ビットは使わない。

使用できるゲートは `X`、`H`、`Z`。全体位相も含めて振幅を一致させること。中立回路 JSON で提出する。
