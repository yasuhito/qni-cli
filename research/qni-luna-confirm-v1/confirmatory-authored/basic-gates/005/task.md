---
id: confirmatory-authored/basic-gates/005
title: "プラスとマイナスを逆順に読む"
qubits: 1
available_gates:
  - H(target)
  - X(target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: unitary
      up_to_global_phase: true
      reference_circuit:
        qubits: 1
        cols:
          - ["Z"]
          - ["H"]
---

1線の入力について、`(|0>+|1>)/√2` を `|1>` に、`(|0>−|1>)/√2` を `|0>` に移してください。この二つを基底として、任意の重ね合わせにも同じ回路を使います。

対象は `q0` だけで、補助ビットは使いません。使用できるのは H と X です。回路全体に共通する位相を一つ許容します。二つの出力の相対位相は保ってください。
