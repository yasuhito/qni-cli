---
id: timelimit-pilot/reversible/restore-work/01
title: 円環の半開区間を標識する
qubits: 7
available_gates:
  - X(target)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
allowed_commands:
  - qni add
grading_cases:
  - id: input-0000000
    setup_commands:
      - "qni state set '1|0000000>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0000000>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0000001
    setup_commands:
      - "qni state set '1|0000001>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0000001>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0000010
    setup_commands:
      - "qni state set '1|0000010>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0000010>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0000011
    setup_commands:
      - "qni state set '1|0000011>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0000011>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0000100
    setup_commands:
      - "qni state set '1|0000100>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0000100>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0000101
    setup_commands:
      - "qni state set '1|0000101>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0000101>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0000110
    setup_commands:
      - "qni state set '1|0000110>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0000110>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0000111
    setup_commands:
      - "qni state set '1|0000111>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0000111>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0001000
    setup_commands:
      - "qni state set '1|0001000>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0001000>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0001001
    setup_commands:
      - "qni state set '1|0001001>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0001001>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0001010
    setup_commands:
      - "qni state set '1|0001010>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0001010>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0001011
    setup_commands:
      - "qni state set '1|0001011>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0001011>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0001100
    setup_commands:
      - "qni state set '1|0001100>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0001110>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0001101
    setup_commands:
      - "qni state set '1|0001101>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0001111>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0001110
    setup_commands:
      - "qni state set '1|0001110>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0001100>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0001111
    setup_commands:
      - "qni state set '1|0001111>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0001101>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0010000
    setup_commands:
      - "qni state set '1|0010000>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0010000>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0010001
    setup_commands:
      - "qni state set '1|0010001>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0010001>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0010010
    setup_commands:
      - "qni state set '1|0010010>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0010010>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0010011
    setup_commands:
      - "qni state set '1|0010011>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0010011>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0010100
    setup_commands:
      - "qni state set '1|0010100>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0010100>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0010101
    setup_commands:
      - "qni state set '1|0010101>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0010101>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0010110
    setup_commands:
      - "qni state set '1|0010110>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0010110>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0010111
    setup_commands:
      - "qni state set '1|0010111>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0010111>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0011000
    setup_commands:
      - "qni state set '1|0011000>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0011000>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0011001
    setup_commands:
      - "qni state set '1|0011001>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0011001>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0011010
    setup_commands:
      - "qni state set '1|0011010>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0011010>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0011011
    setup_commands:
      - "qni state set '1|0011011>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0011011>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0011100
    setup_commands:
      - "qni state set '1|0011100>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0011110>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0011101
    setup_commands:
      - "qni state set '1|0011101>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0011111>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0011110
    setup_commands:
      - "qni state set '1|0011110>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0011100>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0011111
    setup_commands:
      - "qni state set '1|0011111>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0011101>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0100000
    setup_commands:
      - "qni state set '1|0100000>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0100000>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0100001
    setup_commands:
      - "qni state set '1|0100001>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0100001>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0100010
    setup_commands:
      - "qni state set '1|0100010>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0100010>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0100011
    setup_commands:
      - "qni state set '1|0100011>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0100011>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0100100
    setup_commands:
      - "qni state set '1|0100100>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0100100>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0100101
    setup_commands:
      - "qni state set '1|0100101>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0100101>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0100110
    setup_commands:
      - "qni state set '1|0100110>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0100110>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0100111
    setup_commands:
      - "qni state set '1|0100111>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0100111>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0101000
    setup_commands:
      - "qni state set '1|0101000>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0101000>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0101001
    setup_commands:
      - "qni state set '1|0101001>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0101001>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0101010
    setup_commands:
      - "qni state set '1|0101010>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0101010>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0101011
    setup_commands:
      - "qni state set '1|0101011>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0101011>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0101100
    setup_commands:
      - "qni state set '1|0101100>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0101110>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0101101
    setup_commands:
      - "qni state set '1|0101101>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0101111>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0101110
    setup_commands:
      - "qni state set '1|0101110>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0101100>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0101111
    setup_commands:
      - "qni state set '1|0101111>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0101101>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0110000
    setup_commands:
      - "qni state set '1|0110000>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0110000>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0110001
    setup_commands:
      - "qni state set '1|0110001>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0110001>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0110010
    setup_commands:
      - "qni state set '1|0110010>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0110010>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0110011
    setup_commands:
      - "qni state set '1|0110011>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0110011>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0110100
    setup_commands:
      - "qni state set '1|0110100>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0110100>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0110101
    setup_commands:
      - "qni state set '1|0110101>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0110101>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0110110
    setup_commands:
      - "qni state set '1|0110110>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0110110>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0110111
    setup_commands:
      - "qni state set '1|0110111>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0110111>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0111000
    setup_commands:
      - "qni state set '1|0111000>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0111000>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0111001
    setup_commands:
      - "qni state set '1|0111001>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0111001>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0111010
    setup_commands:
      - "qni state set '1|0111010>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0111010>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0111011
    setup_commands:
      - "qni state set '1|0111011>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0111011>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0111100
    setup_commands:
      - "qni state set '1|0111100>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0111100>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0111101
    setup_commands:
      - "qni state set '1|0111101>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0111101>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0111110
    setup_commands:
      - "qni state set '1|0111110>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0111110>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0111111
    setup_commands:
      - "qni state set '1|0111111>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0111111>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1000000
    setup_commands:
      - "qni state set '1|1000000>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1000000>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1000001
    setup_commands:
      - "qni state set '1|1000001>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1000001>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1000010
    setup_commands:
      - "qni state set '1|1000010>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1000010>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1000011
    setup_commands:
      - "qni state set '1|1000011>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1000011>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1000100
    setup_commands:
      - "qni state set '1|1000100>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1000100>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1000101
    setup_commands:
      - "qni state set '1|1000101>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1000101>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1000110
    setup_commands:
      - "qni state set '1|1000110>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1000110>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1000111
    setup_commands:
      - "qni state set '1|1000111>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1000111>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1001000
    setup_commands:
      - "qni state set '1|1001000>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1001000>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1001001
    setup_commands:
      - "qni state set '1|1001001>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1001001>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1001010
    setup_commands:
      - "qni state set '1|1001010>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1001010>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1001011
    setup_commands:
      - "qni state set '1|1001011>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1001011>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1001100
    setup_commands:
      - "qni state set '1|1001100>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1001100>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1001101
    setup_commands:
      - "qni state set '1|1001101>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1001101>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1001110
    setup_commands:
      - "qni state set '1|1001110>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1001110>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1001111
    setup_commands:
      - "qni state set '1|1001111>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1001111>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1010000
    setup_commands:
      - "qni state set '1|1010000>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1010000>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1010001
    setup_commands:
      - "qni state set '1|1010001>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1010001>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1010010
    setup_commands:
      - "qni state set '1|1010010>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1010010>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1010011
    setup_commands:
      - "qni state set '1|1010011>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1010011>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1010100
    setup_commands:
      - "qni state set '1|1010100>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1010100>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1010101
    setup_commands:
      - "qni state set '1|1010101>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1010101>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1010110
    setup_commands:
      - "qni state set '1|1010110>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1010110>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1010111
    setup_commands:
      - "qni state set '1|1010111>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1010111>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1011000
    setup_commands:
      - "qni state set '1|1011000>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1011000>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1011001
    setup_commands:
      - "qni state set '1|1011001>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1011001>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1011010
    setup_commands:
      - "qni state set '1|1011010>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1011010>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1011011
    setup_commands:
      - "qni state set '1|1011011>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1011011>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1011100
    setup_commands:
      - "qni state set '1|1011100>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1011110>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1011101
    setup_commands:
      - "qni state set '1|1011101>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1011111>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1011110
    setup_commands:
      - "qni state set '1|1011110>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1011100>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1011111
    setup_commands:
      - "qni state set '1|1011111>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1011101>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1100000
    setup_commands:
      - "qni state set '1|1100000>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1100000>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1100001
    setup_commands:
      - "qni state set '1|1100001>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1100001>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1100010
    setup_commands:
      - "qni state set '1|1100010>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1100010>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1100011
    setup_commands:
      - "qni state set '1|1100011>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1100011>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1100100
    setup_commands:
      - "qni state set '1|1100100>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1100100>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1100101
    setup_commands:
      - "qni state set '1|1100101>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1100101>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1100110
    setup_commands:
      - "qni state set '1|1100110>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1100110>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1100111
    setup_commands:
      - "qni state set '1|1100111>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1100111>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1101000
    setup_commands:
      - "qni state set '1|1101000>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1101000>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1101001
    setup_commands:
      - "qni state set '1|1101001>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1101001>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1101010
    setup_commands:
      - "qni state set '1|1101010>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1101010>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1101011
    setup_commands:
      - "qni state set '1|1101011>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1101011>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1101100
    setup_commands:
      - "qni state set '1|1101100>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1101110>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1101101
    setup_commands:
      - "qni state set '1|1101101>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1101111>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1101110
    setup_commands:
      - "qni state set '1|1101110>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1101100>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1101111
    setup_commands:
      - "qni state set '1|1101111>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1101101>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1110000
    setup_commands:
      - "qni state set '1|1110000>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1110000>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1110001
    setup_commands:
      - "qni state set '1|1110001>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1110001>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1110010
    setup_commands:
      - "qni state set '1|1110010>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1110010>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1110011
    setup_commands:
      - "qni state set '1|1110011>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1110011>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1110100
    setup_commands:
      - "qni state set '1|1110100>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1110100>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1110101
    setup_commands:
      - "qni state set '1|1110101>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1110101>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1110110
    setup_commands:
      - "qni state set '1|1110110>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1110110>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1110111
    setup_commands:
      - "qni state set '1|1110111>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1110111>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1111000
    setup_commands:
      - "qni state set '1|1111000>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1111000>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1111001
    setup_commands:
      - "qni state set '1|1111001>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1111001>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1111010
    setup_commands:
      - "qni state set '1|1111010>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1111010>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1111011
    setup_commands:
      - "qni state set '1|1111011>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1111011>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1111100
    setup_commands:
      - "qni state set '1|1111100>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1111110>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1111101
    setup_commands:
      - "qni state set '1|1111101>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1111111>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1111110
    setup_commands:
      - "qni state set '1|1111110>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1111100>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1111111
    setup_commands:
      - "qni state set '1|1111111>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1111101>", amplitude: {real: 1, imaginary: 0}}
