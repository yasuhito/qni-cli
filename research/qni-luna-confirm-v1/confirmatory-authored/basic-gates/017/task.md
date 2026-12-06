---
id: confirmatory-authored/basic-gates/017
title: "01 と 10 の間で振幅を混ぜる"
qubits: 2
available_gates:
  - CNOT(control, target)
  - CZ(control, target)
  - CRx(angle, control, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: unitary
      up_to_global_phase: false
      reference_circuit:
        qubits: 2
        cols:
          - ["X", "•"]
          - ["•", "Rx(π/2)"]
          - ["X", "•"]
          - ["•", "Z"]
---

# 01 と 10 の間で振幅を混ぜる

任意の2量子ビット入力に対して、次の基底変換を実現してください。重ね合わせには同じ規則を線形に適用します。

| 入力 | 出力 |
| --- | --- |
| `|00>` | `|00>` |
| `|01>` | `(|01> − i|10>)/√2` |
| `|10>` | `(|10> − i|01>)/√2` |
| `|11>` | `−|11>` |

ket の左が `q0`、右が `q1` です。補助ビットは使いません。表の係数は全体位相も含めて一致させてください。

使えるゲートは `CNOT`、`CZ`、`CRx` です。`CRx(θ)` は制御が `1` のとき、対象に `cos(θ/2) I − i sin(θ/2) X` を作用させます。角度はラジアンです。
