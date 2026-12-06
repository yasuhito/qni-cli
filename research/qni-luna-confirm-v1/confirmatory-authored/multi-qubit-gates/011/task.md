---
id: confirmatory-authored/multi-qubit-gates/011
title: "未知の借用線を返す三重制御パウリ対"
qubits: 6
available_gates:
  - H(target)
  - Toffoli(control1, control2, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: unitary
      up_to_global_phase: false
      reference_circuit:
        qubits: 6
        cols:
          - ["•", "•", "•", 1, "X", 1]
          - ["•", "•", "•", 1, 1, "Z"]
---

# 未知の借用線を返す三重制御パウリ対

六線を左から `q0,q1,q2,q3,q4,q5` とする。`q0,q1,q2` がすべて 1 の成分だけで `q4` に X、`q5` に Z を作用させる。それ以外の成分には恒等変換を施す。三つの制御値も保つ。

`q3` は借用線として使える。値は初期化されておらず、残りの線とエンタングルしている場合もある。演算全体が `q3` 上で恒等となるように返す。入力は任意の六線状態で、追加の線は使わず、全体位相を含めて指定の変換に一致させる。

使用できるゲートは `H`、`Toffoli`。提出は中立回路 JSON とし、操作は最大 256 個。
