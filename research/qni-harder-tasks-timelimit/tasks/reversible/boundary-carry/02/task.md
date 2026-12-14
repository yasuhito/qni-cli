---
id: timelimit-pilot/reversible/boundary-carry/02
title: 予約値を隔離する二桁の三進加算
qubits: 4
available_gates:
  - X(target)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
  - MCX(controls, target)
  - Z(target)
allowed_commands:
  - qni add
grading_cases:
  - id: basis-0000
    setup_commands:
      - qni state set "1|0000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0001>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0001
    setup_commands:
      - qni state set "1|0001>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0010>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0010
    setup_commands:
      - qni state set "1|0010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0100>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0011
    setup_commands:
      - qni state set "1|0011>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0011>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0100
    setup_commands:
      - qni state set "1|0100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0101>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0101
    setup_commands:
      - qni state set "1|0101>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0110>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0110
    setup_commands:
      - qni state set "1|0110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1000>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0111
    setup_commands:
      - qni state set "1|0111>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0111>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1000
    setup_commands:
      - qni state set "1|1000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1001>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1001
    setup_commands:
      - qni state set "1|1001>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1010>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1010
    setup_commands:
      - qni state set "1|1010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1011
    setup_commands:
      - qni state set "1|1011>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1011>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1100
    setup_commands:
      - qni state set "1|1100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1100>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1101
    setup_commands:
      - qni state set "1|1101>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1101>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1110
    setup_commands:
      - qni state set "1|1110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1110>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-1111
    setup_commands:
      - qni state set "1|1111>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1111>"
              amplitude: {real: 1, imaginary: 0}
---

# 予約値を隔離する二桁の三進加算

4本の量子ビットの番号は0始まりです。ket の左端から `q0,q1,q2,q3` と並べます。`q0,q1` が上位桁 `a`、`q2,q3` が下位桁 `b` を表し、各組のビットの重みは左から `2,1` です。`00,01,10` は各桁の値 `0,1,2` を表し、`11` は予約値です。

どちらの桁にも予約値がなければ、三進数 `3a+b` に `1` を法9で加え、結果を同じ二桁に書いてください。`(a,b)=(1,2)` は `(2,0)` に、`(2,2)` は `(0,0)` に移ります。少なくとも片方の桁が予約値なら、4ビット全体を入力のまま返します。

入力は4ビットの全16基底と、それらの重ね合わせです。追加の補助線は使いません。各基底は指定された ket に振幅 `+1` で移し、全体位相も固定してください。

使用できるゲートは `X`、`CNOT`、`Toffoli`、`MCX`、`Z` です。制御はすべて正制御です。中立回路 JSON で提出してください。
