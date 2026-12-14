---
id: harder-pilot/reversible/restore-work/04
title: 分岐点で向きが変わる加算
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
            - basis: "|0000001>"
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
            - basis: "|0000011>"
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
            - basis: "|0001100>"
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
            - basis: "|0001110>"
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
  - id: basis-0001100
    setup_commands:
      - 'qni state set "1|0001100>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1000100>"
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
            - basis: "|1000110>"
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
            - basis: "|1001111>"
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
            - basis: "|0100000>"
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
            - basis: "|0100001>"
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
            - basis: "|0100011>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0100100
    setup_commands:
      - 'qni state set "1|0100100>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1101110>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0100101
    setup_commands:
      - 'qni state set "1|0100101>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1100111>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0100110
    setup_commands:
      - 'qni state set "1|0100110>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1101100>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0100111
    setup_commands:
      - 'qni state set "1|0100111>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1100101>"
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
            - basis: "|0101001>"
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
  - id: basis-0101100
    setup_commands:
      - 'qni state set "1|0101100>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0100100>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0101101
    setup_commands:
      - 'qni state set "1|0101101>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1101111>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0101110
    setup_commands:
      - 'qni state set "1|0101110>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0100110>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0101111
    setup_commands:
      - 'qni state set "1|0101111>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1101101>"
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
  - id: basis-1000100
    setup_commands:
      - 'qni state set "1|1000100>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1001100>"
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
            - basis: "|0000111>"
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
            - basis: "|1001110>"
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
            - basis: "|0000101>"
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
  - id: basis-1001100
    setup_commands:
      - 'qni state set "1|1001100>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000110>"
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
            - basis: "|0001111>"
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
            - basis: "|0000100>"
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
            - basis: "|0001101>"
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
  - id: basis-1100100
    setup_commands:
      - 'qni state set "1|1100100>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0101100>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1100101
    setup_commands:
      - 'qni state set "1|1100101>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0100101>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1100110
    setup_commands:
      - 'qni state set "1|1100110>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0101110>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1100111
    setup_commands:
      - 'qni state set "1|1100111>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0100111>"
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
  - id: basis-1101100
    setup_commands:
      - 'qni state set "1|1101100>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1100100>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1101101
    setup_commands:
      - 'qni state set "1|1101101>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0101101>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1101110
    setup_commands:
      - 'qni state set "1|1101110>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1100110>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1101111
    setup_commands:
      - 'qni state set "1|1101111>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0101111>"
              amplitude: {real: 1, imaginary: 0}
---

# 分岐点で向きが変わる加算

`x = 2q1 + q6` は符号なしの区分選択レジスタで、`y = 4q5 + 2q0 + q3` は符号なしの加算先です。
`q4=e` は許可信号、`q2=w` は初期値 0 の作業ビットです。単ビット変数の重みは 1 です。

`e=0` なら `y` を維持します。`e=1` なら、`x<2` で `x+1`、`x≥2` で `1-x` を `y` に加えます。
結果は法 8 の剰余を 0 から 7 の範囲で表します。
任意の `x,y,e` に対して `x,e` を保持し、`w` を 0 に戻してください。

量子ビット番号は 0 から始まり、ケットの左端が `q0` です。使用できるゲートは `X`、`CNOT`、`Toffoli`、`MCX`、`Z` です。制御付きゲートは、すべての制御ビットが 1 のときに作用します。提出は中立回路 JSON とし、`operations` に操作を実行順に並べてください。

定義した各基底入力を指定の基底出力へ振幅 `+1` で写してください。重ね合わせにはその線形拡張を適用し、相対位相と全体位相を厳密に合わせてください。
