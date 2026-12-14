---
id: harder-pilot/reversible/restore-work/03
title: 減算の借りと作業ビットの復元
qubits: 7
available_gates:
  - X(target)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
  - MCX(controls, target)
  - Z(target)
allowed_commands:
  - qni add
grading_cases:
  - id: basis-0000000
    setup_commands:
      - 'qni state set "1|0000000>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000000>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0000001
    setup_commands:
      - 'qni state set "1|0000001>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0010001>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0000010
    setup_commands:
      - 'qni state set "1|0000010>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000010>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0000011
    setup_commands:
      - 'qni state set "1|0000011>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0010011>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0001000
    setup_commands:
      - 'qni state set "1|0001000>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0001000>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0001001
    setup_commands:
      - 'qni state set "1|0001001>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0001001>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0001010
    setup_commands:
      - 'qni state set "1|0001010>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0001010>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0001011
    setup_commands:
      - 'qni state set "1|0001011>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0001011>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0010000
    setup_commands:
      - 'qni state set "1|0010000>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0010000>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0010001
    setup_commands:
      - 'qni state set "1|0010001>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000001>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0010010
    setup_commands:
      - 'qni state set "1|0010010>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0010010>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0010011
    setup_commands:
      - 'qni state set "1|0010011>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000011>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0011000
    setup_commands:
      - 'qni state set "1|0011000>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0011000>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0011001
    setup_commands:
      - 'qni state set "1|0011001>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0011001>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0011010
    setup_commands:
      - 'qni state set "1|0011010>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0011010>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0011011
    setup_commands:
      - 'qni state set "1|0011011>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0011011>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0100000
    setup_commands:
      - 'qni state set "1|0100000>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0110000>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0100001
    setup_commands:
      - 'qni state set "1|0100001>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0110001>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0100010
    setup_commands:
      - 'qni state set "1|0100010>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0100010>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0100011
    setup_commands:
      - 'qni state set "1|0100011>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0110011>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0101000
    setup_commands:
      - 'qni state set "1|0101000>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0101000>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0101001
    setup_commands:
      - 'qni state set "1|0101001>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0111001>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0101010
    setup_commands:
      - 'qni state set "1|0101010>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0101010>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0101011
    setup_commands:
      - 'qni state set "1|0101011>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0101011>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0110000
    setup_commands:
      - 'qni state set "1|0110000>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0100000>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0110001
    setup_commands:
      - 'qni state set "1|0110001>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0100001>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0110010
    setup_commands:
      - 'qni state set "1|0110010>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0110010>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0110011
    setup_commands:
      - 'qni state set "1|0110011>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0100011>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0111000
    setup_commands:
      - 'qni state set "1|0111000>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0111000>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0111001
    setup_commands:
      - 'qni state set "1|0111001>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0101001>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0111010
    setup_commands:
      - 'qni state set "1|0111010>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0111010>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0111011
    setup_commands:
      - 'qni state set "1|0111011>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0111011>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1000000
    setup_commands:
      - 'qni state set "1|1000000>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1000000>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1000001
    setup_commands:
      - 'qni state set "1|1000001>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1000001>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1000010
    setup_commands:
      - 'qni state set "1|1000010>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1000010>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1000011
    setup_commands:
      - 'qni state set "1|1000011>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1000011>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1001000
    setup_commands:
      - 'qni state set "1|1001000>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1001000>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1001001
    setup_commands:
      - 'qni state set "1|1001001>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1001001>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1001010
    setup_commands:
      - 'qni state set "1|1001010>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1001010>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1001011
    setup_commands:
      - 'qni state set "1|1001011>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1001011>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1010000
    setup_commands:
      - 'qni state set "1|1010000>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1010000>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1010001
    setup_commands:
      - 'qni state set "1|1010001>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1010001>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1010010
    setup_commands:
      - 'qni state set "1|1010010>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1010010>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1010011
    setup_commands:
      - 'qni state set "1|1010011>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1010011>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1011000
    setup_commands:
      - 'qni state set "1|1011000>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1011000>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1011001
    setup_commands:
      - 'qni state set "1|1011001>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1011001>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1011010
    setup_commands:
      - 'qni state set "1|1011010>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1011010>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1011011
    setup_commands:
      - 'qni state set "1|1011011>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1011011>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1100000
    setup_commands:
      - 'qni state set "1|1100000>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1100000>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1100001
    setup_commands:
      - 'qni state set "1|1100001>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1100001>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1100010
    setup_commands:
      - 'qni state set "1|1100010>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1100010>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1100011
    setup_commands:
      - 'qni state set "1|1100011>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1100011>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1101000
    setup_commands:
      - 'qni state set "1|1101000>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1101000>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1101001
    setup_commands:
      - 'qni state set "1|1101001>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1101001>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1101010
    setup_commands:
      - 'qni state set "1|1101010>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1101010>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1101011
    setup_commands:
      - 'qni state set "1|1101011>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1101011>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1110000
    setup_commands:
      - 'qni state set "1|1110000>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1110000>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1110001
    setup_commands:
      - 'qni state set "1|1110001>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1110001>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1110010
    setup_commands:
      - 'qni state set "1|1110010>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1110010>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1110011
    setup_commands:
      - 'qni state set "1|1110011>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1110011>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1111000
    setup_commands:
      - 'qni state set "1|1111000>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1111000>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1111001
    setup_commands:
      - 'qni state set "1|1111001>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1111001>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1111010
    setup_commands:
      - 'qni state set "1|1111010>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1111010>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1111011
    setup_commands:
      - 'qni state set "1|1111011>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1111011>"
              amplitude: {real: 1, imaginary: 0}
---

# 減算の借りと作業ビットの復元

`x = 4q0 + 2q3 + q5` から `y = 2q6 + q1` を引く場合を考えます。
`x,y` は符号なし整数です。重み 1 の `q4=w` を 0 に初期化し、重み 1 の標識 `q2=t` は任意とします。

整数としての差 `x-y` が負のとき、かつそのときに限って `t` を反転してください。
差が 0 なら `t` を保ちます。任意の `x,y` を保持し、`w` を 0 に戻してください。

量子ビット番号は 0 から始まり、ケットの左端が `q0` です。使用できるゲートは `X`、`CNOT`、`Toffoli`、`MCX`、`Z` です。制御付きゲートは、すべての制御ビットが 1 のときに作用します。提出は中立回路 JSON とし、`operations` に操作を実行順に並べてください。

定義した各基底入力を指定の基底出力へ振幅 `+1` で写してください。重ね合わせにはその線形拡張を適用し、相対位相と全体位相を厳密に合わせてください。
