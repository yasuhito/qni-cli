---
id: confirmatory-authored/qft/002
title: 最小角の回転を省いた八点変換
qubits: 3
available_gates:
  - H(target)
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
        qubits: 3
        cols:
          - ["H", 1, 1]
          - ["P(pi/2)", "•", 1]
          - [1, "H", 1]
          - [1, "P(pi/2)", "•"]
          - [1, 1, "H"]
          - ["Swap", 1, "Swap"]
---

任意の3量子ビット入力に、次の近似量子フーリエ変換を実装する。ket は `q0,q1,q2` の順に読み、左端を最上位桁とする。入力基底 `|x>` から出力基底 `|y>` への行列要素を

`exp(2πi x y/8 − i(π/4)(x mod 2)(y mod 2))/√8`

とする。右端同士の積に由来する位相項を取り除いた変換で、出力整数は通常の二進順で読む。基底状態の重ね合わせには線形に作用させる。補助ビットは使わず、全体位相も指定の行列に合わせる。

使用できるゲートは `H(target)`、`ControlledPhase(angle, control, target)`、`SWAP(target1, target2)`。上限は256操作。提出はトップレベルに `operations` 配列だけを持つ JSON とし、各操作に `gate`、`targets`、必要に応じて `controls` と `angle` を指定する。角度は `pi/4` のようなラジアンの固定実数式を文字列で指定する。
