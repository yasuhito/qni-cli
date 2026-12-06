---
id: confirmatory-authored/reversible-computation/031
title: "交換履歴を残す二語の昇順整列"
qubits: 7
available_gates:
  - X(target)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
  - MCX(controls, target)
  - CSWAP(control, target1, target2)
allowed_commands:
  - qni add
grading_cases:
  - id: basis-0000000
    setup_commands: ["qni state set '1|0000000>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000000>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0000010
    setup_commands: ["qni state set '1|0000010>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000010>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0000100
    setup_commands: ["qni state set '1|0000100>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000100>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0000110
    setup_commands: ["qni state set '1|0000110>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000110>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0001000
    setup_commands: ["qni state set '1|0001000>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0001000>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0001010
    setup_commands: ["qni state set '1|0001010>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0001010>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0001100
    setup_commands: ["qni state set '1|0001100>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0001100>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0001110
    setup_commands: ["qni state set '1|0001110>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0001110>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0010000
    setup_commands: ["qni state set '1|0010000>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000011>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0010010
    setup_commands: ["qni state set '1|0010010>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0010010>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0010100
    setup_commands: ["qni state set '1|0010100>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0010100>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0010110
    setup_commands: ["qni state set '1|0010110>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0010110>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0011000
    setup_commands: ["qni state set '1|0011000>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0011000>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0011010
    setup_commands: ["qni state set '1|0011010>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0011010>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0011100
    setup_commands: ["qni state set '1|0011100>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0011100>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0011110
    setup_commands: ["qni state set '1|0011110>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0011110>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0100000
    setup_commands: ["qni state set '1|0100000>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000101>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0100010
    setup_commands: ["qni state set '1|0100010>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0010101>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0100100
    setup_commands: ["qni state set '1|0100100>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0100100>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0100110
    setup_commands: ["qni state set '1|0100110>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0100110>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0101000
    setup_commands: ["qni state set '1|0101000>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0101000>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0101010
    setup_commands: ["qni state set '1|0101010>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0101010>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0101100
    setup_commands: ["qni state set '1|0101100>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0101100>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0101110
    setup_commands: ["qni state set '1|0101110>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0101110>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0110000
    setup_commands: ["qni state set '1|0110000>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000111>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0110010
    setup_commands: ["qni state set '1|0110010>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0010111>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0110100
    setup_commands: ["qni state set '1|0110100>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0100111>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0110110
    setup_commands: ["qni state set '1|0110110>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0110110>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0111000
    setup_commands: ["qni state set '1|0111000>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0111000>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0111010
    setup_commands: ["qni state set '1|0111010>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0111010>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0111100
    setup_commands: ["qni state set '1|0111100>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0111100>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0111110
    setup_commands: ["qni state set '1|0111110>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0111110>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1000000
    setup_commands: ["qni state set '1|1000000>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0001001>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1000010
    setup_commands: ["qni state set '1|1000010>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0011001>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1000100
    setup_commands: ["qni state set '1|1000100>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0101001>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1000110
    setup_commands: ["qni state set '1|1000110>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0111001>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1001000
    setup_commands: ["qni state set '1|1001000>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1001000>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1001010
    setup_commands: ["qni state set '1|1001010>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1001010>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1001100
    setup_commands: ["qni state set '1|1001100>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1001100>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1001110
    setup_commands: ["qni state set '1|1001110>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1001110>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1010000
    setup_commands: ["qni state set '1|1010000>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0001011>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1010010
    setup_commands: ["qni state set '1|1010010>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0011011>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1010100
    setup_commands: ["qni state set '1|1010100>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0101011>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1010110
    setup_commands: ["qni state set '1|1010110>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0111011>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1011000
    setup_commands: ["qni state set '1|1011000>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1001011>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1011010
    setup_commands: ["qni state set '1|1011010>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1011010>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1011100
    setup_commands: ["qni state set '1|1011100>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1011100>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1011110
    setup_commands: ["qni state set '1|1011110>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1011110>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1100000
    setup_commands: ["qni state set '1|1100000>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0001101>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1100010
    setup_commands: ["qni state set '1|1100010>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0011101>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1100100
    setup_commands: ["qni state set '1|1100100>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0101101>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1100110
    setup_commands: ["qni state set '1|1100110>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0111101>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1101000
    setup_commands: ["qni state set '1|1101000>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1001101>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1101010
    setup_commands: ["qni state set '1|1101010>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1011101>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1101100
    setup_commands: ["qni state set '1|1101100>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1101100>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1101110
    setup_commands: ["qni state set '1|1101110>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1101110>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1110000
    setup_commands: ["qni state set '1|1110000>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0001111>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1110010
    setup_commands: ["qni state set '1|1110010>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0011111>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1110100
    setup_commands: ["qni state set '1|1110100>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0101111>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1110110
    setup_commands: ["qni state set '1|1110110>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0111111>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1111000
    setup_commands: ["qni state set '1|1111000>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1001111>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1111010
    setup_commands: ["qni state set '1|1111010>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1011111>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1111100
    setup_commands: ["qni state set '1|1111100>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1101111>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1111110
    setup_commands: ["qni state set '1|1111110>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1111110>"
              amplitude: {real: 1, imaginary: 0}
---

# 交換履歴を残す二語の昇順整列

3ビットの符号なし整数 `A` と `B` を左に `A`、右に `B` の順で置く。二語を昇順に並べ、元の順序を復元するための履歴ビット `s` を末尾に残せ。`A>B` の場合は `|A>|B>|0> → |B>|A>|1>`、`A≤B` の場合は `|A>|B>|0> → |A>|B>|0>` とする。同値の場合に履歴を立ててはいけない。

ket は左から `q0,q1,q2` が `A`、`q3,q4,q5` が `B`、`q6` が `s`。各語の内部では左が最上位。履歴線は入力時に `0` とし、出力の一部として上の値を残す。他の補助線は使わない。指定部分空間で各基底写像の係数を `+1` とし、全体位相まで一致させる。使用できるゲートは X、CNOT、Toffoli、MCX、CSWAP。
