---
id: timelimit-pilot/reversible/boundary-carry/01
title: しきい値で向きが変わる二ビット加算
qubits: 6
available_gates:
  - X(target)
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
            - basis: "|000100>"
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
            - basis: "|000000>"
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
            - basis: "|001100>"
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
            - basis: "|001000>"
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
  - id: basis-010010
    setup_commands:
      - qni state set "1|010010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|010100>"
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
            - basis: "|010000>"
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
            - basis: "|011100>"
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
            - basis: "|011000>"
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
            - basis: "|100010>"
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
            - basis: "|100100>"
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
            - basis: "|100110>"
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
            - basis: "|100000>"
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
            - basis: "|101110>"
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
            - basis: "|101010>"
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
            - basis: "|110110>"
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
            - basis: "|110000>"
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
            - basis: "|110010>"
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
  - id: basis-111000
    setup_commands:
      - qni state set "1|111000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|111110>"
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
            - basis: "|111000>"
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
            - basis: "|111010>"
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

# しきい値で向きが変わる二ビット加算

6本の量子ビットを使います。番号は0始まりで、ket の左端から `q0,q1,q2,q3,q4,q5` の順です。整数 `x` は `q0,q1,q2` に重み `4,2,1` で、整数 `y` は `q3,q4` に重み `2,1` で格納します。`q5` は補助線です。

`0 ≤ x ≤ 7`、`0 ≤ y ≤ 3` の全組合せについて、次の写像を単一の可逆回路で実装してください。補助線は `0` から開始し、出力でも `0` に戻します。

```text
|x,y,0> ↦ |x,(y+s(x)) mod 4,0>
s(x) = +1  (0 ≤ x ≤ 4)
s(x) = -1  (5 ≤ x ≤ 7)
```

剰余は `0,1,2,3` のいずれかです。例えば `x=4,y=3` では新しい `y` は `0`、`x=5,y=0` では `3` です。

各入力基底の指定出力の振幅を `+1` とし、ほかを `0` とします。全体位相も固定するため、重ね合わせの係数がそのまま対応する出力へ移ります。補助線が `1` の入力での作用は任意です。

使用できるゲートは `X`、`CNOT`、`Toffoli`、`MCX`、`Z` です。制御付きゲートはすべての制御線が `1` のとき作用します。中立回路 JSON で提出してください。
