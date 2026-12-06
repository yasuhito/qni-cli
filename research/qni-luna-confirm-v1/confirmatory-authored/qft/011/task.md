---
id: confirmatory-authored/qft/011
title: 重ね合わせの制御で逆 QFT を選ぶ
qubits: 5
available_gates:
  - CH(control, target)
  - CSWAP(control, target1, target2)
  - ControlledPhase(angle, control, target)
  - Toffoli(control1, control2, target)
allowed_commands:
  - qni add
grading_cases:
  - id: m0-x0
    setup_commands:
      - "qni state set \"1|00000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00000>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: m0-x1
    setup_commands:
      - "qni state set \"1|00010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00010>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: m0-x2
    setup_commands:
      - "qni state set \"1|00100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00100>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: m0-x3
    setup_commands:
      - "qni state set \"1|00110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00110>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: m0-x4
    setup_commands:
      - "qni state set \"1|01000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|01000>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: m0-x5
    setup_commands:
      - "qni state set \"1|01010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|01010>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: m0-x6
    setup_commands:
      - "qni state set \"1|01100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|01100>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: m0-x7
    setup_commands:
      - "qni state set \"1|01110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|01110>"
              amplitude: {real: 1.0, imaginary: 0}
  - id: m1-x0
    setup_commands:
      - "qni state set \"1|10000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|10000>"
              amplitude: {real: 0.35355339059327373, imaginary: 0}
            - basis: "|10010>"
              amplitude: {real: 0.35355339059327373, imaginary: 0}
            - basis: "|10100>"
              amplitude: {real: 0.35355339059327373, imaginary: 0}
            - basis: "|10110>"
              amplitude: {real: 0.35355339059327373, imaginary: 0}
            - basis: "|11000>"
              amplitude: {real: 0.35355339059327373, imaginary: 0}
            - basis: "|11010>"
              amplitude: {real: 0.35355339059327373, imaginary: 0}
            - basis: "|11100>"
              amplitude: {real: 0.35355339059327373, imaginary: 0}
            - basis: "|11110>"
              amplitude: {real: 0.35355339059327373, imaginary: 0}
  - id: m1-x1
    setup_commands:
      - "qni state set \"1|10010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|10000>"
              amplitude: {real: 0.35355339059327373, imaginary: 0}
            - basis: "|10010>"
              amplitude: {real: 0.25, imaginary: -0.24999999999999994}
            - basis: "|10100>"
              amplitude: {real: 0, imaginary: -0.35355339059327373}
            - basis: "|10110>"
              amplitude: {real: -0.24999999999999994, imaginary: -0.25}
            - basis: "|11000>"
              amplitude: {real: -0.35355339059327373, imaginary: 0}
            - basis: "|11010>"
              amplitude: {real: -0.25000000000000006, imaginary: 0.24999999999999994}
            - basis: "|11100>"
              amplitude: {real: 0, imaginary: 0.35355339059327373}
            - basis: "|11110>"
              amplitude: {real: 0.24999999999999992, imaginary: 0.25000000000000006}
  - id: m1-x2
    setup_commands:
      - "qni state set \"1|10100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|10000>"
              amplitude: {real: 0.35355339059327373, imaginary: 0}
            - basis: "|10010>"
              amplitude: {real: 0, imaginary: -0.35355339059327373}
            - basis: "|10100>"
              amplitude: {real: -0.35355339059327373, imaginary: 0}
            - basis: "|10110>"
              amplitude: {real: 0, imaginary: 0.35355339059327373}
            - basis: "|11000>"
              amplitude: {real: 0.35355339059327373, imaginary: 0}
            - basis: "|11010>"
              amplitude: {real: 0, imaginary: -0.35355339059327373}
            - basis: "|11100>"
              amplitude: {real: -0.35355339059327373, imaginary: 0}
            - basis: "|11110>"
              amplitude: {real: 0, imaginary: 0.35355339059327373}
  - id: m1-x3
    setup_commands:
      - "qni state set \"1|10110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|10000>"
              amplitude: {real: 0.35355339059327373, imaginary: 0}
            - basis: "|10010>"
              amplitude: {real: -0.24999999999999994, imaginary: -0.25}
            - basis: "|10100>"
              amplitude: {real: 0, imaginary: 0.35355339059327373}
            - basis: "|10110>"
              amplitude: {real: 0.25000000000000006, imaginary: -0.24999999999999992}
            - basis: "|11000>"
              amplitude: {real: -0.35355339059327373, imaginary: 0}
            - basis: "|11010>"
              amplitude: {real: 0.24999999999999964, imaginary: 0.25000000000000033}
            - basis: "|11100>"
              amplitude: {real: 0, imaginary: -0.35355339059327373}
            - basis: "|11110>"
              amplitude: {real: -0.24999999999999992, imaginary: 0.25000000000000006}
  - id: m1-x4
    setup_commands:
      - "qni state set \"1|11000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|10000>"
              amplitude: {real: 0.35355339059327373, imaginary: 0}
            - basis: "|10010>"
              amplitude: {real: -0.35355339059327373, imaginary: 0}
            - basis: "|10100>"
              amplitude: {real: 0.35355339059327373, imaginary: 0}
            - basis: "|10110>"
              amplitude: {real: -0.35355339059327373, imaginary: 0}
            - basis: "|11000>"
              amplitude: {real: 0.35355339059327373, imaginary: 0}
            - basis: "|11010>"
              amplitude: {real: -0.35355339059327373, imaginary: 0}
            - basis: "|11100>"
              amplitude: {real: 0.35355339059327373, imaginary: 0}
            - basis: "|11110>"
              amplitude: {real: -0.35355339059327373, imaginary: 0}
  - id: m1-x5
    setup_commands:
      - "qni state set \"1|11010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|10000>"
              amplitude: {real: 0.35355339059327373, imaginary: 0}
            - basis: "|10010>"
              amplitude: {real: -0.25000000000000006, imaginary: 0.24999999999999994}
            - basis: "|10100>"
              amplitude: {real: 0, imaginary: -0.35355339059327373}
            - basis: "|10110>"
              amplitude: {real: 0.24999999999999964, imaginary: 0.25000000000000033}
            - basis: "|11000>"
              amplitude: {real: -0.35355339059327373, imaginary: 0}
            - basis: "|11010>"
              amplitude: {real: 0.24999999999999994, imaginary: -0.25}
            - basis: "|11100>"
              amplitude: {real: 0, imaginary: 0.35355339059327373}
            - basis: "|11110>"
              amplitude: {real: -0.24999999999999947, imaginary: -0.25000000000000044}
  - id: m1-x6
    setup_commands:
      - "qni state set \"1|11100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|10000>"
              amplitude: {real: 0.35355339059327373, imaginary: 0}
            - basis: "|10010>"
              amplitude: {real: 0, imaginary: 0.35355339059327373}
            - basis: "|10100>"
              amplitude: {real: -0.35355339059327373, imaginary: 0}
            - basis: "|10110>"
              amplitude: {real: 0, imaginary: -0.35355339059327373}
            - basis: "|11000>"
              amplitude: {real: 0.35355339059327373, imaginary: 0}
            - basis: "|11010>"
              amplitude: {real: 0, imaginary: 0.35355339059327373}
            - basis: "|11100>"
              amplitude: {real: -0.35355339059327373, imaginary: 0}
            - basis: "|11110>"
              amplitude: {real: 0, imaginary: -0.35355339059327373}
  - id: m1-x7
    setup_commands:
      - "qni state set \"1|11110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|10000>"
              amplitude: {real: 0.35355339059327373, imaginary: 0}
            - basis: "|10010>"
              amplitude: {real: 0.24999999999999992, imaginary: 0.25000000000000006}
            - basis: "|10100>"
              amplitude: {real: 0, imaginary: 0.35355339059327373}
            - basis: "|10110>"
              amplitude: {real: -0.24999999999999992, imaginary: 0.25000000000000006}
            - basis: "|11000>"
              amplitude: {real: -0.35355339059327373, imaginary: 0}
            - basis: "|11010>"
              amplitude: {real: -0.24999999999999947, imaginary: -0.25000000000000044}
            - basis: "|11100>"
              amplitude: {real: 0, imaginary: -0.35355339059327373}
            - basis: "|11110>"
              amplitude: {real: 0.250000000000001, imaginary: -0.24999999999999895}
---

5線を左から `q0,…,q4` とする。`q0=m` はモード、`q1q2q3` は `q1` を最上位とする信号、`q4` は初期値0の作業ビットである。モードと信号の入力は任意で、互いにエンタングルしていてもよい。

モード0では信号を保ち、モード1では `|x> → (1/√8)Σ_{y=0}^7 exp(−2πi x y/8)|y>` を信号に実行する。両枝を同じ回路で実現し、モードを保存しながら作業ビットを厳密に `|0>` へ戻す。2枝の相対位相と回路全体の位相を式通りに固定する。

使用できるゲートは `CH(control, target)`、`CSWAP(control, target1, target2)`、`ControlledPhase(angle, control, target)`、`Toffoli(control1, control2, target)`。上限は256操作。提出はトップレベルに `operations` 配列だけを持つ JSON とし、各操作に `gate`、`targets`、必要に応じて `controls` と `angle` を指定する。角度は `pi/4` のようなラジアンの固定実数式を文字列で指定する。
