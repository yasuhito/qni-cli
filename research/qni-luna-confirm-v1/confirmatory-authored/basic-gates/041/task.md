---
id: confirmatory-authored/basic-gates/041
title: 末尾ビットで和差と符号を切り替える
qubits: 2
available_gates:
  - X(target)
  - CH(control, target)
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
          - ["Z", "•"]
          - [1, "X"]
          - ["H", "•"]
          - [1, "X"]
---

# 末尾ビットで和差と符号を切り替える

末尾ビットを保存し、その値によって先頭ビットへの作用を切り替える。各計算基底入力の出力は次のとおり。

- `|00⟩ → (|00⟩ + |10⟩)/√2`
- `|10⟩ → (|00⟩ − |10⟩)/√2`
- `|01⟩ → |01⟩`
- `|11⟩ → −|11⟩`

任意の重ね合わせにもこの対応を線形に適用する。`CH` と `CZ` は、制御ビットが1の成分で対象にそれぞれ H と Z を作用させる。

量子ビットは左から `q0`、`q1`。補助ビットは使わない。全体位相も含めて振幅を一致させること。使用できるゲートは `X`、`CH`、`CZ`。
