---
id: "confirmatory-authored/qft/024"
title: "二つの固有位相をコヒーレントに読み出す"
qubits: 4
available_gates:
  - "H(target)"
  - "ControlledPhase(angle, control, target)"
  - "SWAP(target1, target2)"
allowed_commands:
  - "qni add"
grading_cases:
  - id: "phase-zero"
    checks:
      tolerance: 1e-09
      items:
        - type: "run"
          up_to_global_phase: false
          expected:
            - {"basis": "|0000>", "amplitude": {"real": 1.0, "imaginary": 0}}
    setup_commands:
      - "qni state set \"1|0000>\""
  - id: "phase-three"
    checks:
      tolerance: 1e-09
      items:
        - type: "run"
          up_to_global_phase: false
          expected:
            - {"basis": "|0111>", "amplitude": {"real": 1.0, "imaginary": 0}}
    setup_commands:
      - "qni state set \"1|0001>\""
  - id: "phase-coherence"
    checks:
      tolerance: 1e-09
      items:
        - type: "run"
          up_to_global_phase: false
          expected:
            - {"basis": "|0000>", "amplitude": {"real": 0.7071067811865476, "imaginary": 0}}
            - {"basis": "|0111>", "amplitude": {"real": 0, "imaginary": 0.7071067811865476}}
    setup_commands:
      - "qni state set \"0.7071067811865476|0000> + 0.7071067811865476i|0001>\""
---

# 二つの固有位相をコヒーレントに読み出す

位相レジスタを q0、q1、q2 の順（q0 が最上位桁）、対象量子ビットを q3 とする。
位相レジスタの初期値は `|000⟩`、q3 の初期状態は任意である。
q3 の固有状態 `|s⟩` に固有値 `exp(2π i · 3s/8)` を対応させ、位相推定によって
`|000⟩|s⟩ → |3s⟩|s⟩` を実現する。記録する `3s` は3ビットの通常の二進数。
q3 が重ね合わせのときもこの写像を線形に適用する。補助ビットは使わない。

使用できるゲートは `H`、`ControlledPhase`、`SWAP`。全体位相も含めて振幅を一致させること。中立回路 JSON で提出する。
