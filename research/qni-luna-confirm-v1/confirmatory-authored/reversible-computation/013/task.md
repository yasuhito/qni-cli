---
id: confirmatory-authored/reversible-computation/013
title: 位相反転の受け手を返す AND オラクル
qubits: 3
available_gates:
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
allowed_commands:
  - qni add
grading_cases:
  - id: inputs-00
    setup_commands:
      - qni state set "0.7071067811865476|000>-0.7071067811865476|001>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|000>"
              amplitude: {real: 0.7071067811865476, imaginary: 0.0}
            - basis: "|001>"
              amplitude: {real: -0.7071067811865476, imaginary: 0.0}
  - id: inputs-01
    setup_commands:
      - qni state set "0.7071067811865476|010>-0.7071067811865476|011>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|010>"
              amplitude: {real: 0.7071067811865476, imaginary: 0.0}
            - basis: "|011>"
              amplitude: {real: -0.7071067811865476, imaginary: 0.0}
  - id: inputs-10
    setup_commands:
      - qni state set "0.7071067811865476|100>-0.7071067811865476|101>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|100>"
              amplitude: {real: 0.7071067811865476, imaginary: 0.0}
            - basis: "|101>"
              amplitude: {real: -0.7071067811865476, imaginary: 0.0}
  - id: inputs-11
    setup_commands:
      - qni state set "0.7071067811865476|110>-0.7071067811865476|111>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|110>"
              amplitude: {real: -0.7071067811865476, imaginary: 0.0}
            - basis: "|111>"
              amplitude: {real: 0.7071067811865476, imaginary: 0.0}
---

左から `|a b>` のデータ二線と補助線 `q2` を並べる。補助線は `|−> = (|0> − |1>)/√2` に初期化済みとする。データが 11 の場合だけ振幅を −1 倍し、00、01、10 の場合は +1 倍する。データの値を保ち、補助線はデータと分離した同じ `|−>` に返す。

この作用はデータの任意の重ね合わせにも適用する。全体位相の差も許さない。使用できるゲートは CNOT、Toffoli。
