---
id: confirmatory-public/qcircuit-bench/diffusion
title: 一様重ね合わせを軸とする拡散演算子
source: https://github.com/EstelYang/QCircuitBench/blob/bdeb8c4e7e64935e684cff604d6739415eec8329/Oracle_Construction/Quantum_Logic_Synthesis/diffusion_operator/diffusion_description.txt
qubits: 4
family: superposition
difficulty: intermediate
available_gates:
  - CH(control, target)
  - CNOT(control, target)
  - CRx(angle, control, target)
  - CRy(angle, control, target)
  - CRz(angle, control, target)
  - CSWAP(control, target1, target2)
  - CZ(control, target)
  - ControlledGlobalPhase(angle, control, target)
  - ControlledPhase(angle, control, target)
  - GlobalPhase(angle, target)
  - H(target)
  - MCX(controls, target)
  - Phase(angle, target)
  - Rx(angle, target)
  - Ry(angle, target)
  - Rz(angle, target)
  - S(target)
  - SWAP(target1, target2)
  - T(target)
  - Toffoli(control1, control2, target)
  - X(target)
  - Y(target)
  - Z(target)
allowed_commands:
  - qni add
grading_cases:
  - id: input-1
    setup_commands:
      - qni state set "|0000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0000>"
              amplitude:
                real: -0.875
                imaginary: 0
            - basis: "|0001>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0010>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0011>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0100>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0101>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0110>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0111>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1000>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1001>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1010>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1011>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1100>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1101>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1110>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1111>"
              amplitude:
                real: 0.125
                imaginary: 0
  - id: input-2
    setup_commands:
      - qni state set "|0001>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0000>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0001>"
              amplitude:
                real: -0.875
                imaginary: 0
            - basis: "|0010>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0011>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0100>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0101>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0110>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0111>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1000>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1001>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1010>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1011>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1100>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1101>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1110>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1111>"
              amplitude:
                real: 0.125
                imaginary: 0
  - id: input-3
    setup_commands:
      - qni state set "|0010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0000>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0001>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0010>"
              amplitude:
                real: -0.875
                imaginary: 0
            - basis: "|0011>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0100>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0101>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0110>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0111>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1000>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1001>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1010>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1011>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1100>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1101>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1110>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1111>"
              amplitude:
                real: 0.125
                imaginary: 0
  - id: input-4
    setup_commands:
      - qni state set "|0011>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0000>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0001>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0010>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0011>"
              amplitude:
                real: -0.875
                imaginary: 0
            - basis: "|0100>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0101>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0110>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0111>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1000>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1001>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1010>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1011>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1100>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1101>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1110>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1111>"
              amplitude:
                real: 0.125
                imaginary: 0
  - id: input-5
    setup_commands:
      - qni state set "|0100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0000>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0001>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0010>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0011>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0100>"
              amplitude:
                real: -0.875
                imaginary: 0
            - basis: "|0101>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0110>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0111>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1000>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1001>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1010>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1011>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1100>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1101>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1110>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1111>"
              amplitude:
                real: 0.125
                imaginary: 0
  - id: input-6
    setup_commands:
      - qni state set "|0101>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0000>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0001>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0010>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0011>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0100>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0101>"
              amplitude:
                real: -0.875
                imaginary: 0
            - basis: "|0110>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0111>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1000>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1001>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1010>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1011>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1100>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1101>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1110>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1111>"
              amplitude:
                real: 0.125
                imaginary: 0
  - id: input-7
    setup_commands:
      - qni state set "|0110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0000>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0001>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0010>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0011>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0100>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0101>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0110>"
              amplitude:
                real: -0.875
                imaginary: 0
            - basis: "|0111>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1000>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1001>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1010>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1011>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1100>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1101>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1110>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1111>"
              amplitude:
                real: 0.125
                imaginary: 0
  - id: input-8
    setup_commands:
      - qni state set "|0111>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0000>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0001>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0010>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0011>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0100>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0101>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0110>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0111>"
              amplitude:
                real: -0.875
                imaginary: 0
            - basis: "|1000>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1001>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1010>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1011>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1100>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1101>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1110>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1111>"
              amplitude:
                real: 0.125
                imaginary: 0
  - id: input-9
    setup_commands:
      - qni state set "|1000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0000>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0001>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0010>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0011>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0100>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0101>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0110>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0111>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1000>"
              amplitude:
                real: -0.875
                imaginary: 0
            - basis: "|1001>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1010>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1011>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1100>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1101>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1110>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1111>"
              amplitude:
                real: 0.125
                imaginary: 0
  - id: input-10
    setup_commands:
      - qni state set "|1001>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0000>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0001>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0010>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0011>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0100>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0101>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0110>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0111>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1000>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1001>"
              amplitude:
                real: -0.875
                imaginary: 0
            - basis: "|1010>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1011>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1100>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1101>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1110>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1111>"
              amplitude:
                real: 0.125
                imaginary: 0
  - id: input-11
    setup_commands:
      - qni state set "|1010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0000>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0001>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0010>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0011>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0100>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0101>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0110>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0111>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1000>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1001>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1010>"
              amplitude:
                real: -0.875
                imaginary: 0
            - basis: "|1011>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1100>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1101>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1110>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1111>"
              amplitude:
                real: 0.125
                imaginary: 0
  - id: input-12
    setup_commands:
      - qni state set "|1011>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0000>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0001>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0010>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0011>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0100>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0101>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0110>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0111>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1000>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1001>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1010>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1011>"
              amplitude:
                real: -0.875
                imaginary: 0
            - basis: "|1100>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1101>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1110>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1111>"
              amplitude:
                real: 0.125
                imaginary: 0
  - id: input-13
    setup_commands:
      - qni state set "|1100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0000>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0001>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0010>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0011>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0100>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0101>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0110>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0111>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1000>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1001>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1010>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1011>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1100>"
              amplitude:
                real: -0.875
                imaginary: 0
            - basis: "|1101>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1110>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1111>"
              amplitude:
                real: 0.125
                imaginary: 0
  - id: input-14
    setup_commands:
      - qni state set "|1101>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0000>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0001>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0010>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0011>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0100>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0101>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0110>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0111>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1000>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1001>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1010>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1011>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1100>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1101>"
              amplitude:
                real: -0.875
                imaginary: 0
            - basis: "|1110>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1111>"
              amplitude:
                real: 0.125
                imaginary: 0
  - id: input-15
    setup_commands:
      - qni state set "|1110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0000>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0001>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0010>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0011>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0100>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0101>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0110>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0111>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1000>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1001>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1010>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1011>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1100>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1101>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1110>"
              amplitude:
                real: -0.875
                imaginary: 0
            - basis: "|1111>"
              amplitude:
                real: 0.125
                imaginary: 0
  - id: input-16
    setup_commands:
      - qni state set "|1111>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0000>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0001>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0010>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0011>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0100>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0101>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0110>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|0111>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1000>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1001>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1010>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1011>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1100>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1101>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1110>"
              amplitude:
                real: 0.125
                imaginary: 0
            - basis: "|1111>"
              amplitude:
                real: -0.875
                imaginary: 0
