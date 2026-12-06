---
id: confirmatory-authored/qft/003
title: フーリエ加減算器の方向を量子ビットで選ぶ
qubits: 7
available_gates:
  - H(target)
  - ControlledPhase(angle, control, target)
  - SWAP(target1, target2)
  - Toffoli(control1, control2, target)
allowed_commands:
  - qni add
grading_cases:
  - id: x0-k0-s0
    setup_commands:
      - "qni state set \"1|0000000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000000>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x0-k0-s1
    setup_commands:
      - "qni state set \"1|0000010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000010>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x0-k1-s0
    setup_commands:
      - "qni state set \"1|0000100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0010100>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x0-k1-s1
    setup_commands:
      - "qni state set \"1|0000110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1110110>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x0-k2-s0
    setup_commands:
      - "qni state set \"1|0001000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0101000>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x0-k2-s1
    setup_commands:
      - "qni state set \"1|0001010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1101010>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x0-k3-s0
    setup_commands:
      - "qni state set \"1|0001100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0111100>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x0-k3-s1
    setup_commands:
      - "qni state set \"1|0001110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1011110>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x1-k0-s0
    setup_commands:
      - "qni state set \"1|0010000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0010000>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x1-k0-s1
    setup_commands:
      - "qni state set \"1|0010010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0010010>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x1-k1-s0
    setup_commands:
      - "qni state set \"1|0010100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0100100>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x1-k1-s1
    setup_commands:
      - "qni state set \"1|0010110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000110>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x1-k2-s0
    setup_commands:
      - "qni state set \"1|0011000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0111000>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x1-k2-s1
    setup_commands:
      - "qni state set \"1|0011010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1111010>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x1-k3-s0
    setup_commands:
      - "qni state set \"1|0011100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1001100>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x1-k3-s1
    setup_commands:
      - "qni state set \"1|0011110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1101110>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x2-k0-s0
    setup_commands:
      - "qni state set \"1|0100000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0100000>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x2-k0-s1
    setup_commands:
      - "qni state set \"1|0100010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0100010>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x2-k1-s0
    setup_commands:
      - "qni state set \"1|0100100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0110100>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x2-k1-s1
    setup_commands:
      - "qni state set \"1|0100110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0010110>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x2-k2-s0
    setup_commands:
      - "qni state set \"1|0101000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1001000>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x2-k2-s1
    setup_commands:
      - "qni state set \"1|0101010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0001010>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x2-k3-s0
    setup_commands:
      - "qni state set \"1|0101100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1011100>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x2-k3-s1
    setup_commands:
      - "qni state set \"1|0101110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1111110>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x3-k0-s0
    setup_commands:
      - "qni state set \"1|0110000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0110000>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x3-k0-s1
    setup_commands:
      - "qni state set \"1|0110010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0110010>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x3-k1-s0
    setup_commands:
      - "qni state set \"1|0110100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1000100>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x3-k1-s1
    setup_commands:
      - "qni state set \"1|0110110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0100110>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x3-k2-s0
    setup_commands:
      - "qni state set \"1|0111000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1011000>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x3-k2-s1
    setup_commands:
      - "qni state set \"1|0111010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0011010>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x3-k3-s0
    setup_commands:
      - "qni state set \"1|0111100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1101100>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x3-k3-s1
    setup_commands:
      - "qni state set \"1|0111110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0001110>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x4-k0-s0
    setup_commands:
      - "qni state set \"1|1000000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1000000>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x4-k0-s1
    setup_commands:
      - "qni state set \"1|1000010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1000010>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x4-k1-s0
    setup_commands:
      - "qni state set \"1|1000100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1010100>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x4-k1-s1
    setup_commands:
      - "qni state set \"1|1000110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0110110>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x4-k2-s0
    setup_commands:
      - "qni state set \"1|1001000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1101000>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x4-k2-s1
    setup_commands:
      - "qni state set \"1|1001010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0101010>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x4-k3-s0
    setup_commands:
      - "qni state set \"1|1001100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1111100>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x4-k3-s1
    setup_commands:
      - "qni state set \"1|1001110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0011110>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x5-k0-s0
    setup_commands:
      - "qni state set \"1|1010000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1010000>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x5-k0-s1
    setup_commands:
      - "qni state set \"1|1010010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1010010>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x5-k1-s0
    setup_commands:
      - "qni state set \"1|1010100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1100100>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x5-k1-s1
    setup_commands:
      - "qni state set \"1|1010110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1000110>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x5-k2-s0
    setup_commands:
      - "qni state set \"1|1011000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1111000>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x5-k2-s1
    setup_commands:
      - "qni state set \"1|1011010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0111010>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x5-k3-s0
    setup_commands:
      - "qni state set \"1|1011100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0001100>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x5-k3-s1
    setup_commands:
      - "qni state set \"1|1011110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0101110>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x6-k0-s0
    setup_commands:
      - "qni state set \"1|1100000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1100000>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x6-k0-s1
    setup_commands:
      - "qni state set \"1|1100010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1100010>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x6-k1-s0
    setup_commands:
      - "qni state set \"1|1100100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1110100>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x6-k1-s1
    setup_commands:
      - "qni state set \"1|1100110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1010110>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x6-k2-s0
    setup_commands:
      - "qni state set \"1|1101000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0001000>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x6-k2-s1
    setup_commands:
      - "qni state set \"1|1101010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1001010>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x6-k3-s0
    setup_commands:
      - "qni state set \"1|1101100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0011100>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x6-k3-s1
    setup_commands:
      - "qni state set \"1|1101110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0111110>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x7-k0-s0
    setup_commands:
      - "qni state set \"1|1110000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1110000>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x7-k0-s1
    setup_commands:
      - "qni state set \"1|1110010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1110010>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x7-k1-s0
    setup_commands:
      - "qni state set \"1|1110100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000100>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x7-k1-s1
    setup_commands:
      - "qni state set \"1|1110110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1100110>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x7-k2-s0
    setup_commands:
      - "qni state set \"1|1111000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0011000>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x7-k2-s1
    setup_commands:
      - "qni state set \"1|1111010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1011010>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x7-k3-s0
    setup_commands:
      - "qni state set \"1|1111100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0101100>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: x7-k3-s1
    setup_commands:
      - "qni state set \"1|1111110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1001110>"
              amplitude: {real: 1.0, imaginary: 0}
---

7線を左から `q0,…,q6` とする。`q0q1q2` は3桁の被演算数 `x`、`q3q4` は2桁の非負整数 `k` で、それぞれ左端が最上位桁。`q5=s` は方向、`q6` は初期値0の補助ビットである。

すべての基底入力に対し `|x>|k>|s>|0> → |(x+(-1)^s k) mod 8>|k>|s>|0>` を実現する。方向レジスタや加数が重ね合わせにある入力にも線形に作用させる。補助ビットは出力で厳密に0へ返し、位相も写像式通りにそろえる。

使用できるゲートは `H(target)`、`ControlledPhase(angle, control, target)`、`SWAP(target1, target2)`、`Toffoli(control1, control2, target)`。上限は256操作。提出はトップレベルに `operations` 配列だけを持つ JSON とし、各操作に `gate`、`targets`、必要に応じて `controls` と `angle` を指定する。角度は `pi/4` のようなラジアンの固定実数式を文字列で指定する。
