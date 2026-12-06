---
id: confirmatory-authored/multi-qubit-gates/010
title: "虚位相で定義したベル基底のラベル復号"
qubits: 2
available_gates:
  - Phase(angle, target)
  - CNOT(control, target)
  - H(target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: unitary
      up_to_global_phase: true
      reference_circuit:
        qubits: 2
        cols:
          - ["•", X]
          - ["P(-pi/2)", 1]
          - [H, 1]
---

# 虚位相で定義したベル基底のラベル復号

ビット `s,b∈{0,1}` に対し、基底状態 `(|0,b⟩ + i(−1)^s |1,1⊕b⟩)/√2` にラベル `(s,b)` を付ける。`⊕` は排他的論理和。四つの基底状態をそれぞれ `|s,b⟩` へ移す一つの回路を構成する。ラベル付き基底の任意の重ね合わせでも、各係数をそのまま対応する計算基底に移す。

入力も出力も ket の左の桁は `q0`、右の桁は `q1`。補助ビットは用いない。四つのラベルに共通する全体位相を一つ許す。重ね合わせの各成分の相対位相は保つ。

使用できるゲートは `Phase`、`CNOT`、`H`。提出は中立回路 JSON とし、操作は最大 256 個。
