---
id: confirmatory-authored/basic-gates/010
title: "先頭ビットで切り替える重ね合わせと位相"
qubits: 3
available_gates:
  - X(target)
  - CH(control, target)
  - ControlledPhase(angle, control, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: unitary
      up_to_global_phase: false
      reference_circuit:
        qubits: 3
        cols:
          - ["•", 1, "P(pi/2)"]
          - ["X", 1, 1]
          - ["•", "H", 1]
          - ["X", 1, 1]
---

先頭線を分岐ラベルとして保存し、その値に応じて次の作用を実装してください。`b,c∈{0,1}` とし、三線の任意の入力に下の式を線形に拡張して適用します。

- 先頭が0のとき、`|0bc> → (|00c> + (−1)^b |01c>)/√2`
- 先頭が1のとき、`|1bc> → i^c |1bc>`

ket は左から `q0, q1, q2` です。使えるのは X、CH、ControlledPhase です。ControlledPhase の角度はラジアンで、制御と対象の両方が1の基底成分に `exp(i·angle)` を掛けます。補助ビットは使わず、両枝を合わせて全体位相も固定します。
