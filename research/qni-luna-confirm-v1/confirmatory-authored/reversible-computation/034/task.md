---
id: confirmatory-authored/reversible-computation/034
title: "未使用コードを固定する剰余の倍算"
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
          - ["X", 1, 1]
          - ["•", "•", "X"]
          - ["X", 1, 1]
          - ["X", 1, 1]
          - ["•", "X", "•"]
          - ["X", 1, 1]
          - [1, "X", 1]
          - ["X", "•", "•"]
          - [1, "X", 1]
          - [1, "X", 1]
          - ["•", "•", "X"]
          - [1, "X", 1]
          - [1, "X", 1]
          - ["X", "•", "•"]
          - [1, "X", 1]
          - ["X", 1, 1]
          - ["•", "X", "•"]
          - ["X", 1, 1]
---

# 未使用コードを固定する剰余の倍算

3ビットの語を符号なし整数 `n` と読む。`0≤n≤4` では `n` を `2n mod 5` に写せ。`5, 6, 7` はこの符号で未使用の値とし、それぞれ同じ値に写す。

ket は左から最上位の `q0`、`q1`、最下位の `q2`。三線の任意の入力に作用し、補助ビットを使わない。各基底写像の係数を `+1` として全体位相も一致させる。使用できるゲートは X と Toffoli。
