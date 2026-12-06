---
id: confirmatory-authored/reversible-computation/017
title: 配線を移しながらビットマスクを掛ける
qubits: 3
available_gates:
  - CNOT(control, target)
  - SWAP(target1, target2)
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
          - ["X", 1, 1]
          - ["•", "X", "•"]
          - ["•", "•", "X"]
          - ["•", "X", "•"]
          - ["X", 1, "X"]
          - ["•", "X", "•"]
          - ["•", "X", "•"]
          - [1, 1, "X"]
          - ["•", "•", "X"]
          - [1, 1, "X"]
          - ["•", "X", "•"]
          - [1, "X", "X"]
          - ["•", "•", "X"]
          - [1, "X", 1]
---

三線を左から `|a b c>` と読む。右端の値を a との排他的論理和に変え、その結果を中央線へ移す。中央線の元の値は右端へ、左端の値は左端へ出す。すなわち出力順は `|a (a ⊕ c) b>`。

三線の初期値をすべて任意とする。上の出力は係数 +1 とし、重ね合わせも線形に変換する。全体位相の差は許さない。補助線なし。使用できるゲートは CNOT と SWAP。
