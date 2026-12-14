---
id: timelimit-pilot/reversible/boundary-carry/03
title: 符号絶対値から二の補数への減算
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
  - id: basis-001000
    setup_commands:
      - qni state set "1|001000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|001000>"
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
            - basis: "|001010>"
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
            - basis: "|001100>"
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
            - basis: "|001110>"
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
            - basis: "|010000>"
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
            - basis: "|010010>"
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
            - basis: "|010100>"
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
            - basis: "|010110>"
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
            - basis: "|011100>"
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
            - basis: "|011110>"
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
            - basis: "|111110>"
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
            - basis: "|111100>"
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
            - basis: "|111010>"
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
            - basis: "|111000>"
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
            - basis: "|110110>"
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
            - basis: "|110100>"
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
            - basis: "|110010>"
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
            - basis: "|110000>"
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
            - basis: "|101110>"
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
            - basis: "|101100>"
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
            - basis: "|101010>"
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
            - basis: "|101000>"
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
            - basis: "|100110>"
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
            - basis: "|100100>"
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
            - basis: "|100010>"
              amplitude: {real: 1, imaginary: 0}
---

# 符号絶対値から二の補数への減算

6本の量子ビットを、0始まりで ket の左から `q0,q1,q2,q3,q4,q5` とします。入力では `q0` が符号 `s`、`q1,q2,q3,q4` が重み `8,4,2,1` の絶対値 `m` です。表す整数は `n=(-1)^s m` です。`q5` は補助線で、入力も出力も `0` とします。

同じ先頭5本に `n` の5ビット二の補数表現を書いてください。出力の `q0,q1,q2,q3,q4` の重みは順に `-16,8,4,2,1` です。例えば入力のデータ部 `10001` は `-1` を表すので、出力のデータ部は `11111` です。

定義域は `q5=0` で、符号絶対値の負のゼロ `(s,m)=(1,0)` を除く全入力基底です。その線形包上で、指定された出力 ket に各入力基底を振幅 `+1` で移してください。全体位相を含めて比較します。定義域外の作用は任意です。`q5` へのゲートの適用は任意です。

使用できるゲートは `CNOT`、`Toffoli`、`MCX`、`Z` です。制御はすべて正制御です。中立回路 JSON で提出してください。
