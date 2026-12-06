---
id: confirmatory-authored/reversible-computation/033
title: 二つのフラグで反転と位相標識を選ぶ
qubits: 3
available_gates:
  - H(target)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: unitary
      up_to_global_phase: true
      reference_circuit:
        qubits: 3
        cols:
          - [1, X, 1]
          - ["•", "•", X]
          - [1, X, 1]
          - [X, 1, 1]
          - ["•", "•", X]
          - [X, 1, 1]
          - ["•", "•", Z]
---

# 二つのフラグで反転と位相標識を選ぶ

フラグ `a,b` のうち、1 がいくつあるかに応じて記録ビット `t` を次のように処理せよ。フラグの値は保存する。

| 1 の個数 | 記録ビットへの作用 |
| --- | --- |
| 0 個 | `t` を保存し、係数は `+1` |
| 1 個 | `t` を反転し、係数は `+1` |
| 2 個 | `t` を保存し、`t=0` なら係数は `+1`、`t=1` なら `−1` |

ket は左から `q0=a, q1=b, q2=t`。任意の三線入力に対して上の基底写像を線形に実装する。表の係数には、全8基底入力に共通の位相因子を一つだけ掛けてよい。したがって、表が定める入力成分間の相対位相は保つ。補助ビットは使わない。使用できるゲートは H、CNOT、Toffoli。
