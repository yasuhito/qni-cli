---
id: harder-pilot/reversible/restore-work/08
title: 二の補数で表した半開区間の判定
qubits: 5
available_gates:
  - X(target)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
  - Z(target)
allowed_commands:
  - qni add
grading_cases:
  - id: basis-00000
    setup_commands:
      - 'qni state set "1|00000>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|01000>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-00001
    setup_commands:
      - 'qni state set "1|00001>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00001>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-00100
    setup_commands:
      - 'qni state set "1|00100>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|01100>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-00101
    setup_commands:
      - 'qni state set "1|00101>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|01101>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-01000
    setup_commands:
      - 'qni state set "1|01000>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00000>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-01001
    setup_commands:
      - 'qni state set "1|01001>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|01001>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-01100
    setup_commands:
      - 'qni state set "1|01100>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00100>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-01101
    setup_commands:
      - 'qni state set "1|01101>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00101>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-10000
    setup_commands:
      - 'qni state set "1|10000>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|10000>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-10001
    setup_commands:
      - 'qni state set "1|10001>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|11001>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-10100
    setup_commands:
      - 'qni state set "1|10100>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|10100>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-10101
    setup_commands:
      - 'qni state set "1|10101>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|11101>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-11000
    setup_commands:
      - 'qni state set "1|11000>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|11000>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-11001
    setup_commands:
      - 'qni state set "1|11001>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|10001>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-11100
    setup_commands:
      - 'qni state set "1|11100>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|11100>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-11101
    setup_commands:
      - 'qni state set "1|11101>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|10101>"
              amplitude: {real: 1, imaginary: 0}
---

# 二の補数で表した半開区間の判定

`s = -4q4 + 2q0 + q2` は 3 ビットの二の補数で表した整数で、`q4` が符号ビットです。
`q1=t` は標識、`q3=w` は作業ビットで、いずれも重みは 1 です。`w` を 0 に初期化します。

任意の `s,t` に対して、`-3≤s<2` のときだけ `t` を反転してください。
下端の `-3` は区間に含まれ、上端の `2` は区間の外です。
`s` の 3 桁を保持し、`w` を 0 に戻してください。

量子ビット番号は 0 から始まり、ケットの左端が `q0` です。使用できるゲートは `X`、`CNOT`、`Toffoli`、`Z` です。制御付きゲートは、すべての制御ビットが 1 のときに作用します。提出は中立回路 JSON とし、`operations` に操作を実行順に並べてください。

定義した各基底入力を指定の基底出力へ振幅 `+1` で写してください。重ね合わせにはその線形拡張を適用し、相対位相と全体位相を厳密に合わせてください。
