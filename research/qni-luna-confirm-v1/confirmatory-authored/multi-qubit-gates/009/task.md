---
id: confirmatory-authored/multi-qubit-gates/009
title: "ゼロ側と一側を組み合わせた二重制御"
qubits: 3
available_gates:
  - X(target)
  - Toffoli(control1, control2, target)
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
          - ["X", 1, 1]
---

# ゼロ側と一側を組み合わせた二重制御

三線を左から `q0,q1,q2` とする。`q0=0` かつ `q2=1` のときだけ中央の `q1` を反転し、両端の値は常に元のまま返す。たとえば `|001⟩` と `|011⟩` を係数 1 で交換する。

任意の三線入力に線形に作用させる。補助ビットは用いず、付加位相は全体位相も含めてゼロとする。`Toffoli` は二つの制御がともに 1 の場合に作用する。

使用できるゲートは `X`、`Toffoli`。提出は中立回路 JSON とし、操作は最大 256 個。
