---
id: confirmatory-authored/qft/008
title: 連続する四つの周波数ビンを標識する
qubits: 4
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
      up_to_global_phase: false
      reference_circuit:
        qubits: 4
        cols:
          - ["H", 1, 1, 1]
          - ["P(pi/2)", "•", 1, 1]
          - ["P(pi/4)", 1, "•", 1]
          - [1, "H", 1, 1]
          - [1, "P(pi/2)", "•", 1]
          - [1, 1, "H", 1]
          - ["Swap", 1, "Swap", 1]
          - ["•", 1, 1, "X"]
          - [1, "•", 1, "X"]
          - ["Swap", 1, "Swap", 1]
          - [1, 1, "H", 1]
          - [1, "P(-pi/2)", "•", 1]
          - [1, "H", 1, 1]
          - ["P(-pi/4)", 1, "•", 1]
          - ["P(-pi/2)", "•", 1, 1]
          - ["H", 1, 1, 1]
---

3線の信号レジスタ `q0q1q2` と、右端の標識ビット `q3=f` を使う。信号の整数は `q0` を最上位として読む。入力は4線の任意の状態である。

周波数モード `|φ_y> = (1/√8) Σ_{x=0}^7 exp(−2πi x y/8)|x>` と標識ビットの積に対し、`|φ_y>|f> → |φ_y>|f XOR [2≤y≤5]>` と写す。角括弧内は条件が真のとき1、偽のとき0とする。任意の重ね合わせに線形に作用し、出力は元の信号の座標系で返す。補助ビットは使わず、全体位相も含めて指定通りにする。

使用できるゲートは `H(target)`、`ControlledPhase(angle, control, target)`、`SWAP(target1, target2)`、`CNOT(control, target)`。上限は256操作。提出はトップレベルに `operations` 配列だけを持つ JSON とし、各操作に `gate`、`targets`、必要に応じて `controls` と `angle` を指定する。角度は `pi/4` のようなラジアンの固定実数式を文字列で指定する。
