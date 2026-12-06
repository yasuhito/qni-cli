---
id: confirmatory-authored/qft/039
title: 条件が重なると追加で借りる循環減算
qubits: 6
available_gates:
  - H(target)
  - ControlledPhase(angle, control, target)
  - SWAP(target1, target2)
  - Toffoli(control1, control2, target)
allowed_commands:
  - qni add
grading_cases:
  - id: input-000
    setup_commands:
      - "qni state set \"1|000000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|000000>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-001
    setup_commands:
      - "qni state set \"1|000010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|000010>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-002
    setup_commands:
      - "qni state set \"1|000100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|000100>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-003
    setup_commands:
      - "qni state set \"1|000110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|000110>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-004
    setup_commands:
      - "qni state set \"1|001000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|001000>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-005
    setup_commands:
      - "qni state set \"1|001010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|001010>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-006
    setup_commands:
      - "qni state set \"1|001100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|001100>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-007
    setup_commands:
      - "qni state set \"1|001110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|001110>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-008
    setup_commands:
      - "qni state set \"1|010000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|011100>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-009
    setup_commands:
      - "qni state set \"1|010010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|011110>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-010
    setup_commands:
      - "qni state set \"1|010100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|010000>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-011
    setup_commands:
      - "qni state set \"1|010110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|010010>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-012
    setup_commands:
      - "qni state set \"1|011000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|010100>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-013
    setup_commands:
      - "qni state set \"1|011010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|010110>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-014
    setup_commands:
      - "qni state set \"1|011100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|011000>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-015
    setup_commands:
      - "qni state set \"1|011110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|011010>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-016
    setup_commands:
      - "qni state set \"1|100000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|101110>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-017
    setup_commands:
      - "qni state set \"1|100010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|100000>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-018
    setup_commands:
      - "qni state set \"1|100100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|100010>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-019
    setup_commands:
      - "qni state set \"1|100110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|100100>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-020
    setup_commands:
      - "qni state set \"1|101000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|100110>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-021
    setup_commands:
      - "qni state set \"1|101010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|101000>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-022
    setup_commands:
      - "qni state set \"1|101100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|101010>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-023
    setup_commands:
      - "qni state set \"1|101110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|101100>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-024
    setup_commands:
      - "qni state set \"1|110000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|111000>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-025
    setup_commands:
      - "qni state set \"1|110010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|111010>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-026
    setup_commands:
      - "qni state set \"1|110100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|111100>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-027
    setup_commands:
      - "qni state set \"1|110110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|111110>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-028
    setup_commands:
      - "qni state set \"1|111000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|110000>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-029
    setup_commands:
      - "qni state set \"1|111010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|110010>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-030
    setup_commands:
      - "qni state set \"1|111100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|110100>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-031
    setup_commands:
      - "qni state set \"1|111110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|110110>"
              amplitude: {real: 1, imaginary: 0}
---

# 条件が重なると追加で借りる循環減算

6本の ket は左から `q0,q1,q2,q3,q4,q5` です。`q0,q1` に制御データ a,b を置き、`q2,q3,q4` を上位から整数 z の3桁として読みます。a,b と z の各値とそれらの重ね合わせに対し、次の写像を実装してください。

`|a,b,z,0> → |a,b,(z−a−2b−ab) mod 8,0>`

積 ab は通常のビットの積です。例えば a=b=1 かつ z=1 の結果の整数は 5 です。

`q5` は `|0>` で始める補助ビットで、最後に `|0>` として返してください。出力は全体位相も含めて指定の振幅に合わせてください。使用できるゲートは `H`、`ControlledPhase`、`SWAP`、`Toffoli` です。
