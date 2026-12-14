---
id: timelimit-pilot/reversible/boundary-carry/06
title: 法5で更新値を渡す二段の加算
qubits: 6
available_gates:
  - X(target)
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
            - basis: "|001011>"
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
            - basis: "|010001>"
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
            - basis: "|011100>"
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
            - basis: "|100010>"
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
  - id: basis-001001
    setup_commands:
      - qni state set "1|001001>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|010000>"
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
            - basis: "|011011>"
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
            - basis: "|100001>"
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
            - basis: "|000100>"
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
            - basis: "|010100>"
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
            - basis: "|011010>"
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
            - basis: "|100000>"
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
            - basis: "|000011>"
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
            - basis: "|001001>"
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
            - basis: "|011001>"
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
            - basis: "|100100>"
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
            - basis: "|000010>"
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
            - basis: "|001000>"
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
            - basis: "|010011>"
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
            - basis: "|100011>"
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
            - basis: "|000001>"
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
            - basis: "|001100>"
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
            - basis: "|010010>"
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
            - basis: "|011000>"
              amplitude: {real: 1, imaginary: 0}
---

# 法5で更新値を渡す二段の加算

6本の量子ビットを、0始まりで ket の左から `q0,q1,q2,q3,q4,q5` とします。`q0,q1,q2` に整数 `x`、`q3,q4,q5` に整数 `y` を格納します。各レジスタのビットの重みは左から `4,2,1` です。

入力は `x,y∈{0,1,2,3,4}` の全組合せです。次の二段の更新結果を、同じ二つのレジスタに書いてください。

```text
u = (x+y) mod 5
v = (y+2u) mod 5
|x,y> ↦ |u,v>
```

剰余は常に `0` から `4` の範囲とします。第2段で使うのは第1段の結果 `u` です。例えば `(x,y)=(4,3)` の出力は `(2,2)` です。どちらかに `5,6,7` を含む入力での作用は任意です。追加の補助線は使いません。

定義域上で指定出力の振幅を `+1`、それ以外を `0` とし、入力ごとに位相を変えないでください。全体位相も固定します。

使用できるゲートは `X`、`Toffoli`、`MCX`、`Z` です。制御はすべて正制御です。中立回路 JSON で提出してください。
