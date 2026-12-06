---
id: confirmatory-authored/qft/038
title: 偶数パリティ符号のままフーリエ変換する
qubits: 3
available_gates:
  - H(target)
  - ControlledPhase(angle, control, target)
  - SWAP(target1, target2)
  - CNOT(control, target)
allowed_commands:
  - qni add
grading_cases:
  - id: input-000
    setup_commands:
      - "qni state set \"1|000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|000>"
              amplitude: {real: 0.5, imaginary: 0}
            - basis: "|011>"
              amplitude: {real: 0.5, imaginary: 0}
            - basis: "|101>"
              amplitude: {real: 0.5, imaginary: 0}
            - basis: "|110>"
              amplitude: {real: 0.5, imaginary: 0}
  - id: input-001
    setup_commands:
      - "qni state set \"1|011>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|000>"
              amplitude: {real: 0.5, imaginary: 0}
            - basis: "|011>"
              amplitude: {real: 0, imaginary: 0.5}
            - basis: "|101>"
              amplitude: {real: -0.5, imaginary: 0}
            - basis: "|110>"
              amplitude: {real: 0, imaginary: -0.5}
  - id: input-002
    setup_commands:
      - "qni state set \"1|101>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|000>"
              amplitude: {real: 0.5, imaginary: 0}
            - basis: "|011>"
              amplitude: {real: -0.5, imaginary: 0}
            - basis: "|101>"
              amplitude: {real: 0.5, imaginary: 0}
            - basis: "|110>"
              amplitude: {real: -0.5, imaginary: 0}
  - id: input-003
    setup_commands:
      - "qni state set \"1|110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|000>"
              amplitude: {real: 0.5, imaginary: 0}
            - basis: "|011>"
              amplitude: {real: 0, imaginary: -0.5}
            - basis: "|101>"
              amplitude: {real: -0.5, imaginary: 0}
            - basis: "|110>"
              amplitude: {real: 0, imaginary: 0.5}
---

# 偶数パリティ符号のままフーリエ変換する

3本を左から `q0,q1,q2` とします。x を上位から2ビット a,b で書き、符号語を `C(x)=|a,b,a XOR b>` とします。四つの符号語の任意の重ね合わせを入力とします。出力も同じ符号を使い、各符号語に対して次の写像を満たしてください。

`C(x) → Σ[y=0..3] exp(2πixy/4) C(y)/2`

`q2` は入力にも出力にも含まれる符号の検査桁です。追加の補助ビットは使いません。出力は全体位相も含めて指定の振幅に合わせてください。使用できるゲートは `H`、`ControlledPhase`、`SWAP`、`CNOT` です。
