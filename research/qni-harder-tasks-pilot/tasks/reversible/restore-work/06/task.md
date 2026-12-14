---
id: harder-pilot/reversible/restore-work/06
title: 二つの剰余演算の結果の比較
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
            - basis: "|0001000>"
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
            - basis: "|0001001>"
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
  - id: basis-0001000
    setup_commands:
      - 'qni state set "1|0001000>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000000>"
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
            - basis: "|0000001>"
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
            - basis: "|0011000>"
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
            - basis: "|0010001>"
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
            - basis: "|0010011>"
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
            - basis: "|0010000>"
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
            - basis: "|0101001>"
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
            - basis: "|0101011>"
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
            - basis: "|0100001>"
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
            - basis: "|0100011>"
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
            - basis: "|0110000>"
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
            - basis: "|0110001>"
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
            - basis: "|0111010>"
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
            - basis: "|0110011>"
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
            - basis: "|0111001>"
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
            - basis: "|0110010>"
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
---

# 二つの剰余演算の結果の比較

符号なし整数 `x = 2q6 + q2` と `y = 2q1 + q5` から、次の二つの値を作ることを考えます。

- `u=(x+y) mod 4`
- `v=(y-1) mod 4`

剰余はどちらも 0 から 3 の範囲で表します。特に `y=0` のとき `v=3` です。
`u<v` のときに限り、重み 1 の標識 `t=q3` を反転してください。`x,y,t` の初期値は任意です。
作業レジスタ `w=2q4+q0` の初期値は 0 です。入力の `x,y` を保持し、`w` を 0 に戻してください。

量子ビット番号は 0 から始まり、ケットの左端が `q0` です。使用できるゲートは `X`、`CNOT`、`Toffoli`、`Z` です。制御付きゲートは、すべての制御ビットが 1 のときに作用します。提出は中立回路 JSON とし、`operations` に操作を実行順に並べてください。

定義した各基底入力を指定の基底出力へ振幅 `+1` で写してください。重ね合わせにはその線形拡張を適用し、相対位相と全体位相を厳密に合わせてください。
