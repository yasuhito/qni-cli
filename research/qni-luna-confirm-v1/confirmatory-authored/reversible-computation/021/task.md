---
id: confirmatory-authored/reversible-computation/021
title: 選択値で片方の記録線を反転
qubits: 3
available_gates:
  - X(target)
  - CNOT(control, target)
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
          - ["X", 1, "X"]
          - ["•", "X", "•"]
          - [1, 1, "X"]
          - ["•", "X", "•"]
          - ["X", "X", 1]
          - ["•", "•", "X"]
          - [1, "X", 1]
          - ["•", "•", "X"]
---

三線を左から `|s u v>` とする。s が 0 なら u だけ、s が 1 なら v だけを反転する。選択線 s は保持し、u と v はどちらも初期値 0、1 を取れる。

全計算基底に指定どおり係数 +1 で作用し、その重ね合わせには線形に作用すること。全体位相の差も許さない。補助線なし。使用できるゲートは X と CNOT。
