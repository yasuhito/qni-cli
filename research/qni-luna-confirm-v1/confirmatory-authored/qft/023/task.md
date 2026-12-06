---
id: "confirmatory-authored/qft/023"
title: "フーリエ補助レジスタへの積の加算"
qubits: 7
available_gates:
  - "H(target)"
  - "Phase(angle, target)"
  - "MCX(controls, target)"
allowed_commands:
  - "qni add"
grading_cases:
  - id: "ab-00"
    checks:
      tolerance: 1e-09
      items:
        - type: "run"
          up_to_global_phase: false
          expected:
            - {"basis": "|0000000>", "amplitude": {"real": 1.0, "imaginary": 0}}
    setup_commands:
      - "qni state set \"1|0000000>\""
  - id: "ab-01"
    checks:
      tolerance: 1e-09
      items:
        - type: "run"
          up_to_global_phase: false
          expected:
            - {"basis": "|0001000>", "amplitude": {"real": 1.0, "imaginary": 0}}
    setup_commands:
      - "qni state set \"1|0001000>\""
  - id: "ab-02"
    checks:
      tolerance: 1e-09
      items:
        - type: "run"
          up_to_global_phase: false
          expected:
            - {"basis": "|0010000>", "amplitude": {"real": 1.0, "imaginary": 0}}
    setup_commands:
      - "qni state set \"1|0010000>\""
  - id: "ab-03"
    checks:
      tolerance: 1e-09
      items:
        - type: "run"
          up_to_global_phase: false
          expected:
            - {"basis": "|0011000>", "amplitude": {"real": 1.0, "imaginary": 0}}
    setup_commands:
      - "qni state set \"1|0011000>\""
  - id: "ab-10"
    checks:
      tolerance: 1e-09
      items:
        - type: "run"
          up_to_global_phase: false
          expected:
            - {"basis": "|0100000>", "amplitude": {"real": 1.0, "imaginary": 0}}
    setup_commands:
      - "qni state set \"1|0100000>\""
  - id: "ab-11"
    checks:
      tolerance: 1e-09
      items:
        - type: "run"
          up_to_global_phase: false
          expected:
            - {"basis": "|0101000>", "amplitude": {"real": 0.7071067811865476, "imaginary": -0.7071067811865475}}
    setup_commands:
      - "qni state set \"1|0101000>\""
  - id: "ab-12"
    checks:
      tolerance: 1e-09
      items:
        - type: "run"
          up_to_global_phase: false
          expected:
            - {"basis": "|0110000>", "amplitude": {"real": 0, "imaginary": -1.0}}
    setup_commands:
      - "qni state set \"1|0110000>\""
  - id: "ab-13"
    checks:
      tolerance: 1e-09
      items:
        - type: "run"
          up_to_global_phase: false
          expected:
            - {"basis": "|0111000>", "amplitude": {"real": -0.7071067811865475, "imaginary": -0.7071067811865476}}
    setup_commands:
      - "qni state set \"1|0111000>\""
  - id: "ab-20"
    checks:
      tolerance: 1e-09
      items:
        - type: "run"
          up_to_global_phase: false
          expected:
            - {"basis": "|1000000>", "amplitude": {"real": 1.0, "imaginary": 0}}
    setup_commands:
      - "qni state set \"1|1000000>\""
  - id: "ab-21"
    checks:
      tolerance: 1e-09
      items:
        - type: "run"
          up_to_global_phase: false
          expected:
            - {"basis": "|1001000>", "amplitude": {"real": 0, "imaginary": -1.0}}
    setup_commands:
      - "qni state set \"1|1001000>\""
  - id: "ab-22"
    checks:
      tolerance: 1e-09
      items:
        - type: "run"
          up_to_global_phase: false
          expected:
            - {"basis": "|1010000>", "amplitude": {"real": -1.0, "imaginary": 0}}
    setup_commands:
      - "qni state set \"1|1010000>\""
  - id: "ab-23"
    checks:
      tolerance: 1e-09
      items:
        - type: "run"
          up_to_global_phase: false
          expected:
            - {"basis": "|1011000>", "amplitude": {"real": 0, "imaginary": 1.0}}
    setup_commands:
      - "qni state set \"1|1011000>\""
  - id: "ab-30"
    checks:
      tolerance: 1e-09
      items:
        - type: "run"
          up_to_global_phase: false
          expected:
            - {"basis": "|1100000>", "amplitude": {"real": 1.0, "imaginary": 0}}
    setup_commands:
      - "qni state set \"1|1100000>\""
  - id: "ab-31"
    checks:
      tolerance: 1e-09
      items:
        - type: "run"
          up_to_global_phase: false
          expected:
            - {"basis": "|1101000>", "amplitude": {"real": -0.7071067811865475, "imaginary": -0.7071067811865476}}
    setup_commands:
      - "qni state set \"1|1101000>\""
  - id: "ab-32"
    checks:
      tolerance: 1e-09
      items:
        - type: "run"
          up_to_global_phase: false
          expected:
            - {"basis": "|1110000>", "amplitude": {"real": 0, "imaginary": 1.0}}
    setup_commands:
      - "qni state set \"1|1110000>\""
  - id: "ab-33"
    checks:
      tolerance: 1e-09
      items:
        - type: "run"
          up_to_global_phase: false
          expected:
            - {"basis": "|1111000>", "amplitude": {"real": 0.7071067811865477, "imaginary": -0.7071067811865474}}
    setup_commands:
      - "qni state set \"1|1111000>\""
---

# フーリエ補助レジスタへの積の加算

左から `|q0 q1 q2 q3 q4 q5 q6⟩ = |a⟩|b⟩|w⟩` と配置する。a と b は各2量子ビット、
w は3量子ビットで、各レジスタの左端が最上位桁。w の初期値は `|000⟩` とする。
任意の a、b とそれらの重ね合わせに対して、次の作用を実現する。

`|a⟩|b⟩|000⟩ → exp(−2π i ab/8)|a⟩|b⟩|000⟩`

w に正符号の8点 QFT の `|1⟩` に対応するフーリエ状態を作ると、a、b に応じた w の剰余加算によってこの位相を得られる。
他の補助ビットは使わない。

使用できるゲートは `H`、`Phase`、`MCX`。全体位相も含めて振幅を一致させること。中立回路 JSON で提出する。
