---
id: confirmatory-authored/multi-qubit-gates/003
title: "異なるパウリ軸にまたがる四線の回転"
qubits: 4
available_gates:
  - H(target)
  - Rx(angle, target)
  - Rz(angle, target)
  - CNOT(control, target)
allowed_commands:
  - qni add
grading_cases:
  - id: "basis-0000"
    setup_commands:
      - "qni state set \"|0000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000>"
              amplitude: {"real": 0.8660254037844387, "imaginary": 0}
            - basis: "|1101>"
              amplitude: {"real": 0.49999999999999994, "imaginary": 0}
  - id: "basis-0001"
    setup_commands:
      - "qni state set \"|0001>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0001>"
              amplitude: {"real": 0.8660254037844387, "imaginary": 0}
            - basis: "|1100>"
              amplitude: {"real": 0.49999999999999994, "imaginary": 0}
  - id: "basis-0010"
    setup_commands:
      - "qni state set \"|0010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0010>"
              amplitude: {"real": 0.8660254037844387, "imaginary": 0}
            - basis: "|1111>"
              amplitude: {"real": -0.49999999999999994, "imaginary": 0}
  - id: "basis-0011"
    setup_commands:
      - "qni state set \"|0011>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0011>"
              amplitude: {"real": 0.8660254037844387, "imaginary": 0}
            - basis: "|1110>"
              amplitude: {"real": -0.49999999999999994, "imaginary": 0}
  - id: "basis-0100"
    setup_commands:
      - "qni state set \"|0100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0100>"
              amplitude: {"real": 0.8660254037844387, "imaginary": 0}
            - basis: "|1001>"
              amplitude: {"real": -0.49999999999999994, "imaginary": 0}
  - id: "basis-0101"
    setup_commands:
      - "qni state set \"|0101>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0101>"
              amplitude: {"real": 0.8660254037844387, "imaginary": 0}
            - basis: "|1000>"
              amplitude: {"real": -0.49999999999999994, "imaginary": 0}
  - id: "basis-0110"
    setup_commands:
      - "qni state set \"|0110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0110>"
              amplitude: {"real": 0.8660254037844387, "imaginary": 0}
            - basis: "|1011>"
              amplitude: {"real": 0.49999999999999994, "imaginary": 0}
  - id: "basis-0111"
    setup_commands:
      - "qni state set \"|0111>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0111>"
              amplitude: {"real": 0.8660254037844387, "imaginary": 0}
            - basis: "|1010>"
              amplitude: {"real": 0.49999999999999994, "imaginary": 0}
  - id: "basis-1000"
    setup_commands:
      - "qni state set \"|1000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0101>"
              amplitude: {"real": 0.49999999999999994, "imaginary": 0}
            - basis: "|1000>"
              amplitude: {"real": 0.8660254037844387, "imaginary": 0}
  - id: "basis-1001"
    setup_commands:
      - "qni state set \"|1001>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0100>"
              amplitude: {"real": 0.49999999999999994, "imaginary": 0}
            - basis: "|1001>"
              amplitude: {"real": 0.8660254037844387, "imaginary": 0}
  - id: "basis-1010"
    setup_commands:
      - "qni state set \"|1010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0111>"
              amplitude: {"real": -0.49999999999999994, "imaginary": 0}
            - basis: "|1010>"
              amplitude: {"real": 0.8660254037844387, "imaginary": 0}
  - id: "basis-1011"
    setup_commands:
      - "qni state set \"|1011>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0110>"
              amplitude: {"real": -0.49999999999999994, "imaginary": 0}
            - basis: "|1011>"
              amplitude: {"real": 0.8660254037844387, "imaginary": 0}
  - id: "basis-1100"
    setup_commands:
      - "qni state set \"|1100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0001>"
              amplitude: {"real": -0.49999999999999994, "imaginary": 0}
            - basis: "|1100>"
              amplitude: {"real": 0.8660254037844387, "imaginary": 0}
  - id: "basis-1101"
    setup_commands:
      - "qni state set \"|1101>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000>"
              amplitude: {"real": -0.49999999999999994, "imaginary": 0}
            - basis: "|1101>"
              amplitude: {"real": 0.8660254037844387, "imaginary": 0}
  - id: "basis-1110"
    setup_commands:
      - "qni state set \"|1110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0011>"
              amplitude: {"real": 0.49999999999999994, "imaginary": 0}
            - basis: "|1110>"
              amplitude: {"real": 0.8660254037844387, "imaginary": 0}
  - id: "basis-1111"
    setup_commands:
      - "qni state set \"|1111>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0010>"
              amplitude: {"real": 0.49999999999999994, "imaginary": 0}
            - basis: "|1111>"
              amplitude: {"real": 0.8660254037844387, "imaginary": 0}
---

# 異なるパウリ軸にまたがる四線の回転

四線の任意の入力にユニタリ `exp(−iπ P/6)` を作用させる。ここで `P = X ⊗ Y ⊗ Z ⊗ X` は ket の左端の `q0` から `q3` までの作用を並べたものとする。`Y|0⟩ = i|1⟩`、`Y|1⟩ = −i|0⟩` の規約を使う。回転ゲートの角度 `θ` は `exp(−iθσ/2)` の `θ` とする。

四線のみで複数線の積に対する回転を実現し、出力も元の線順で返す。全体位相を含めてこの演算に一致させる。

使用できるゲートは `H`、`Rx`、`Rz`、`CNOT`。提出は中立回路 JSON とし、操作は最大 256 個。
