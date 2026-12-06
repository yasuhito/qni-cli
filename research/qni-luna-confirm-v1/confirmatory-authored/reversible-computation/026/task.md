---
id: confirmatory-authored/reversible-computation/026
title: "三つの投票の多数決オラクル"
qubits: 4
available_gates:
  - Toffoli(control1, control2, target)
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
          - ["X", 1, 1, 1]
          - ["•", "•", "•", "X"]
          - ["X", 1, 1, 1]
          - [1, "X", 1, 1]
          - ["•", "•", "•", "X"]
          - [1, "X", 1, 1]
          - [1, 1, "X", 1]
          - ["•", "•", "•", "X"]
          - [1, 1, "X", 1]
          - ["•", "•", "•", "X"]
---

# 三つの投票の多数決オラクル

三つの投票 `a, b, c` のうち二つ以上が 1 のときだけ、記録ビット `t` を反転せよ。投票の三線は入力値を保つ。たとえば賛成が三票なら、記録は一回分だけ反転する。

ket の左から `q0=a, q1=b, q2=c, q3=t` とする。記録ビットを含め入力は任意で、補助ビットは使わない。どの基底入力にも係数 `+1` の指定の写像を実装し、全体位相も合わせる。使用できるゲートは Toffoli。
