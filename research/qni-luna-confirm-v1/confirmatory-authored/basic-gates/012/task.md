---
id: confirmatory-authored/basic-gates/012
title: "ベル基底の二つのラベルを入れ替える"
qubits: 2
available_gates:
  - H(target)
  - CNOT(control, target)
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
          - ["H", 1]
          - [1, "H"]
          - ["Swap", "Swap"]
---

二量子ビットの基底 `|B_ab>` を、ビット `a,b∈{0,1}` に対して次のように定義します。`⊕` は排他的論理和です。

`|B_ab> = (|0 b> + (−1)^a |1 (1⊕b)>)/√2`

入力はこの4状態の任意の重ね合わせです。各基底状態を `|B_ab> → +|B_ba>` と写してください。特に `|B_11>` の係数も `+1` のままです。

各 ket の左が `q0`、右が `q1` です。使えるゲートは H と CNOT で、補助ビットは使いません。全体位相まで指定の式に一致させてください。
