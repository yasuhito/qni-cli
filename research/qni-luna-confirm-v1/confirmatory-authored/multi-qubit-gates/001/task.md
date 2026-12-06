---
id: confirmatory-authored/multi-qubit-gates/001
title: "枝ごとに異なる量子の目印を付ける"
qubits: 2
available_gates:
  - H(target)
  - CH(control, target)
  - CNOT(control, target)
allowed_commands:
  - qni add
grading_cases:
  - id: logical-zero
    setup_commands:
      - "qni state set \"|01>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00>"
              amplitude: {"real": 0.7071067811865476, "imaginary": 0}
            - basis: "|01>"
              amplitude: {"real": -0.7071067811865476, "imaginary": 0}
  - id: logical-one
    setup_commands:
      - "qni state set \"|11>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|10>"
              amplitude: {"real": 1, "imaginary": 0}
  - id: coherent-probe
    setup_commands:
      - "qni state set \"0.59999999999999998|01> + 0.80000000000000004i|11>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00>"
              amplitude: {"real": 0.4242640687119285, "imaginary": 0}
            - basis: "|01>"
              amplitude: {"real": -0.4242640687119285, "imaginary": 0}
            - basis: "|10>"
              amplitude: {"real": 0, "imaginary": 0.8}
---

# 枝ごとに異なる量子の目印を付ける

左の `q0` に任意の状態 `α|0⟩ + β|1⟩` を入れ、右の補助線 `q1` は `|1⟩` に初期化する。入力・出力の ket は左から `q0,q1` と読む。

出力を `α|0⟩|−⟩ + β|1⟩|0⟩` にする。ここで `|−⟩ = (|0⟩ − |1⟩)/√2`。補助線はこの式が指定する状態で返し、`α,β` の係数は全体位相も含めて保つ。`CH` は制御が 1 のときに H を作用させる。

使用できるゲートは `H`、`CH`、`CNOT`。中立回路 JSON で提出し、操作は最大 256 個とする。