---

# 円環の半開区間を標識する

7本の量子ビットを使い、ket の左端から順に `q0, q1, q2, q3, q4, q5, q6` とします。基底入力を `|h m l e f t d>` と書きます。先頭3ビットは重みが順に 4、2、1 の整数レジスタで、`x = 4h + 2m + l` です。`e` と `f` は独立した許可ビット、`t` は標識ビット、`d` は借用ビットです。それぞれ1ビットとして扱います。

整数 0 から 7 をこの順に並べた円環で、5から正方向に進んで3の直前までを半開区間とします。つまり、`(x - 5) mod 8` の 0 以上 7 以下の剰余が 6 未満なら区間内です。始点の5は区間内、終点の3は区間外です。

`e = f = 1` かつ `x` が区間内なら `t` を反転し、それ以外では `t` を保持してください。`x, e, f` は入力値を保持し、作業に使える `d` は入力時の値に戻してください。`d` の初期値は任意で、7ビットすべてについて 0 と 1 の全組合せが定義域です。各基底入力を指定の出力 ket へ振幅 `+1` で写してください。重ね合わせへの作用はその線形拡張とし、全体位相も固定します。

使用できるゲートは `X(target)`、`CNOT(control, target)`、`Toffoli(control1, control2, target)` です。制御は指定されたビットがすべて1のときに有効です。提出は `operations` だけを持つ回路 JSON とし、配列順に実行します。
