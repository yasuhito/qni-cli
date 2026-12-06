---
id: confirmatory-authored/reversible-computation/001
title: 1 の個数で並べたときの順位を求める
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
          - ["•", X, 1]
          - ["•", 1, X]
          - [X, "•", "•"]
          - ["•", 1, X]
          - [1, X, "•"]
---

# 1 の個数で並べたときの順位を求める

3ビットの語を、1 の個数が少ない順に並べます。1 の個数が同じ語は、符号なしの二進数として値が大きい順に並べます。先頭の順位を 0 とし、入力の各基底語を、その順位を表す3ビットの基底語に写してください。例えば `100` は 1 が一つの語の中で先頭なので、全体で順位 1 となり `|001>` に写ります。

入出力とも、左から `q0,q1,q2` を上位桁から並べます。8通りすべての基底入力を許し、それらの任意の重ね合わせにはこの写像を線形に適用します。全体位相を含め、基底語を振幅 +1 で写してください。

使えるゲートは `CNOT` と `Toffoli` です。補助ビットは使いません。
