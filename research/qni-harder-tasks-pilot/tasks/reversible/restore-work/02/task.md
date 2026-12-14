---
id: harder-pilot/reversible/restore-work/02
title: 初期値 0 のキャリー線と和の上位二桁
qubits: 7
available_gates:
  - X(target)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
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
            - basis: "|1000001>"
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
            - basis: "|1000011>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0000100
    setup_commands:
      - 'qni state set "1|0000100>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000100>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0000101
    setup_commands:
      - 'qni state set "1|0000101>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1000101>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0000110
    setup_commands:
      - 'qni state set "1|0000110>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000110>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0000111
    setup_commands:
      - 'qni state set "1|0000111>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1000111>"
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
            - basis: "|1001001>"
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
            - basis: "|1001010>"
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
            - basis: "|0001111>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0001100
    setup_commands:
      - 'qni state set "1|0001100>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0001100>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0001101
    setup_commands:
      - 'qni state set "1|0001101>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1001101>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0001110
    setup_commands:
      - 'qni state set "1|0001110>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1001110>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0001111
    setup_commands:
      - 'qni state set "1|0001111>"'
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
            - basis: "|1010001>"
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
            - basis: "|1010011>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0010100
    setup_commands:
      - 'qni state set "1|0010100>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0010100>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0010101
    setup_commands:
      - 'qni state set "1|0010101>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1010101>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0010110
    setup_commands:
      - 'qni state set "1|0010110>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0010110>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0010111
    setup_commands:
      - 'qni state set "1|0010111>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1010111>"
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
            - basis: "|1011000>"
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
            - basis: "|0011101>"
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
            - basis: "|1011010>"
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
            - basis: "|0011111>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0011100
    setup_commands:
      - 'qni state set "1|0011100>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1011100>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0011101
    setup_commands:
      - 'qni state set "1|0011101>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0011001>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0011110
    setup_commands:
      - 'qni state set "1|0011110>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1011110>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0011111
    setup_commands:
      - 'qni state set "1|0011111>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0011011>"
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
            - basis: "|0000001>"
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
            - basis: "|0000011>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1000100
    setup_commands:
      - 'qni state set "1|1000100>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1000100>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1000101
    setup_commands:
      - 'qni state set "1|1000101>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000101>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1000110
    setup_commands:
      - 'qni state set "1|1000110>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1000110>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1000111
    setup_commands:
      - 'qni state set "1|1000111>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000111>"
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
            - basis: "|0001001>"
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
            - basis: "|0001010>"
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
            - basis: "|1001111>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1001100
    setup_commands:
      - 'qni state set "1|1001100>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1001100>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1001101
    setup_commands:
      - 'qni state set "1|1001101>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0001101>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1001110
    setup_commands:
      - 'qni state set "1|1001110>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0001110>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1001111
    setup_commands:
      - 'qni state set "1|1001111>"'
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
            - basis: "|0010001>"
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
            - basis: "|0010011>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1010100
    setup_commands:
      - 'qni state set "1|1010100>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1010100>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1010101
    setup_commands:
      - 'qni state set "1|1010101>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0010101>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1010110
    setup_commands:
      - 'qni state set "1|1010110>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1010110>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1010111
    setup_commands:
      - 'qni state set "1|1010111>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0010111>"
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
            - basis: "|0011000>"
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
            - basis: "|1011101>"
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
            - basis: "|0011010>"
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
            - basis: "|1011111>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1011100
    setup_commands:
      - 'qni state set "1|1011100>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0011100>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1011101
    setup_commands:
      - 'qni state set "1|1011101>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1011001>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1011110
    setup_commands:
      - 'qni state set "1|1011110>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0011110>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1011111
    setup_commands:
      - 'qni state set "1|1011111>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1011011>"
              amplitude: {real: 1, imaginary: 0}
---

# 初期値 0 のキャリー線と和の上位二桁

入力は 3 ビットの符号なし整数 `x = 4q6 + 2q5 + q2` と、重み 1 のビット `e=q3` です。
書き込み先は `r = 2q4 + q0`、作業ビットは重み 1 の `w=q1` です。
`w` を 0 に初期化し、`x,e,r` は任意とします。

整数和 `s=x+3e` を 4 ビットで表し、そのうち重み 4 と 8 の桁を取り出してください。
重み 4 の桁を `r` の下位桁に、重み 8 の桁を上位桁に、それぞれ XOR で書き込みます。
入力の `x,e` を保持し、`w` を 0 に戻してください。

量子ビット番号は 0 から始まり、ケットの左端が `q0` です。使用できるゲートは `X`、`CNOT`、`Toffoli`、`Z` です。制御付きゲートは、すべての制御ビットが 1 のときに作用します。提出は中立回路 JSON とし、`operations` に操作を実行順に並べてください。

定義した各基底入力を指定の基底出力へ振幅 `+1` で写してください。重ね合わせにはその線形拡張を適用し、相対位相と全体位相を厳密に合わせてください。
