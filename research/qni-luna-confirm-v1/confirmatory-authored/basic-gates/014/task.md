---
id: confirmatory-authored/basic-gates/014
title: "二つの制御による Y の打ち消し"
qubits: 3
available_gates:
  - S(target)
  - CZ(control, target)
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
          - ["•", 1, "Y"]
          - [1, "•", "Y"]
---

先頭2線のビットを保存し、両者が食い違う枝に限って、最後の線に Y を作用させてください。ここで Y は `|0> → i|1>`、`|1> → −i|0>` です。先頭2ビットが等しい枝では最後の線をそのまま出力します。この指定を3線の任意の入力に対して線形に実装してください。

線は左から `q0, q1, q2` です。使えるゲートは S、CZ、CNOT です。補助ビットを使わず、全体位相も含めて振幅を一致させてください。
