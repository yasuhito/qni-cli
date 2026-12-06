---
id: confirmatory-authored/basic-gates/006
title: "虚数位相をもつ基底からの制御"
qubits: 2
available_gates:
  - H(target)
  - S(target)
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
          - ["•", "Y"]
          - ["H", 1]
---

`|y₀> = (|0>+i|1>)/√2`、`|y₁> = (|0>−i|1>)/√2` と置きます。右の線にこの基底で格納されたラベル `b` を使い、左の計算基底ビット `a` を必要に応じて反転してください。右の線は元の基底状態に戻します。

`|a>|y_b> → |a ⊕ b>|y_b>`

`⊕` は排他的論理和です。四つの入力基底の任意の重ね合わせに対し、上の式を線形に実装してください。

テンソル積の順番は `q0, q1` です。H、S、CNOT を使用でき、補助ビットは使えません。全体位相を含めて式の係数に合わせてください。
