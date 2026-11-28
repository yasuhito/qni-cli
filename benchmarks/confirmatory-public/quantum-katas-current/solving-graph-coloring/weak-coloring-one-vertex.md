---
id: confirmatory-public/quantum-katas-current/solving-graph-coloring/weak-coloring-one-vertex
title: 指定頂点の弱彩色を標識する
source: https://github.com/microsoft/qsharp/blob/0e58afc2fbb3fb8db806412b045acc0c675f8ce3/katas/content/solving_graph_coloring/weak_coloring_one_vertex/index.md
qubits: 7
family: reversible-computation
difficulty: advanced
available_gates:
  - CNOT(control, target)
  - MCX(controls, target)
  - SWAP(target1, target2)
  - Toffoli(control1, control2, target)
  - X(target)
allowed_commands:
  - qni add
grading_cases:
  - id: basis-0000000
    setup_commands:
      - qni state set |0000000>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0000000>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0000001
    setup_commands:
      - qni state set |0000001>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0000001>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0000010
    setup_commands:
      - qni state set |0000010>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0000011>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0000011
    setup_commands:
      - qni state set |0000011>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0000010>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0000100
    setup_commands:
      - qni state set |0000100>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0000101>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0000101
    setup_commands:
      - qni state set |0000101>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0000100>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0000110
    setup_commands:
      - qni state set |0000110>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0000111>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0000111
    setup_commands:
      - qni state set |0000111>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0000110>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0001000
    setup_commands:
      - qni state set |0001000>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0001001>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0001001
    setup_commands:
      - qni state set |0001001>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0001000>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0001010
    setup_commands:
      - qni state set |0001010>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0001011>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0001011
    setup_commands:
      - qni state set |0001011>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0001010>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0001100
    setup_commands:
      - qni state set |0001100>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0001101>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0001101
    setup_commands:
      - qni state set |0001101>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0001100>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0001110
    setup_commands:
      - qni state set |0001110>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0001111>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0001111
    setup_commands:
      - qni state set |0001111>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0001110>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0010000
    setup_commands:
      - qni state set |0010000>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0010001>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0010001
    setup_commands:
      - qni state set |0010001>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0010000>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0010010
    setup_commands:
      - qni state set |0010010>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0010011>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0010011
    setup_commands:
      - qni state set |0010011>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0010010>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0010100
    setup_commands:
      - qni state set |0010100>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0010101>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0010101
    setup_commands:
      - qni state set |0010101>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0010100>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0010110
    setup_commands:
      - qni state set |0010110>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0010111>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0010111
    setup_commands:
      - qni state set |0010111>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0010110>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0011000
    setup_commands:
      - qni state set |0011000>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0011001>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0011001
    setup_commands:
      - qni state set |0011001>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0011000>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0011010
    setup_commands:
      - qni state set |0011010>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0011011>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0011011
    setup_commands:
      - qni state set |0011011>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0011010>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0011100
    setup_commands:
      - qni state set |0011100>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0011101>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0011101
    setup_commands:
      - qni state set |0011101>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0011100>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0011110
    setup_commands:
      - qni state set |0011110>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0011111>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0011111
    setup_commands:
      - qni state set |0011111>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0011110>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0100000
    setup_commands:
      - qni state set |0100000>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0100001>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0100001
    setup_commands:
      - qni state set |0100001>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0100000>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0100010
    setup_commands:
      - qni state set |0100010>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0100011>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0100011
    setup_commands:
      - qni state set |0100011>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0100010>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0100100
    setup_commands:
      - qni state set |0100100>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0100101>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0100101
    setup_commands:
      - qni state set |0100101>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0100100>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0100110
    setup_commands:
      - qni state set |0100110>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0100111>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0100111
    setup_commands:
      - qni state set |0100111>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0100110>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0101000
    setup_commands:
      - qni state set |0101000>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0101001>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0101001
    setup_commands:
      - qni state set |0101001>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0101000>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0101010
    setup_commands:
      - qni state set |0101010>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0101010>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0101011
    setup_commands:
      - qni state set |0101011>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0101011>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0101100
    setup_commands:
      - qni state set |0101100>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0101101>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0101101
    setup_commands:
      - qni state set |0101101>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0101100>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0101110
    setup_commands:
      - qni state set |0101110>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0101111>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0101111
    setup_commands:
      - qni state set |0101111>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0101110>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0110000
    setup_commands:
      - qni state set |0110000>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0110001>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0110001
    setup_commands:
      - qni state set |0110001>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0110000>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0110010
    setup_commands:
      - qni state set |0110010>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0110011>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0110011
    setup_commands:
      - qni state set |0110011>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0110010>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0110100
    setup_commands:
      - qni state set |0110100>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0110101>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0110101
    setup_commands:
      - qni state set |0110101>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0110100>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0110110
    setup_commands:
      - qni state set |0110110>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0110111>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0110111
    setup_commands:
      - qni state set |0110111>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0110110>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0111000
    setup_commands:
      - qni state set |0111000>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0111001>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0111001
    setup_commands:
      - qni state set |0111001>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0111000>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0111010
    setup_commands:
      - qni state set |0111010>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0111011>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0111011
    setup_commands:
      - qni state set |0111011>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0111010>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0111100
    setup_commands:
      - qni state set |0111100>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0111101>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0111101
    setup_commands:
      - qni state set |0111101>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0111100>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0111110
    setup_commands:
      - qni state set |0111110>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0111111>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0111111
    setup_commands:
      - qni state set |0111111>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0111110>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1000000
    setup_commands:
      - qni state set |1000000>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1000001>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1000001
    setup_commands:
      - qni state set |1000001>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1000000>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1000010
    setup_commands:
      - qni state set |1000010>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1000011>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1000011
    setup_commands:
      - qni state set |1000011>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1000010>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1000100
    setup_commands:
      - qni state set |1000100>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1000101>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1000101
    setup_commands:
      - qni state set |1000101>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1000100>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1000110
    setup_commands:
      - qni state set |1000110>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1000111>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1000111
    setup_commands:
      - qni state set |1000111>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1000110>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1001000
    setup_commands:
      - qni state set |1001000>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1001001>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1001001
    setup_commands:
      - qni state set |1001001>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1001000>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1001010
    setup_commands:
      - qni state set |1001010>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1001011>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1001011
    setup_commands:
      - qni state set |1001011>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1001010>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1001100
    setup_commands:
      - qni state set |1001100>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1001101>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1001101
    setup_commands:
      - qni state set |1001101>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1001100>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1001110
    setup_commands:
      - qni state set |1001110>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1001111>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1001111
    setup_commands:
      - qni state set |1001111>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1001110>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1010000
    setup_commands:
      - qni state set |1010000>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1010001>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1010001
    setup_commands:
      - qni state set |1010001>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1010000>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1010010
    setup_commands:
      - qni state set |1010010>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1010011>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1010011
    setup_commands:
      - qni state set |1010011>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1010010>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1010100
    setup_commands:
      - qni state set |1010100>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1010100>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1010101
    setup_commands:
      - qni state set |1010101>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1010101>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1010110
    setup_commands:
      - qni state set |1010110>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1010111>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1010111
    setup_commands:
      - qni state set |1010111>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1010110>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1011000
    setup_commands:
      - qni state set |1011000>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1011001>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1011001
    setup_commands:
      - qni state set |1011001>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1011000>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1011010
    setup_commands:
      - qni state set |1011010>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1011011>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1011011
    setup_commands:
      - qni state set |1011011>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1011010>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1011100
    setup_commands:
      - qni state set |1011100>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1011101>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1011101
    setup_commands:
      - qni state set |1011101>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1011100>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1011110
    setup_commands:
      - qni state set |1011110>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1011111>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1011111
    setup_commands:
      - qni state set |1011111>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1011110>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1100000
    setup_commands:
      - qni state set |1100000>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1100001>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1100001
    setup_commands:
      - qni state set |1100001>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1100000>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1100010
    setup_commands:
      - qni state set |1100010>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1100011>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1100011
    setup_commands:
      - qni state set |1100011>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1100010>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1100100
    setup_commands:
      - qni state set |1100100>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1100101>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1100101
    setup_commands:
      - qni state set |1100101>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1100100>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1100110
    setup_commands:
      - qni state set |1100110>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1100111>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1100111
    setup_commands:
      - qni state set |1100111>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1100110>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1101000
    setup_commands:
      - qni state set |1101000>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1101001>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1101001
    setup_commands:
      - qni state set |1101001>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1101000>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1101010
    setup_commands:
      - qni state set |1101010>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1101011>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1101011
    setup_commands:
      - qni state set |1101011>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1101010>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1101100
    setup_commands:
      - qni state set |1101100>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1101101>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1101101
    setup_commands:
      - qni state set |1101101>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1101100>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1101110
    setup_commands:
      - qni state set |1101110>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1101111>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1101111
    setup_commands:
      - qni state set |1101111>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1101110>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1110000
    setup_commands:
      - qni state set |1110000>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1110001>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1110001
    setup_commands:
      - qni state set |1110001>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1110000>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1110010
    setup_commands:
      - qni state set |1110010>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1110011>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1110011
    setup_commands:
      - qni state set |1110011>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1110010>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1110100
    setup_commands:
      - qni state set |1110100>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1110101>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1110101
    setup_commands:
      - qni state set |1110101>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1110100>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1110110
    setup_commands:
      - qni state set |1110110>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1110111>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1110111
    setup_commands:
      - qni state set |1110111>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1110110>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1111000
    setup_commands:
      - qni state set |1111000>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1111001>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1111001
    setup_commands:
      - qni state set |1111001>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1111000>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1111010
    setup_commands:
      - qni state set |1111010>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1111011>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1111011
    setup_commands:
      - qni state set |1111011>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1111010>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1111100
    setup_commands:
      - qni state set |1111100>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1111101>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1111101
    setup_commands:
      - qni state set |1111101>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1111100>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1111110
    setup_commands:
      - qni state set |1111110>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1111110>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1111111
    setup_commands:
      - qni state set |1111111>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1111111>"
              amplitude:
                real: 1
                imaginary: 0
