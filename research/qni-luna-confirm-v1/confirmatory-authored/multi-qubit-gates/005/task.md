---
id: confirmatory-authored/multi-qubit-gates/005
title: "二種類の符号化の記録をほどく"
qubits: 3
available_gates:
  - CNOT(control, target)
  - CZ(control, target)
allowed_commands:
  - qni add
grading_cases:
  - id: logical-zero
    setup_commands:
      - "qni state set \"0.70710678118654757|000> + 0.70710678118654757i|001>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|000>"
              amplitude: {"real": 0.7071067811865476, "imaginary": 0}
            - basis: "|001>"
              amplitude: {"real": 0, "imaginary": 0.7071067811865476}
  - id: logical-one
    setup_commands:
      - "qni state set \"0.70710678118654757|110> - 0.70710678118654757i|111>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|100>"
              amplitude: {"real": 0.7071067811865476, "imaginary": 0}
            - basis: "|101>"
              amplitude: {"real": 0, "imaginary": 0.7071067811865476}
  - id: coherent-probe
    setup_commands:
      - "qni state set \"0.42426406871192851|000> + 0.42426406871192851i|001> - 0.56568542494923812|110> + 0.56568542494923812i|111>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|000>"
              amplitude: {"real": 0.4242640687119285, "imaginary": 0}
            - basis: "|001>"
              amplitude: {"real": 0, "imaginary": 0.4242640687119285}
            - basis: "|100>"
              amplitude: {"real": -0.5656854249492381, "imaginary": 0}
            - basis: "|101>"
              amplitude: {"real": 0, "imaginary": -0.5656854249492381}
---

# 二種類の符号化の記録をほどく

三線を左から `q0,q1,q2` とする。`q0` がデータ線で、残る二線にはすでにデータに対応する記録が入っている。`|±_y⟩ = (|0⟩ ± i|1⟩)/√2` とし、入力範囲を次の形の任意の正規化状態とする。

`α|00⟩|+_y⟩ + β|11⟩|−_y⟩`

二つの記録をコヒーレントに消し、出力を `(α|0⟩ + β|1⟩) |0⟩ |+_y⟩` にする。全体位相を含めて係数を保ち、追加の補助線は使わない。

使用できるゲートは `CNOT`、`CZ`。中立回路 JSON で提出し、操作は最大 256 個とする。
