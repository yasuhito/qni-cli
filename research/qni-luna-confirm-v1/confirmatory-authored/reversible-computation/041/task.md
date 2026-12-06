---
id: confirmatory-authored/reversible-computation/041
title: 優先受付の結果と同時要求を可逆に記録
qubits: 3
available_gates:
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
allowed_commands:
  - qni add
grading_cases:
  - id: basis-000
    setup_commands: ["qni state set '1|000>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|000>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-010
    setup_commands: ["qni state set '1|010>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|110>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-100
    setup_commands: ["qni state set '1|100>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|100>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-110
    setup_commands: ["qni state set '1|110>'"]
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|101>"
              amplitude: {real: 1, imaginary: 0}
---

# 優先受付の結果と同時要求を可逆に記録

上位窓口からの要求を `a`、下位窓口からの要求を `b` で表す。1 が要求ありを示す。要求があれば一件を受け付け、同時に来た場合は上位を選ぶ。三線の入力 `|a b 0>` を、次の三つのフラグを並べた `|u v w>` に変換せよ。

- `u` は要求が少なくとも一つあったとき 1。
- `v` は下位の要求が選ばれたとき 1。
- `w` は上下の要求が同時にあったとき 1。

入出力とも ket は左から `q0, q1, q2`。入力の `a,b` は任意で、`q2` は最初に 0。出力では `q2` にフラグ `w` を残す。追加の補助ビットは使わない。指定された各基底入力を係数 `+1` で写し、全体位相も一致させる。使用できるゲートは CNOT と Toffoli。