---

# 指定頂点の弱彩色を標識する

経路グラフの辺は (0,1)、(1,2) で、検査する頂点は中央の頂点 1 です。 頂点 0、1、2 の色は、順に q0・q1、q2・q3、q4・q5 の 2 ビットずつで表します。 各計算基底成分で、頂点 1 と異なる色の隣接頂点が一つ以上あるときだけ、標的 q6 を反転してください。 q0〜q5 を保持し、重ね合わせにも同じ線形写像を適用してください。

量子ビットは 7 本です。番号は 0 から始まり、ケットは左から q0、q1、q2、q3、q4、q5、q6 の順です。補助量子ビットは使いません。全体位相も含め、指定された写像または状態に一致させてください。 測定を使わないでください。

使用できるゲートは `CNOT`、`MCX`、`SWAP`、`Toffoli`、`X` です。回路をトップレベルに `operations` を持つ中立 JSON で提出してください。

---

出典 solving_graph_coloring__weak_coloring_one_vertex · [原文](https://github.com/microsoft/qsharp/blob/0e58afc2fbb3fb8db806412b045acc0c675f8ce3/katas/content/solving_graph_coloring/weak_coloring_one_vertex/index.md) · [MIT](../../../confirmatory-public-metadata/licenses/quantum-katas-current.txt) · Microsoft Corporation

改変版。 固定版の原文は、指定頂点が孤立しているか、異なる色の隣接頂点を持つことを求める。移植は経路 0–1–2 の中央の頂点 1 を検査するため、異なる色の隣接頂点の有無を比較する。色を割り当てる線と反転条件を別の文で示した。ケットは q0 を左端とし、全体位相まで比較する。
