---
id: timelimit-pilot/reversible/boundary-carry/07
title: 二レジスタの桁上がりで上位ビットを交換
qubits: 6
available_gates:
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
  - MCX(controls, target)
  - Z(target)
allowed_commands:
  - qni add
grading_cases:
  - id: basis-000000
    setup_commands:
      - qni state set "1|000000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|000000>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-000001
    setup_commands:
      - qni state set "1|000001>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|000001>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-000010
    setup_commands:
      - qni state set "1|000010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|000010>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-000011
    setup_commands:
      - qni state set "1|000011>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|000011>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-000100
    setup_commands:
      - qni state set "1|000100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|000100>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-000101
    setup_commands:
      - qni state set "1|000101>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|000101>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-000110
    setup_commands:
      - qni state set "1|000110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|000110>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-000111
    setup_commands:
      - qni state set "1|000111>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|000111>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-001000
    setup_commands:
      - qni state set "1|001000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|001001>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-001001
    setup_commands:
      - qni state set "1|001001>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|001010>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-001010
    setup_commands:
      - qni state set "1|001010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|001011>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-001011
    setup_commands:
      - qni state set "1|001011>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|001000>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-001100
    setup_commands:
      - qni state set "1|001100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|001101>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-001101
    setup_commands:
      - qni state set "1|001101>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|001110>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-001110
    setup_commands:
      - qni state set "1|001110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|001111>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-001111
    setup_commands:
      - qni state set "1|001111>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|101000>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-010000
    setup_commands:
      - qni state set "1|010000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|010010>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-010001
    setup_commands:
      - qni state set "1|010001>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|010011>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-010010
    setup_commands:
      - qni state set "1|010010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|010000>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-010011
    setup_commands:
      - qni state set "1|010011>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|010001>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-010100
    setup_commands:
      - qni state set "1|010100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|010110>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-010101
    setup_commands:
      - qni state set "1|010101>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|010111>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-010110
    setup_commands:
      - qni state set "1|010110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|110000>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-010111
    setup_commands:
      - qni state set "1|010111>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|110001>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-011000
    setup_commands:
      - qni state set "1|011000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|011011>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-011001
    setup_commands:
      - qni state set "1|011001>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|011000>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-011010
    setup_commands:
      - qni state set "1|011010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|011001>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-011011
    setup_commands:
      - qni state set "1|011011>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|011010>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-011100
    setup_commands:
      - qni state set "1|011100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|011111>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-011101
    setup_commands:
      - qni state set "1|011101>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|111000>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-011110
    setup_commands:
      - qni state set "1|011110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|111001>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-011111
    setup_commands:
      - qni state set "1|011111>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|111010>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-100000
    setup_commands:
      - qni state set "1|100000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|100000>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-100001
    setup_commands:
      - qni state set "1|100001>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|100001>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-100010
    setup_commands:
      - qni state set "1|100010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|100010>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-100011
    setup_commands:
      - qni state set "1|100011>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|100011>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-100100
    setup_commands:
      - qni state set "1|100100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|100100>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-100101
    setup_commands:
      - qni state set "1|100101>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|100101>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-100110
    setup_commands:
      - qni state set "1|100110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|100110>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-100111
    setup_commands:
      - qni state set "1|100111>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|100111>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-101000
    setup_commands:
      - qni state set "1|101000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|101001>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-101001
    setup_commands:
      - qni state set "1|101001>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|101010>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-101010
    setup_commands:
      - qni state set "1|101010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|101011>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-101011
    setup_commands:
      - qni state set "1|101011>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|001100>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-101100
    setup_commands:
      - qni state set "1|101100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|101101>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-101101
    setup_commands:
      - qni state set "1|101101>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|101110>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-101110
    setup_commands:
      - qni state set "1|101110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|101111>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-101111
    setup_commands:
      - qni state set "1|101111>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|101100>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-110000
    setup_commands:
      - qni state set "1|110000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|110010>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-110001
    setup_commands:
      - qni state set "1|110001>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|110011>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-110010
    setup_commands:
      - qni state set "1|110010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|010100>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-110011
    setup_commands:
      - qni state set "1|110011>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|010101>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-110100
    setup_commands:
      - qni state set "1|110100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|110110>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-110101
    setup_commands:
      - qni state set "1|110101>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|110111>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-110110
    setup_commands:
      - qni state set "1|110110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|110100>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-110111
    setup_commands:
      - qni state set "1|110111>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|110101>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-111000
    setup_commands:
      - qni state set "1|111000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|111011>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-111001
    setup_commands:
      - qni state set "1|111001>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|011100>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-111010
    setup_commands:
      - qni state set "1|111010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|011101>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-111011
    setup_commands:
      - qni state set "1|111011>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|011110>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-111100
    setup_commands:
      - qni state set "1|111100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|111111>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-111101
    setup_commands:
      - qni state set "1|111101>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|111100>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-111110
    setup_commands:
      - qni state set "1|111110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|111101>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-111111
    setup_commands:
      - qni state set "1|111111>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|111110>"
              amplitude: {real: 1, imaginary: 0}
---

# 二レジスタの桁上がりで上位ビットを交換

6本の量子ビットを、0始まりで ket の左から `q0,q1,q2,q3,q4,q5` とします。左のレジスタは `(α,a)` で、`q0` に1ビットの `α`、`q1,q2` に重み `2,1` の整数 `a` を置きます。右のレジスタは `(β,b)` で、`q3` に1ビットの `β`、`q4,q5` に重み `2,1` の整数 `b` を置きます。

入力の下位部分 `a,b` から `s=a+b` を計算し、`s≥4` の場合に限り `α` と `β` を交換してください。同時に `b` を `s mod 4` で上書きし、`a` を保存します。例えば `a=3,b=1,α=0,β=1` なら、出力は `a=3,b=0,α=1,β=0` です。

`a,b∈{0,1,2,3}` と `α,β∈{0,1}` の全64基底が定義域です。追加の補助線は使いません。各基底を指定出力へ振幅 `+1` で移し、全体位相も含めて固定します。

使用できるゲートは `CNOT`、`Toffoli`、`MCX`、`Z` です。制御はすべて正制御です。中立回路 JSON で提出してください。
