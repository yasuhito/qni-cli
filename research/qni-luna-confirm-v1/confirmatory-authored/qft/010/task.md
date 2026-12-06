---
id: confirmatory-authored/qft/010
title: 制御位相ゲートを使わない四点 QFT
qubits: 2
available_gates:
  - H(target)
  - CNOT(control, target)
  - Rz(angle, target)
  - Phase(angle, target)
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
          - ["H", 1]
          - ["P(pi/2)", "•"]
          - [1, "H"]
          - ["Swap", "Swap"]
---

2線 `q0,q1` に任意の状態が与えられる。左端の `q0` を最上位とし、正符号の4点量子フーリエ変換 `|x> → (1/2)Σ_{y=0}^3 exp(2πi x y/4)|y>` を通常の二進順で実現する。

使える二線ゲートは CNOT のみ。`Rz(θ)=diag(exp(−iθ/2),exp(iθ/2))`、`Phase(θ)=diag(1,exp(iθ))` とする。補助ビットは使わない。すべての入力に共通する一つの全体位相を許す。入力成分間の相対位相は式に従って保つ。

使用できるゲートは `H(target)`、`CNOT(control, target)`、`Rz(angle, target)`、`Phase(angle, target)`。上限は256操作。提出はトップレベルに `operations` 配列だけを持つ JSON とし、各操作に `gate`、`targets`、必要に応じて `controls` と `angle` を指定する。角度は `pi/4` のようなラジアンの固定実数式を文字列で指定する。
