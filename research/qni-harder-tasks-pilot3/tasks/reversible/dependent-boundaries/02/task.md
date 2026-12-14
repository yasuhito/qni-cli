---
id: harder-pilot3/reversible/dependent-boundaries/02
title: 三進下位桁と四進上位桁の加算で一周を標識する
qubits: 7
available_gates:
  - X(target)
  - H(target)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
  - MCX(controls, target)
allowed_commands:
  - qni add
grading_cases:
  - id: basis-0000000
    setup_commands:
      - qni state set "|0000000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000000>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0000100
    setup_commands:
      - qni state set "|0000100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1000100>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0000010
    setup_commands:
      - qni state set "|0000010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0100010>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0000110
    setup_commands:
      - qni state set "|0000110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0010110>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0010000
    setup_commands:
      - qni state set "|0010000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0010000>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0010100
    setup_commands:
      - qni state set "|0010100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1010100>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0010010
    setup_commands:
      - qni state set "|0010010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0110010>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0010110
    setup_commands:
      - qni state set "|0010110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0001110>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0001000
    setup_commands:
      - qni state set "|0001000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0001000>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0001100
    setup_commands:
      - qni state set "|0001100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1001100>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0001010
    setup_commands:
      - qni state set "|0001010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0101010>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0001110
    setup_commands:
      - qni state set "|0001110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0011110>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0011000
    setup_commands:
      - qni state set "|0011000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0011000>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0011100
    setup_commands:
      - qni state set "|0011100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1011100>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0011010
    setup_commands:
      - qni state set "|0011010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0111010>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0011110
    setup_commands:
      - qni state set "|0011110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000110>"
              amplitude: {real: -1, imaginary: 0}
  - id: basis-1000000
    setup_commands:
      - qni state set "|1000000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1000000>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1000100
    setup_commands:
      - qni state set "|1000100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0100100>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1000010
    setup_commands:
      - qni state set "|1000010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0010010>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1000110
    setup_commands:
      - qni state set "|1000110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1010110>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1010000
    setup_commands:
      - qni state set "|1010000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1010000>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1010100
    setup_commands:
      - qni state set "|1010100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0110100>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1010010
    setup_commands:
      - qni state set "|1010010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0001010>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1010110
    setup_commands:
      - qni state set "|1010110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1001110>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1001000
    setup_commands:
      - qni state set "|1001000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1001000>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1001100
    setup_commands:
      - qni state set "|1001100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0101100>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1001010
    setup_commands:
      - qni state set "|1001010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0011010>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1001110
    setup_commands:
      - qni state set "|1001110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1011110>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1011000
    setup_commands:
      - qni state set "|1011000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1011000>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1011100
    setup_commands:
      - qni state set "|1011100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0111100>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1011010
    setup_commands:
      - qni state set "|1011010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000010>"
              amplitude: {real: -1, imaginary: 0}
  - id: basis-1011110
    setup_commands:
      - qni state set "|1011110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1000110>"
              amplitude: {real: -1, imaginary: 0}
  - id: basis-0100000
    setup_commands:
      - qni state set "|0100000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0100000>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0100100
    setup_commands:
      - qni state set "|0100100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0010100>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0100010
    setup_commands:
      - qni state set "|0100010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1010010>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0100110
    setup_commands:
      - qni state set "|0100110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0110110>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0110000
    setup_commands:
      - qni state set "|0110000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0110000>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0110100
    setup_commands:
      - qni state set "|0110100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0001100>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0110010
    setup_commands:
      - qni state set "|0110010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1001010>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0110110
    setup_commands:
      - qni state set "|0110110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0101110>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0101000
    setup_commands:
      - qni state set "|0101000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0101000>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0101100
    setup_commands:
      - qni state set "|0101100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0011100>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0101010
    setup_commands:
      - qni state set "|0101010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1011010>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0101110
    setup_commands:
      - qni state set "|0101110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0111110>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0111000
    setup_commands:
      - qni state set "|0111000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0111000>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0111100
    setup_commands:
      - qni state set "|0111100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000100>"
              amplitude: {real: -1, imaginary: 0}
  - id: basis-0111010
    setup_commands:
      - qni state set "|0111010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1000010>"
              amplitude: {real: -1, imaginary: 0}
  - id: basis-0111110
    setup_commands:
      - qni state set "|0111110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0100110>"
              amplitude: {real: -1, imaginary: 0}
---

# 三進下位桁と四進上位桁の加算で一周を標識する

7量子ビットを使います。線番号は0始まりで、ket の左端が q0 です。q0、q1 は重み (1,2) で値 (t) を表し、有効な入力値は (0,1,2) です。q2、q3 は重み (1,2) で値 (h)、q4、q5 は重み (1,2) で値 (d) を表し、いずれも (0,1,2,3) を取れます。q6 は (lvert0
angle) で初期化し、出力でも (lvert0
angle) に返す補助線です。

(t) を基数3の下位桁、(h) を基数4の上位桁とし、整数 (N=3h+t+d) を計算します。(R=Nmod12) とすると、出力の下位桁は (Rmod3)、上位桁は (lfloor R/3
floor) です。加数 (d) はそのまま出力します。

各有効入力 ket を上の出力 ket に写し、(Nge12) のとき振幅に (-1)、それ以外では (+1) を掛けてください。有効入力 ket の張る空間上で線形に作用し、全体位相も固定します。下位桁が3の入力、または補助線が1の入力への作用は任意です。許可ゲートは X、H、CNOT、Toffoli、MCX です。
