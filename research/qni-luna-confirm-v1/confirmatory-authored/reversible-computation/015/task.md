---
id: confirmatory-authored/reversible-computation/015
title: 重みが正確に二の成分を標識する位相オラクル
qubits: 6
available_gates:
  - X(target)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
  - CZ(control, target)
  - Z(target)
allowed_commands:
  - qni add
grading_cases:
  - id: basis-000000
    setup_commands:
      - qni state set "1|000000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|000000>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-000100
    setup_commands:
      - qni state set "1|000100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|000100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-001000
    setup_commands:
      - qni state set "1|001000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|001000>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-001100
    setup_commands:
      - qni state set "1|001100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|001100>"
              amplitude: {real: -1.0, imaginary: 0.0}
  - id: basis-010000
    setup_commands:
      - qni state set "1|010000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|010000>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-010100
    setup_commands:
      - qni state set "1|010100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|010100>"
              amplitude: {real: -1.0, imaginary: 0.0}
  - id: basis-011000
    setup_commands:
      - qni state set "1|011000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|011000>"
              amplitude: {real: -1.0, imaginary: 0.0}
  - id: basis-011100
    setup_commands:
      - qni state set "1|011100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|011100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-100000
    setup_commands:
      - qni state set "1|100000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|100000>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-100100
    setup_commands:
      - qni state set "1|100100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|100100>"
              amplitude: {real: -1.0, imaginary: 0.0}
  - id: basis-101000
    setup_commands:
      - qni state set "1|101000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|101000>"
              amplitude: {real: -1.0, imaginary: 0.0}
  - id: basis-101100
    setup_commands:
      - qni state set "1|101100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|101100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-110000
    setup_commands:
      - qni state set "1|110000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|110000>"
              amplitude: {real: -1.0, imaginary: 0.0}
  - id: basis-110100
    setup_commands:
      - qni state set "1|110100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|110100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-111000
    setup_commands:
      - qni state set "1|111000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|111000>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-111100
    setup_commands:
      - qni state set "1|111100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|111100>"
              amplitude: {real: 1.0, imaginary: 0.0}
---

四データ線を左から `q0, q1, q2, q3` とし、その右に初期状態 `|00>` の補助線 `q4, q5` を置く。データ中の 1 がちょうど二つの場合にだけ −1 の位相因子を掛け、ほかの場合には +1 を掛ける。データ自体は変更せず、補助線は `|00>` に戻す。

条件は全データ基底とその重ね合わせに対して成り立ち、共通の全体位相の差も許さない。使用できるゲートは X、CNOT、Toffoli、CZ、Z。
