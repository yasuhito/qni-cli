---
id: confirmatory-authored/basic-gates/040
title: 二線の基底成分を重みの異なる三項へ写す
qubits: 2
available_gates:
  - H(target)
  - CH(control, target)
  - CZ(control, target)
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
          - [H, 1]
          - ["•", H]
          - [X, "•"]
          - ["•", Z]
          - [1, Z]
---

# 二線の基底成分を重みの異なる三項へ写す

任意のビット `a,b ∈ {0,1}` に対して、計算基底の入力 `|ab⟩` を次の状態に写す。

`|ab⟩ → |bb⟩/√2 + (−1)^a (|10⟩ − (−1)^b |01⟩)/2`

ここで `|bb⟩` は、2本とも入力の末尾ビット `b` と同じ値を持つ基底状態を表す。任意の重ね合わせにもこの式を線形に適用する。

量子ビットは左から `q0`、`q1`。補助ビットは使わない。全体位相も含めて振幅を一致させること。

使用できるゲートは `H`、`CH`、`CZ`、`CNOT`。`CH(control, target)` は制御ビットが1の成分で対象に H を作用させる。`CZ(control, target)` は2本とも1の成分にだけ負号を付ける。
