---
id: timelimit-pilot/reversible/boundary-carry/04
title: グレイ符号で記録する折り返し巡回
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
            - basis: "|0011>"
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
            - basis: "|0110>"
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
            - basis: "|0010>"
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
            - basis: "|1100>"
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
            - basis: "|0100>"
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
            - basis: "|0111>"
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
            - basis: "|0101>"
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
            - basis: "|0000>"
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
            - basis: "|1000>"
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
            - basis: "|1011>"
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
            - basis: "|1001>"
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
            - basis: "|1101>"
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
            - basis: "|1111>"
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
            - basis: "|1010>"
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
            - basis: "|1110>"
              amplitude: {real: 1, imaginary: 0}
---

# グレイ符号で記録する折り返し巡回

4本の量子ビットを、0始まりで ket の左から `q0,q1,q2,q3` とします。`q0` は進行方向 `d` で、`0` が往路、`1` が復路です。位置 `p` は `0` から `7` の整数で、3ビットのグレイ符号 `g=p XOR floor(p/2)` として格納します。`q1,q2,q3` に入るのは `g` の重み `4,2,1` のビットです。

次の訪問順で、各基底を直後の基底へ進める回路を作ってください。対の成分は `(d,p)` です。

```text
(0,0), (0,1), …, (0,7), (1,7), (1,6), …, (1,0), (0,0), …
```

端点では同じ位置で方向だけを切り替えます。例えば往路の最後 `|0100>` の次は復路の最初 `|1100>` です。

全16基底を定義域とし、追加の補助線は使いません。指定出力の振幅を各入力基底に対して `+1` とし、重ね合わせで係数と位相を保ってください。全体位相も固定します。

使用できるゲートは `X`、`CNOT`、`Toffoli`、`MCX`、`Z` です。制御はすべて正制御です。中立回路 JSON で提出してください。
