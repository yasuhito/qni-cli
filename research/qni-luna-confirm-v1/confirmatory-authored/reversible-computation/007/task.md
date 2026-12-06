---
id: confirmatory-authored/reversible-computation/007
title: 方向つき比較交換と交換履歴
qubits: 7
available_gates:
  - X(target)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
  - MCX(controls, target)
allowed_commands:
  - qni add
grading_cases:
  - id: input-000
    setup_commands:
      - "qni state set \"1|0000000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000000>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-001
    setup_commands:
      - "qni state set \"1|0000100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000100>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-002
    setup_commands:
      - "qni state set \"1|0001000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0001000>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-003
    setup_commands:
      - "qni state set \"1|0001100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0100110>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-004
    setup_commands:
      - "qni state set \"1|0010000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0010000>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-005
    setup_commands:
      - "qni state set \"1|0010100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1000110>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-006
    setup_commands:
      - "qni state set \"1|0011000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0011000>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-007
    setup_commands:
      - "qni state set \"1|0011100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1100110>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-008
    setup_commands:
      - "qni state set \"1|0100000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0001010>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-009
    setup_commands:
      - "qni state set \"1|0100100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0100100>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-010
    setup_commands:
      - "qni state set \"1|0101000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0101000>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-011
    setup_commands:
      - "qni state set \"1|0101100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0101100>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-012
    setup_commands:
      - "qni state set \"1|0110000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0110000>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-013
    setup_commands:
      - "qni state set \"1|0110100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1001110>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-014
    setup_commands:
      - "qni state set \"1|0111000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0111000>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-015
    setup_commands:
      - "qni state set \"1|0111100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1101110>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-016
    setup_commands:
      - "qni state set \"1|1000000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0010010>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-017
    setup_commands:
      - "qni state set \"1|1000100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1000100>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-018
    setup_commands:
      - "qni state set \"1|1001000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0110010>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-019
    setup_commands:
      - "qni state set \"1|1001100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1001100>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-020
    setup_commands:
      - "qni state set \"1|1010000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1010000>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-021
    setup_commands:
      - "qni state set \"1|1010100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1010100>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-022
    setup_commands:
      - "qni state set \"1|1011000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1011000>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-023
    setup_commands:
      - "qni state set \"1|1011100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1110110>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-024
    setup_commands:
      - "qni state set \"1|1100000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0011010>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-025
    setup_commands:
      - "qni state set \"1|1100100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1100100>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-026
    setup_commands:
      - "qni state set \"1|1101000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0111010>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-027
    setup_commands:
      - "qni state set \"1|1101100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1101100>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-028
    setup_commands:
      - "qni state set \"1|1110000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1011010>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-029
    setup_commands:
      - "qni state set \"1|1110100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1110100>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-030
    setup_commands:
      - "qni state set \"1|1111000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1111000>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-031
    setup_commands:
      - "qni state set \"1|1111100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1111100>"
              amplitude: {real: 1, imaginary: 0}
---

# 方向つき比較交換と交換履歴

7本の ket を `q0` から `q6` の順に並べます。最初の二線を整数 A、続く二線を整数 B とし、それぞれ左側を上位桁とします。`q4` のビット m が 0 なら A,B を昇順に、1 なら降順に並べてください。比較は厳密に行い、交換した場合だけ履歴ビット `q5` に 1 を書きます。A=B なら履歴は 0 です。m を保持し、A、B、m の任意の値およびその重ね合わせに作用させます。

`q5,q6` はともに `|0>` で始めます。履歴を `q5` に残し、作業用の `q6` を `|0>` に戻してください。出力は全体位相も含めて指定の振幅に合わせてください。使用できるゲートは `X`、`CNOT`、`Toffoli`、`MCX` です。
