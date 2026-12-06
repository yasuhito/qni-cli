---
id: confirmatory-authored/basic-gates/002
title: "食い違う二ビットの位相"
qubits: 2
available_gates:
  - S(target)
  - CZ(control, target)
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
          - ["S", 1]
          - [1, "S"]
          - ["•", "Z"]
---

二つのビットの値が食い違う計算基底成分だけ、振幅を `i` 倍してください。`|01>` と `|10>` の係数が `i` 倍になり、`|00>` と `|11>` の係数は元の値を保ちます。四つの成分を任意に重ね合わせた入力に、この対角作用を実装してください。

各 ket の左端が `q0`、右端が `q1` です。S と CZ を使用でき、補助ビットは使えません。この変換では全体位相も固定します。
