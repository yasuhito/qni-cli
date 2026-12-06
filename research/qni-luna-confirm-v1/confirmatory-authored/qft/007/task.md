---
id: confirmatory-authored/qft/007
title: 周波数の二次位相にモード依存の傾きを足す
qubits: 5
available_gates:
  - H(target)
  - Phase(angle, target)
  - ControlledPhase(angle, control, target)
  - SWAP(target1, target2)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: unitary
      up_to_global_phase: false
      reference_circuit:
        qubits: 5
        cols:
          - [1, "H", 1, 1, 1]
          - [1, "P(pi/2)", "•", 1, 1]
          - [1, "P(pi/4)", 1, "•", 1]
          - [1, "P(pi/8)", 1, 1, "•"]
          - [1, 1, "H", 1, 1]
          - [1, 1, "P(pi/2)", "•", 1]
          - [1, 1, "P(pi/4)", 1, "•"]
          - [1, 1, 1, "H", 1]
          - [1, 1, 1, "P(pi/2)", "•"]
          - [1, 1, 1, 1, "H"]
          - [1, "Swap", 1, 1, "Swap"]
          - [1, 1, "Swap", "Swap", 1]
          - ["•", "P(8*pi/8)", 1, 1, 1]
          - [1, 1, "•", 1, "P(8*pi/8)"]
          - ["•", 1, "P(12*pi/8)", 1, 1]
          - [1, 1, 1, "P(4*pi/8)", 1]
          - [1, 1, 1, "•", "P(4*pi/8)"]
          - ["•", 1, 1, "P(6*pi/8)", 1]
          - [1, 1, 1, 1, "P(1*pi/8)"]
          - ["•", 1, 1, 1, "P(3*pi/8)"]
          - [1, 1, "Swap", "Swap", 1]
          - [1, "Swap", 1, 1, "Swap"]
          - [1, 1, 1, 1, "H"]
          - [1, 1, 1, "P(-pi/2)", "•"]
          - [1, 1, 1, "H", 1]
          - [1, 1, "P(-pi/4)", 1, "•"]
          - [1, 1, "P(-pi/2)", "•", 1]
          - [1, 1, "H", 1, 1]
          - [1, "P(-pi/8)", 1, 1, "•"]
          - [1, "P(-pi/4)", 1, "•", 1]
          - [1, "P(-pi/2)", "•", 1, 1]
          - [1, "H", 1, 1, 1]
---

5線は左から `q0,…,q4` とする。先頭の `q0=b` はモード、残り4線は `q1` を最上位とする16点の信号レジスタである。任意の入力に次の作用を実装する。

1. 信号に正符号の16点 QFT（`|x> → (1/4) Σ_y exp(2πi x y/16)|y>`）を作用させる。
2. 周波数基底 `|b>|y>` の振幅を `exp(2πi(y²+3by)/16)` 倍する。
3. 信号を逆 QFT で戻す。

モードは重ね合わせでもよく、2つのモードの相対位相を保つ。補助ビットは使わない。全体位相も上の定義に合わせる。

使用できるゲートは `H(target)`、`Phase(angle, target)`、`ControlledPhase(angle, control, target)`、`SWAP(target1, target2)`。上限は256操作。提出はトップレベルに `operations` 配列だけを持つ JSON とし、各操作に `gate`、`targets`、必要に応じて `controls` と `angle` を指定する。角度は `pi/4` のようなラジアンの固定実数式を文字列で指定する。
