---
id: confirmatory-authored/multi-qubit-gates/013
title: "補助線からデータ線へ返る負号"
qubits: 2
available_gates:
  - X(target)
  - CNOT(control, target)
allowed_commands:
  - qni add
grading_cases:
  - id: "zero"
    setup_commands:
      - "qni state set \"0.70710678118654757|00> - 0.70710678118654757|01>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: true
          expected:
            - basis: "|00>"
              amplitude: {"real": 0.7071067811865476, "imaginary": 0}
            - basis: "|01>"
              amplitude: {"real": -0.7071067811865476, "imaginary": 0}
  - id: "one"
    setup_commands:
      - "qni state set \"0.70710678118654757|10> - 0.70710678118654757|11>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: true
          expected:
            - basis: "|10>"
              amplitude: {"real": -0.7071067811865476, "imaginary": 0}
            - basis: "|11>"
              amplitude: {"real": 0.7071067811865476, "imaginary": 0}
  - id: "plus"
    setup_commands:
      - "qni state set \"0.50000000000000011|00> - 0.50000000000000011|01> + 0.50000000000000011|10> - 0.50000000000000011|11>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: true
          expected:
            - basis: "|00>"
              amplitude: {"real": 0.5000000000000001, "imaginary": 0}
            - basis: "|01>"
              amplitude: {"real": -0.5000000000000001, "imaginary": 0}
            - basis: "|10>"
              amplitude: {"real": -0.5000000000000001, "imaginary": 0}
            - basis: "|11>"
              amplitude: {"real": 0.5000000000000001, "imaginary": 0}
---

# 補助線からデータ線へ返る負号

左の `q0` に任意のデータ状態 `α|0⟩ + β|1⟩` があり、右の補助線 `q1` は `|−⟩ = (|0⟩ − |1⟩)/√2` に初期化されている。入力 ket は `q0,q1` の順とする。

データを `α|0⟩ − β|1⟩` に変え、補助線をデータと分離された `|−⟩` に返す。二線の出力全体に共通する位相を一つ許す。データの二成分の相対位相は式のとおりに合わせる。

使用できるゲートは `X`、`CNOT`。提出は中立回路 JSON とし、操作は最大 256 個。
