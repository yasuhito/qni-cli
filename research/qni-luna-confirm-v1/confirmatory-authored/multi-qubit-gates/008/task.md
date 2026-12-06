---
id: confirmatory-authored/multi-qubit-gates/008
title: "交換対の対称成分と反対称成分を分ける"
qubits: 2
available_gates:
  - CNOT(control, target)
  - CRx(angle, control, target)
  - Phase(angle, target)
allowed_commands:
  - qni add
grading_cases:
  - id: "basis-00"
    setup_commands:
      - "qni state set \"|00>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00>"
              amplitude: {"real": 1, "imaginary": 0}
  - id: "basis-01"
    setup_commands:
      - "qni state set \"|01>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|01>"
              amplitude: {"real": 0.5, "imaginary": 0.5}
            - basis: "|10>"
              amplitude: {"real": 0.5, "imaginary": -0.5}
  - id: "basis-10"
    setup_commands:
      - "qni state set \"|10>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|01>"
              amplitude: {"real": 0.5, "imaginary": -0.5}
            - basis: "|10>"
              amplitude: {"real": 0.5, "imaginary": 0.5}
  - id: "basis-11"
    setup_commands:
      - "qni state set \"|11>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|11>"
              amplitude: {"real": 1, "imaginary": 0}
---

# 交換対の対称成分と反対称成分を分ける

二線の対称部分空間を固定し、反対称状態 `(|01⟩ − |10⟩)/√2` を `i` 倍する回路を作る。対称部分空間は `|00⟩`、`|11⟩`、`(|01⟩ + |10⟩)/√2` で張られる。この変換を二回行うと線の交換になる。

ket の左端を `q0`、右端を `q1` とする。入力は二線の任意の状態で、補助ビットは使わない。対称・反対称成分の相対位相と全体位相をともに指定どおりにする。

使用できるゲートは `CNOT`、`CRx`、`Phase`。提出は中立回路 JSON とし、操作は最大 256 個。
