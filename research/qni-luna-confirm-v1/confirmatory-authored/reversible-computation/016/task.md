---
id: confirmatory-authored/reversible-computation/016
title: 四ビット表の三項目を巡回する
qubits: 4
available_gates:
  - X(target)
  - MCX(controls, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: unitary
      up_to_global_phase: false
      reference_circuit:
        qubits: 4
        cols:
          - [1, "X", 1, 1]
          - ["X", "•", "•", "•"]
          - [1, "X", 1, 1]
          - ["•", "X", "•", "•"]
          - ["•", "•", "X", "•"]
          - [1, 1, "X", 1]
          - ["•", "•", "•", "X"]
          - [1, 1, "X", 1]
          - ["•", "•", "X", "•"]
          - ["•", "X", "•", "•"]
          - [1, "X", 1, 1]
          - ["X", "•", "•", "•"]
          - ["X", "•", "•", "•"]
          - [1, "X", 1, 1]
---

四ビット値の表の各桁は、左から順に `q0, q1, q2, q3` に対応する。例えば `1011` は `q0=1, q1=0, q2=1, q3=1` を表す。表で `0011 → 1100 → 1011 → 0011` の三項目を一つずつ先へ送る。矢印の出発点に含まれない残りの十三項目は元のままにする。

補助線は使わず、全計算基底で各出力の係数を +1 とする。重ね合わせの入力にもこの置換を線形に適用し、全体位相の差は許さない。使用できるゲートは X と MCX。
