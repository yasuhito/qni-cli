---
id: confirmatory-authored/multi-qubit-gates/012
title: "もつれた二線にデータを符号化する"
qubits: 3
available_gates:
  - H(target)
  - CNOT(control, target)
  - CZ(control, target)
allowed_commands:
  - qni add
grading_cases:
  - id: logical-zero
    setup_commands:
      - "qni state set \"0.70710678118654757|000> + 0.70710678118654757i|011>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|000>"
              amplitude: {"real": 0.5, "imaginary": 0}
            - basis: "|011>"
              amplitude: {"real": 0, "imaginary": 0.5}
            - basis: "|100>"
              amplitude: {"real": 0.5, "imaginary": 0}
            - basis: "|111>"
              amplitude: {"real": 0, "imaginary": 0.5}
  - id: logical-one
    setup_commands:
      - "qni state set \"0.70710678118654757|100> + 0.70710678118654757i|111>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|001>"
              amplitude: {"real": 0.5, "imaginary": 0}
            - basis: "|010>"
              amplitude: {"real": 0, "imaginary": -0.5}
            - basis: "|101>"
              amplitude: {"real": 0.5, "imaginary": 0}
            - basis: "|110>"
              amplitude: {"real": 0, "imaginary": -0.5}
  - id: coherent-probe
    setup_commands:
      - "qni state set \"0.42426406871192851|000> + 0.42426406871192851i|011> + 0.56568542494923812|100> + 0.56568542494923812i|111>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|000>"
              amplitude: {"real": 0.3, "imaginary": 0}
            - basis: "|001>"
              amplitude: {"real": 0.4, "imaginary": 0}
            - basis: "|010>"
              amplitude: {"real": 0, "imaginary": -0.4}
            - basis: "|011>"
              amplitude: {"real": 0, "imaginary": 0.3}
            - basis: "|100>"
              amplitude: {"real": 0.3, "imaginary": 0}
            - basis: "|101>"
              amplitude: {"real": 0.4, "imaginary": 0}
            - basis: "|110>"
              amplitude: {"real": 0, "imaginary": -0.4}
            - basis: "|111>"
              amplitude: {"real": 0, "imaginary": 0.3}
---

# もつれた二線にデータを符号化する

左から `q0,q1,q2` と読む。`q0` に任意のデータ `α|0⟩ + β|1⟩` を入れ、`q1,q2` は二線状態 `|E⟩ = (|00⟩ + i|11⟩)/√2` に初期化する。データの複素係数を `q1,q2` の二つの符号語に移す。

- 論理 0 の符号語は `|E⟩`。
- 論理 1 の符号語は `|O⟩ = (|01⟩ − i|10⟩)/√2`。

出力は `|+⟩(α|E⟩ + β|O⟩)` とする。`|+⟩ = (|0⟩ + |1⟩)/√2` は元のデータ線 `q0` に返し、符号語とは分離させる。全体位相を含めてこの式に合わせる。三線以外の補助線は使わない。

使用できるゲートは `H`、`CNOT`、`CZ`。中立回路 JSON で提出し、操作は最大 256 個とする。
