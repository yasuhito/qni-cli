---
id: confirmatory-authored/qft/004
title: 偶数列と奇数列を保持するフーリエ段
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
          - ["Swap", "Swap", 1]
          - ["P(pi/2)", 1, "•"]
          - [1, "P(pi/4)", "•"]
---

8点の振幅列を偶数番と奇数番に分けるフーリエ回路の中間段を作る。3線の ket は左から `q0,q1,q2` の順で、入力位置を `2x+r` と書く。`x` は左の2桁を二進整数として読んだ値、`r` は右端の桁である。

各基底 `|x>|r>` の出力を `(1/2) Σ_{k=0}^3 exp(2πi (2x+r) k/8)|k>|r>` とする。偶奇のラベルは右端に残す。任意の重ね合わせに同じ写像を線形に適用し、ラベル間の位相も指定通りに保つ。補助ビットは使わず、全体位相も式に合わせる。

使用できるゲートは `H(target)`、`ControlledPhase(angle, control, target)`、`SWAP(target1, target2)`。上限は256操作。提出はトップレベルに `operations` 配列だけを持つ JSON とし、各操作に `gate`、`targets`、必要に応じて `controls` と `angle` を指定する。角度は `pi/4` のようなラジアンの固定実数式を文字列で指定する。
