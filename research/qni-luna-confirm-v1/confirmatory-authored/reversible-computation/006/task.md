---
id: confirmatory-authored/reversible-computation/006
title: 隣接する点灯ペアの奇偶を位相に記録する
qubits: 5
available_gates:
  - Toffoli(control1, control2, target)
  - T(target)
allowed_commands:
  - qni add
grading_cases:
  - id: input-000
    setup_commands:
      - "qni state set \"1|00000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00000>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-001
    setup_commands:
      - "qni state set \"1|00010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00010>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-002
    setup_commands:
      - "qni state set \"1|00100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00100>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-003
    setup_commands:
      - "qni state set \"1|00110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00110>"
              amplitude: {real: 0.7071067811865476, imaginary: 0.7071067811865475}
  - id: input-004
    setup_commands:
      - "qni state set \"1|01000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|01000>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-005
    setup_commands:
      - "qni state set \"1|01010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|01010>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-006
    setup_commands:
      - "qni state set \"1|01100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|01100>"
              amplitude: {real: 0.7071067811865476, imaginary: 0.7071067811865475}
  - id: input-007
    setup_commands:
      - "qni state set \"1|01110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|01110>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-008
    setup_commands:
      - "qni state set \"1|10000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|10000>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-009
    setup_commands:
      - "qni state set \"1|10010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|10010>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-010
    setup_commands:
      - "qni state set \"1|10100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|10100>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-011
    setup_commands:
      - "qni state set \"1|10110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|10110>"
              amplitude: {real: 0.7071067811865476, imaginary: 0.7071067811865475}
  - id: input-012
    setup_commands:
      - "qni state set \"1|11000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|11000>"
              amplitude: {real: 0.7071067811865476, imaginary: 0.7071067811865475}
  - id: input-013
    setup_commands:
      - "qni state set \"1|11010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|11010>"
              amplitude: {real: 0.7071067811865476, imaginary: 0.7071067811865475}
  - id: input-014
    setup_commands:
      - "qni state set \"1|11100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|11100>"
              amplitude: {real: 1, imaginary: 0}
  - id: input-015
    setup_commands:
      - "qni state set \"1|11110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|11110>"
              amplitude: {real: 0.7071067811865476, imaginary: 0.7071067811865475}
---

# 隣接する点灯ペアの奇偶を位相に記録する

左から `q0,q1,q2,q3,q4` を並べます。`q0`〜`q3` は一列の四つの点灯ビット a,b,c,d です。両方が 1 の隣接ペアを (a,b)、(b,c)、(c,d) の三つから数えてください。個数が奇数ならその基底成分に `exp(iπ/4)`、偶数なら `1` を掛けます。データビットは保持し、任意のデータの重ね合わせに同じ作用をさせてください。端同士 (d,a) は隣接しません。

`q4` は `|0>` で始め、処理後は `|0>` に戻してください。出力は全体位相も含めて指定の振幅に合わせてください。使用できるゲートは `Toffoli`、`T` です。
