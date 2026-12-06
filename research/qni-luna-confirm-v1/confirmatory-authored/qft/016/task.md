---
id: confirmatory-authored/qft/016
title: グレイ符号で入出力する八点 QFT
qubits: 3
available_gates:
  - H(target)
  - ControlledPhase(angle, control, target)
  - SWAP(target1, target2)
  - CNOT(control, target)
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
          - ["•", "X", 1]
          - [1, "•", "X"]
          - ["H", 1, 1]
          - ["P(pi/2)", "•", 1]
          - ["P(pi/4)", 1, "•"]
          - [1, "H", 1]
          - [1, "P(pi/2)", "•"]
          - [1, 1, "H"]
          - ["Swap", 1, "Swap"]
          - [1, "•", "X"]
          - ["•", "X", 1]
---

3線の物理的な ket は左から `q0,q1,q2` と読む。論理整数 `j=0,…,7` は、通常の3桁二進表現に代えてグレイ符号 `g(j)=j XOR (j >> 1)` で表す。`>> 1` は上位に0を入れる右シフトで、得られた3桁は最上位から `q0,q1,q2` に置く。

`|g(x)> → (1/√8) Σ_{y=0}^7 exp(2πi x y/8)|g(y)>` を任意の入力へ線形に実装する。添字 x と y は論理整数とする。補助ビットは使わない。すべての入力に共通する一つの全体位相を許す。入力成分間の相対位相は式に従って保つ。

使用できるゲートは `H(target)`、`ControlledPhase(angle, control, target)`、`SWAP(target1, target2)`、`CNOT(control, target)`。上限は256操作。提出はトップレベルに `operations` 配列だけを持つ JSON とし、各操作に `gate`、`targets`、必要に応じて `controls` と `angle` を指定する。角度は `pi/4` のようなラジアンの固定実数式を文字列で指定する。
