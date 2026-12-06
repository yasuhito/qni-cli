---
id: confirmatory-authored/reversible-computation/037
title: "和と桁上がりを別々に記録する半加算"
qubits: 3
available_gates:
  - CNOT(control, target)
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
          - [1, 1, "X"]
          - ["•", "X", "•"]
          - [1, 1, "X"]
          - [1, "X", 1]
          - ["•", "•", "X"]
          - [1, "X", 1]
          - [1, 1, "X"]
          - ["•", "X", "•"]
          - [1, 1, "X"]
          - ["•", "•", "X"]
          - [1, 1, "X"]
          - ["•", "X", "•"]
          - [1, 1, "X"]
---

# 和と桁上がりを別々に記録する半加算

1ビットずつの足し算 `a+b` について、下位の和を元の `b` の線に、桁上がりを記録線 `t` に書け。`a` は保存する。`t` の既存値には桁上がりを排他的論理和で足す。すなわち `|a b t> → |a, a⊕b, t⊕(a∧b)>` とする。

ket の左から `q0=a, q1=b, q2=t`。三線の入力値はいずれも任意で、追加の補助ビットは使わない。指定の基底写像はすべて係数 `+1` とし、全体位相も一致させる。使用できるゲートは CNOT と Toffoli。
