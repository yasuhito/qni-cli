---
id: timelimit-pilot/reversible/boundary-carry/05
title: 等号を含める借りの比較器
qubits: 6
available_gates:
  - X(target)
  - Toffoli(control1, control2, target)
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
            - basis: "|000010>"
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
            - basis: "|000000>"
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
            - basis: "|000110>"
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
            - basis: "|000100>"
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
            - basis: "|001100>"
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
            - basis: "|010110>"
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
            - basis: "|010100>"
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
            - basis: "|011010>"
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
            - basis: "|011000>"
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
            - basis: "|011110>"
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
            - basis: "|011100>"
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
  - id: basis-101000
    setup_commands:
      - qni state set "1|101000>"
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
            - basis: "|101000>"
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
            - basis: "|110010>"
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
            - basis: "|110100>"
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
            - basis: "|110110>"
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
            - basis: "|111000>"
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
            - basis: "|111010>"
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
            - basis: "|111110>"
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
            - basis: "|111100>"
              amplitude: {real: 1, imaginary: 0}
---

# 等号を含める借りの比較器

6本の量子ビットを、0始まりで ket の左から `q0,q1,q2,q3,q4,q5` とします。`q0,q1` が符号なし整数 `x`、`q2,q3` が符号なし整数 `y` で、どちらの組も左から重み `2,1` です。`q4` はフラグ `f`、`q5` は補助線です。

`x,y` を保存し、整数の比較で `x≤y` の場合に限って `f` を反転してください。特に `x=y` でも反転します。入力では `0≤x,y≤3`、`f∈{0,1}` で、補助線は `0` から開始し `0` に戻します。補助線が `1` の入力での作用は任意です。

```text
|x,y,f,0> ↦ |x,y,f XOR [x≤y],0>
```

角括弧は条件が真なら1、偽なら0です。各基底は指定出力に係数 `+1` で移してください。全体位相も固定するので、定義域の基底で作る任意の重ね合わせについても係数を保ちます。

使用できるゲートは `X`、`Toffoli`、`Z` です。Toffoli は両方の制御線が `1` の場合に作用します。中立回路 JSON で提出してください。
