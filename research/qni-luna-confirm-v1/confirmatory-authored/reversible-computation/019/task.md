---
id: confirmatory-authored/reversible-computation/019
title: 折り返しを除く後続値オラクル
qubits: 8
available_gates:
  - X(target)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
  - MCX(controls, target)
allowed_commands:
  - qni add
grading_cases:
  - id: basis-00000000
    setup_commands:
      - qni state set "1|00000000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00000000>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-00000010
    setup_commands:
      - qni state set "1|00000010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00000010>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-00000100
    setup_commands:
      - qni state set "1|00000100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00000110>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-00000110
    setup_commands:
      - qni state set "1|00000110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00000100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-00001000
    setup_commands:
      - qni state set "1|00001000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00001000>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-00001010
    setup_commands:
      - qni state set "1|00001010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00001010>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-00001100
    setup_commands:
      - qni state set "1|00001100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00001100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-00001110
    setup_commands:
      - qni state set "1|00001110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00001110>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-00010000
    setup_commands:
      - qni state set "1|00010000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00010000>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-00010010
    setup_commands:
      - qni state set "1|00010010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00010010>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-00010100
    setup_commands:
      - qni state set "1|00010100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00010100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-00010110
    setup_commands:
      - qni state set "1|00010110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00010110>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-00011000
    setup_commands:
      - qni state set "1|00011000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00011000>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-00011010
    setup_commands:
      - qni state set "1|00011010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00011010>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-00011100
    setup_commands:
      - qni state set "1|00011100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00011100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-00011110
    setup_commands:
      - qni state set "1|00011110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00011110>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-00100000
    setup_commands:
      - qni state set "1|00100000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00100000>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-00100010
    setup_commands:
      - qni state set "1|00100010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00100010>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-00100100
    setup_commands:
      - qni state set "1|00100100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00100100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-00100110
    setup_commands:
      - qni state set "1|00100110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00100110>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-00101000
    setup_commands:
      - qni state set "1|00101000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00101010>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-00101010
    setup_commands:
      - qni state set "1|00101010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00101000>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-00101100
    setup_commands:
      - qni state set "1|00101100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00101100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-00101110
    setup_commands:
      - qni state set "1|00101110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00101110>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-00110000
    setup_commands:
      - qni state set "1|00110000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00110000>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-00110010
    setup_commands:
      - qni state set "1|00110010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00110010>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-00110100
    setup_commands:
      - qni state set "1|00110100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00110100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-00110110
    setup_commands:
      - qni state set "1|00110110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00110110>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-00111000
    setup_commands:
      - qni state set "1|00111000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00111000>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-00111010
    setup_commands:
      - qni state set "1|00111010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00111010>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-00111100
    setup_commands:
      - qni state set "1|00111100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00111100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-00111110
    setup_commands:
      - qni state set "1|00111110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00111110>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-01000000
    setup_commands:
      - qni state set "1|01000000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|01000000>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-01000010
    setup_commands:
      - qni state set "1|01000010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|01000010>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-01000100
    setup_commands:
      - qni state set "1|01000100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|01000100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-01000110
    setup_commands:
      - qni state set "1|01000110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|01000110>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-01001000
    setup_commands:
      - qni state set "1|01001000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|01001000>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-01001010
    setup_commands:
      - qni state set "1|01001010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|01001010>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-01001100
    setup_commands:
      - qni state set "1|01001100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|01001110>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-01001110
    setup_commands:
      - qni state set "1|01001110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|01001100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-01010000
    setup_commands:
      - qni state set "1|01010000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|01010000>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-01010010
    setup_commands:
      - qni state set "1|01010010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|01010010>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-01010100
    setup_commands:
      - qni state set "1|01010100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|01010100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-01010110
    setup_commands:
      - qni state set "1|01010110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|01010110>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-01011000
    setup_commands:
      - qni state set "1|01011000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|01011000>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-01011010
    setup_commands:
      - qni state set "1|01011010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|01011010>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-01011100
    setup_commands:
      - qni state set "1|01011100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|01011100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-01011110
    setup_commands:
      - qni state set "1|01011110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|01011110>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-01100000
    setup_commands:
      - qni state set "1|01100000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|01100000>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-01100010
    setup_commands:
      - qni state set "1|01100010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|01100010>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-01100100
    setup_commands:
      - qni state set "1|01100100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|01100100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-01100110
    setup_commands:
      - qni state set "1|01100110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|01100110>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-01101000
    setup_commands:
      - qni state set "1|01101000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|01101000>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-01101010
    setup_commands:
      - qni state set "1|01101010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|01101010>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-01101100
    setup_commands:
      - qni state set "1|01101100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|01101100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-01101110
    setup_commands:
      - qni state set "1|01101110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|01101110>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-01110000
    setup_commands:
      - qni state set "1|01110000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|01110010>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-01110010
    setup_commands:
      - qni state set "1|01110010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|01110000>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-01110100
    setup_commands:
      - qni state set "1|01110100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|01110100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-01110110
    setup_commands:
      - qni state set "1|01110110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|01110110>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-01111000
    setup_commands:
      - qni state set "1|01111000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|01111000>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-01111010
    setup_commands:
      - qni state set "1|01111010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|01111010>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-01111100
    setup_commands:
      - qni state set "1|01111100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|01111100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-01111110
    setup_commands:
      - qni state set "1|01111110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|01111110>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-10000000
    setup_commands:
      - qni state set "1|10000000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|10000000>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-10000010
    setup_commands:
      - qni state set "1|10000010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|10000010>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-10000100
    setup_commands:
      - qni state set "1|10000100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|10000100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-10000110
    setup_commands:
      - qni state set "1|10000110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|10000110>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-10001000
    setup_commands:
      - qni state set "1|10001000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|10001000>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-10001010
    setup_commands:
      - qni state set "1|10001010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|10001010>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-10001100
    setup_commands:
      - qni state set "1|10001100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|10001100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-10001110
    setup_commands:
      - qni state set "1|10001110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|10001110>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-10010000
    setup_commands:
      - qni state set "1|10010000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|10010000>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-10010010
    setup_commands:
      - qni state set "1|10010010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|10010010>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-10010100
    setup_commands:
      - qni state set "1|10010100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|10010110>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-10010110
    setup_commands:
      - qni state set "1|10010110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|10010100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-10011000
    setup_commands:
      - qni state set "1|10011000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|10011000>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-10011010
    setup_commands:
      - qni state set "1|10011010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|10011010>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-10011100
    setup_commands:
      - qni state set "1|10011100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|10011100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-10011110
    setup_commands:
      - qni state set "1|10011110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|10011110>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-10100000
    setup_commands:
      - qni state set "1|10100000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|10100000>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-10100010
    setup_commands:
      - qni state set "1|10100010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|10100010>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-10100100
    setup_commands:
      - qni state set "1|10100100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|10100100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-10100110
    setup_commands:
      - qni state set "1|10100110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|10100110>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-10101000
    setup_commands:
      - qni state set "1|10101000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|10101000>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-10101010
    setup_commands:
      - qni state set "1|10101010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|10101010>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-10101100
    setup_commands:
      - qni state set "1|10101100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|10101100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-10101110
    setup_commands:
      - qni state set "1|10101110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|10101110>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-10110000
    setup_commands:
      - qni state set "1|10110000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|10110000>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-10110010
    setup_commands:
      - qni state set "1|10110010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|10110010>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-10110100
    setup_commands:
      - qni state set "1|10110100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|10110100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-10110110
    setup_commands:
      - qni state set "1|10110110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|10110110>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-10111000
    setup_commands:
      - qni state set "1|10111000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|10111010>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-10111010
    setup_commands:
      - qni state set "1|10111010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|10111000>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-10111100
    setup_commands:
      - qni state set "1|10111100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|10111100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-10111110
    setup_commands:
      - qni state set "1|10111110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|10111110>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-11000000
    setup_commands:
      - qni state set "1|11000000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|11000000>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-11000010
    setup_commands:
      - qni state set "1|11000010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|11000010>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-11000100
    setup_commands:
      - qni state set "1|11000100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|11000100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-11000110
    setup_commands:
      - qni state set "1|11000110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|11000110>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-11001000
    setup_commands:
      - qni state set "1|11001000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|11001000>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-11001010
    setup_commands:
      - qni state set "1|11001010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|11001010>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-11001100
    setup_commands:
      - qni state set "1|11001100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|11001100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-11001110
    setup_commands:
      - qni state set "1|11001110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|11001110>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-11010000
    setup_commands:
      - qni state set "1|11010000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|11010000>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-11010010
    setup_commands:
      - qni state set "1|11010010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|11010010>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-11010100
    setup_commands:
      - qni state set "1|11010100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|11010100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-11010110
    setup_commands:
      - qni state set "1|11010110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|11010110>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-11011000
    setup_commands:
      - qni state set "1|11011000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|11011000>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-11011010
    setup_commands:
      - qni state set "1|11011010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|11011010>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-11011100
    setup_commands:
      - qni state set "1|11011100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|11011110>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-11011110
    setup_commands:
      - qni state set "1|11011110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|11011100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-11100000
    setup_commands:
      - qni state set "1|11100000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|11100000>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-11100010
    setup_commands:
      - qni state set "1|11100010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|11100010>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-11100100
    setup_commands:
      - qni state set "1|11100100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|11100100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-11100110
    setup_commands:
      - qni state set "1|11100110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|11100110>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-11101000
    setup_commands:
      - qni state set "1|11101000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|11101000>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-11101010
    setup_commands:
      - qni state set "1|11101010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|11101010>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-11101100
    setup_commands:
      - qni state set "1|11101100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|11101100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-11101110
    setup_commands:
      - qni state set "1|11101110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|11101110>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-11110000
    setup_commands:
      - qni state set "1|11110000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|11110000>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-11110010
    setup_commands:
      - qni state set "1|11110010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|11110010>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-11110100
    setup_commands:
      - qni state set "1|11110100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|11110100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-11110110
    setup_commands:
      - qni state set "1|11110110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|11110110>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-11111000
    setup_commands:
      - qni state set "1|11111000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|11111000>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-11111010
    setup_commands:
      - qni state set "1|11111010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|11111010>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-11111100
    setup_commands:
      - qni state set "1|11111100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|11111100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-11111110
    setup_commands:
      - qni state set "1|11111110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|11111110>"
              amplitude: {real: 1.0, imaginary: 0.0}
---

左から `|a₂ a₁ a₀ b₂ b₁ b₀ t w>`。上位桁を左にした三ビット整数を A、B と読む。通常の整数として B=A+1 が成り立つ場合だけ、任意の初期値を持つ t を反転する。例えば A=7 に後続値はなく、B=0 の場合も反転しない。A と B は保持し、初期状態 `|0>` の補助線 w を `|0>` に返す。

w=0 の全計算基底入力で出力係数は +1 とする。その重ね合わせには線形に作用し、全体位相の差も許さない。使用できるゲートは X、CNOT、Toffoli、MCX。
