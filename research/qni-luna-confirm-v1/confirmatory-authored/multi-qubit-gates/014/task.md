---
id: confirmatory-authored/multi-qubit-gates/014
title: "位相反復符号の二ブロック間 CNOT"
qubits: 4
available_gates:
  - CNOT(control, target)
allowed_commands:
  - qni add
grading_cases:
  - id: "logical-00"
    setup_commands:
      - "qni state set \"0.25|0000> + 0.25|0001> + 0.25|0010> + 0.25|0011> + 0.25|0100> + 0.25|0101> + 0.25|0110> + 0.25|0111> + 0.25|1000> + 0.25|1001> + 0.25|1010> + 0.25|1011> + 0.25|1100> + 0.25|1101> + 0.25|1110> + 0.25|1111>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000>"
              amplitude: {"real": 0.25, "imaginary": 0}
            - basis: "|0001>"
              amplitude: {"real": 0.25, "imaginary": 0}
            - basis: "|0010>"
              amplitude: {"real": 0.25, "imaginary": 0}
            - basis: "|0011>"
              amplitude: {"real": 0.25, "imaginary": 0}
            - basis: "|0100>"
              amplitude: {"real": 0.25, "imaginary": 0}
            - basis: "|0101>"
              amplitude: {"real": 0.25, "imaginary": 0}
            - basis: "|0110>"
              amplitude: {"real": 0.25, "imaginary": 0}
            - basis: "|0111>"
              amplitude: {"real": 0.25, "imaginary": 0}
            - basis: "|1000>"
              amplitude: {"real": 0.25, "imaginary": 0}
            - basis: "|1001>"
              amplitude: {"real": 0.25, "imaginary": 0}
            - basis: "|1010>"
              amplitude: {"real": 0.25, "imaginary": 0}
            - basis: "|1011>"
              amplitude: {"real": 0.25, "imaginary": 0}
            - basis: "|1100>"
              amplitude: {"real": 0.25, "imaginary": 0}
            - basis: "|1101>"
              amplitude: {"real": 0.25, "imaginary": 0}
            - basis: "|1110>"
              amplitude: {"real": 0.25, "imaginary": 0}
            - basis: "|1111>"
              amplitude: {"real": 0.25, "imaginary": 0}
  - id: "logical-01"
    setup_commands:
      - "qni state set \"0.25|0000> - 0.25|0001> - 0.25|0010> + 0.25|0011> + 0.25|0100> - 0.25|0101> - 0.25|0110> + 0.25|0111> + 0.25|1000> - 0.25|1001> - 0.25|1010> + 0.25|1011> + 0.25|1100> - 0.25|1101> - 0.25|1110> + 0.25|1111>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000>"
              amplitude: {"real": 0.25, "imaginary": 0}
            - basis: "|0001>"
              amplitude: {"real": -0.25, "imaginary": 0}
            - basis: "|0010>"
              amplitude: {"real": -0.25, "imaginary": 0}
            - basis: "|0011>"
              amplitude: {"real": 0.25, "imaginary": 0}
            - basis: "|0100>"
              amplitude: {"real": 0.25, "imaginary": 0}
            - basis: "|0101>"
              amplitude: {"real": -0.25, "imaginary": 0}
            - basis: "|0110>"
              amplitude: {"real": -0.25, "imaginary": 0}
            - basis: "|0111>"
              amplitude: {"real": 0.25, "imaginary": 0}
            - basis: "|1000>"
              amplitude: {"real": 0.25, "imaginary": 0}
            - basis: "|1001>"
              amplitude: {"real": -0.25, "imaginary": 0}
            - basis: "|1010>"
              amplitude: {"real": -0.25, "imaginary": 0}
            - basis: "|1011>"
              amplitude: {"real": 0.25, "imaginary": 0}
            - basis: "|1100>"
              amplitude: {"real": 0.25, "imaginary": 0}
            - basis: "|1101>"
              amplitude: {"real": -0.25, "imaginary": 0}
            - basis: "|1110>"
              amplitude: {"real": -0.25, "imaginary": 0}
            - basis: "|1111>"
              amplitude: {"real": 0.25, "imaginary": 0}
  - id: "logical-10"
    setup_commands:
      - "qni state set \"0.25|0000> + 0.25|0001> + 0.25|0010> + 0.25|0011> - 0.25|0100> - 0.25|0101> - 0.25|0110> - 0.25|0111> - 0.25|1000> - 0.25|1001> - 0.25|1010> - 0.25|1011> + 0.25|1100> + 0.25|1101> + 0.25|1110> + 0.25|1111>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000>"
              amplitude: {"real": 0.25, "imaginary": 0}
            - basis: "|0001>"
              amplitude: {"real": -0.25, "imaginary": 0}
            - basis: "|0010>"
              amplitude: {"real": -0.25, "imaginary": 0}
            - basis: "|0011>"
              amplitude: {"real": 0.25, "imaginary": 0}
            - basis: "|0100>"
              amplitude: {"real": -0.25, "imaginary": 0}
            - basis: "|0101>"
              amplitude: {"real": 0.25, "imaginary": 0}
            - basis: "|0110>"
              amplitude: {"real": 0.25, "imaginary": 0}
            - basis: "|0111>"
              amplitude: {"real": -0.25, "imaginary": 0}
            - basis: "|1000>"
              amplitude: {"real": -0.25, "imaginary": 0}
            - basis: "|1001>"
              amplitude: {"real": 0.25, "imaginary": 0}
            - basis: "|1010>"
              amplitude: {"real": 0.25, "imaginary": 0}
            - basis: "|1011>"
              amplitude: {"real": -0.25, "imaginary": 0}
            - basis: "|1100>"
              amplitude: {"real": 0.25, "imaginary": 0}
            - basis: "|1101>"
              amplitude: {"real": -0.25, "imaginary": 0}
            - basis: "|1110>"
              amplitude: {"real": -0.25, "imaginary": 0}
            - basis: "|1111>"
              amplitude: {"real": 0.25, "imaginary": 0}
  - id: "logical-11"
    setup_commands:
      - "qni state set \"0.25|0000> - 0.25|0001> - 0.25|0010> + 0.25|0011> - 0.25|0100> + 0.25|0101> + 0.25|0110> - 0.25|0111> - 0.25|1000> + 0.25|1001> + 0.25|1010> - 0.25|1011> + 0.25|1100> - 0.25|1101> - 0.25|1110> + 0.25|1111>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000>"
              amplitude: {"real": 0.25, "imaginary": 0}
            - basis: "|0001>"
              amplitude: {"real": 0.25, "imaginary": 0}
            - basis: "|0010>"
              amplitude: {"real": 0.25, "imaginary": 0}
            - basis: "|0011>"
              amplitude: {"real": 0.25, "imaginary": 0}
            - basis: "|0100>"
              amplitude: {"real": -0.25, "imaginary": 0}
            - basis: "|0101>"
              amplitude: {"real": -0.25, "imaginary": 0}
            - basis: "|0110>"
              amplitude: {"real": -0.25, "imaginary": 0}
            - basis: "|0111>"
              amplitude: {"real": -0.25, "imaginary": 0}
            - basis: "|1000>"
              amplitude: {"real": -0.25, "imaginary": 0}
            - basis: "|1001>"
              amplitude: {"real": -0.25, "imaginary": 0}
            - basis: "|1010>"
              amplitude: {"real": -0.25, "imaginary": 0}
            - basis: "|1011>"
              amplitude: {"real": -0.25, "imaginary": 0}
            - basis: "|1100>"
              amplitude: {"real": 0.25, "imaginary": 0}
            - basis: "|1101>"
              amplitude: {"real": 0.25, "imaginary": 0}
            - basis: "|1110>"
              amplitude: {"real": 0.25, "imaginary": 0}
            - basis: "|1111>"
              amplitude: {"real": 0.25, "imaginary": 0}
---

# 位相反復符号の二ブロック間 CNOT

左から `q0,q1,q2,q3` と読み、`(q0,q1)` をブロック A、`(q2,q3)` をブロック B とする。各ブロックの論理基底は `|0_L⟩ = |+⟩|+⟩`、`|1_L⟩ = |−⟩|−⟩`。ここで `|±⟩ = (|0⟩ ± |1⟩)/√2` とする。

A を論理制御、B を論理対象とし、`|a_L⟩|b_L⟩ → |a_L⟩|(a⊕b)_L⟩` を実現する。この四つの積基底が張る空間の任意の入力に対応すること。結果は同じブロック配置に返し、全体位相を含めて係数を保つ。補助線はない。

使用できるゲートは `CNOT`。提出は中立回路 JSON とし、操作は最大 256 個。