---

# 一様重ね合わせを軸とする拡散演算子

4 量子ビットの全 16 基底の正の等振幅状態を s とします。任意の入力に反射 `2|s><s|−I` を適用してください。各基底の出力振幅を求めるときは、入力振幅の平均の 2 倍から、その基底の入力振幅を引いた値になります。

量子ビットは 4 本です。番号は 0 から始まり、ケットは左から q0、q1、q2、q3 の順です。補助量子ビットは使いません。全体位相も含め、指定された写像または状態に一致させてください。 測定を使わないでください。

使用できるゲートは `CH`、`CNOT`、`CRx`、`CRy`、`CRz`、`CSWAP`、`CZ`、`ControlledGlobalPhase`、`ControlledPhase`、`GlobalPhase`、`H`、`MCX`、`Phase`、`Rx`、`Ry`、`Rz`、`S`、`SWAP`、`T`、`Toffoli`、`X`、`Y`、`Z` です。回路をトップレベルに `operations` を持つ中立 JSON で提出してください。

---

出典 diffusion · [原文](https://github.com/EstelYang/QCircuitBench/blob/bdeb8c4e7e64935e684cff604d6739415eec8329/Oracle_Construction/Quantum_Logic_Synthesis/diffusion_operator/diffusion_description.txt) · [MIT](../../confirmatory-public-metadata/licenses/qcircuit-bench.txt) · Rui Yang and Ziruo Wang

改変版。 入出力の仕様を日本語で書き直し、SDK の関数と回路 API を規定の中立 JSON に移した。 固定化した古典入力と幅は N=4。 量子ビットの表示順は qni の q0 左端に統一。全体位相は厳密比較。
