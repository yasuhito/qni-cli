---
id: confirmatory-authored/basic-gates/011
title: "補助線を空に戻して残す位相"
qubits: 4
available_gates:
  - H(target)
  - S(target)
  - T(target)
  - CNOT(control, target)
allowed_commands:
  - qni add
grading_cases:
  - id: "input-000"
    setup_commands:
      - "qni state set '|0000>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000>"
              amplitude: {real: 0.5, imaginary: 0}
            - basis: "|0100>"
              amplitude: {real: 0, imaginary: 0.5}
            - basis: "|1000>"
              amplitude: {real: 0.5, imaginary: 0}
            - basis: "|1100>"
              amplitude: {real: 0, imaginary: 0.5}
  - id: "input-001"
    setup_commands:
      - "qni state set '|0010>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0010>"
              amplitude: {real: 0.35355339059327373, imaginary: 0.35355339059327373}
            - basis: "|0110>"
              amplitude: {real: -0.35355339059327373, imaginary: 0.35355339059327373}
            - basis: "|1010>"
              amplitude: {real: 0.35355339059327373, imaginary: 0.35355339059327373}
            - basis: "|1110>"
              amplitude: {real: -0.35355339059327373, imaginary: 0.35355339059327373}
  - id: "input-010"
    setup_commands:
      - "qni state set '|0100>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000>"
              amplitude: {real: 0.35355339059327373, imaginary: 0.35355339059327373}
            - basis: "|0100>"
              amplitude: {real: 0.35355339059327373, imaginary: -0.35355339059327373}
            - basis: "|1000>"
              amplitude: {real: 0.35355339059327373, imaginary: 0.35355339059327373}
            - basis: "|1100>"
              amplitude: {real: 0.35355339059327373, imaginary: -0.35355339059327373}
  - id: "input-011"
    setup_commands:
      - "qni state set '|0110>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0010>"
              amplitude: {real: 0.5, imaginary: 0}
            - basis: "|0110>"
              amplitude: {real: -0, imaginary: -0.5}
            - basis: "|1010>"
              amplitude: {real: 0.5, imaginary: 0}
            - basis: "|1110>"
              amplitude: {real: -0, imaginary: -0.5}
  - id: "input-100"
    setup_commands:
      - "qni state set '|1000>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000>"
              amplitude: {real: 0.35355339059327373, imaginary: 0.35355339059327373}
            - basis: "|0100>"
              amplitude: {real: -0.35355339059327373, imaginary: 0.35355339059327373}
            - basis: "|1000>"
              amplitude: {real: -0.35355339059327373, imaginary: -0.35355339059327373}
            - basis: "|1100>"
              amplitude: {real: 0.35355339059327373, imaginary: -0.35355339059327373}
  - id: "input-101"
    setup_commands:
      - "qni state set '|1010>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0010>"
              amplitude: {real: 0.5, imaginary: 0}
            - basis: "|0110>"
              amplitude: {real: 0, imaginary: 0.5}
            - basis: "|1010>"
              amplitude: {real: -0.5, imaginary: -0}
            - basis: "|1110>"
              amplitude: {real: -0, imaginary: -0.5}
  - id: "input-110"
    setup_commands:
      - "qni state set '|1100>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000>"
              amplitude: {real: 0.5, imaginary: 0}
            - basis: "|0100>"
              amplitude: {real: -0, imaginary: -0.5}
            - basis: "|1000>"
              amplitude: {real: -0.5, imaginary: -0}
            - basis: "|1100>"
              amplitude: {real: 0, imaginary: 0.5}
  - id: "input-111"
    setup_commands:
      - "qni state set '|1110>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0010>"
              amplitude: {real: 0.35355339059327373, imaginary: 0.35355339059327373}
            - basis: "|0110>"
              amplitude: {real: 0.35355339059327373, imaginary: -0.35355339059327373}
            - basis: "|1010>"
              amplitude: {real: -0.35355339059327373, imaginary: -0.35355339059327373}
            - basis: "|1110>"
              amplitude: {real: -0.35355339059327373, imaginary: 0.35355339059327373}
---

3線のデータに、補助線 `q3` を `|0>` で加えます。データの入力は任意です。計算基底入力について次の式を満たし、その作用を重ね合わせにも線形に適用してください。

`|abc0> → exp(iπp/4) |x_a>|y_b>|c>|0>`

ここで `p = a ⊕ b ⊕ c` は入力3ビットの排他的論理和です。`|x_a> = (|0>+(−1)^a |1>)/√2`、`|y_b> = (|0>+i(−1)^b |1>)/√2` とします。補助線はすべての入力で最後にデータと分離した `|0>` に戻してください。

線とテンソル積の順番は左から `q0, q1, q2, q3` です。H、S、T、CNOT を使用でき、指定の補助線を含めて4線だけを使います。全体位相も含めて出力を式に合わせてください。
