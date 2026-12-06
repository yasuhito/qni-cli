---
id: confirmatory-authored/qft/014
title: 巡回四値のエンタングル基底を解読する
qubits: 4
available_gates:
  - H(target)
  - ControlledPhase(angle, control, target)
  - SWAP(target1, target2)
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
        qubits: 4
        cols:
          - ["•", 1, "X", 1]
          - [1, "•", 1, "X"]
          - [1, "•", "X", "•"]
          - ["Swap", "Swap", 1, 1]
          - [1, "H", 1, 1]
          - ["P(-pi/2)", "•", 1, 1]
          - ["H", 1, 1, 1]
---

2量子ビットずつの左レジスタ `q0q1` と右レジスタ `q2q3` を使い、それぞれ左端を最上位桁とする。任意の4線入力に作用する回路を作る。整数 `a,b=0,…,3` をラベルとする次の16状態を考える。

`|B_{a,b}> = (1/2) Σ_{x=0}^3 exp(2πi a x/4)|x>|(x+b) mod 4>`

すべてのラベルに対して `|B_{a,b}> → |a>|b>` と写す。同じ回路で重ね合わせを線形に変換し、測定なしでラベルを出力する。補助ビットは使わず、出力の全体位相もこの等式に合わせる。

使用できるゲートは `H(target)`、`ControlledPhase(angle, control, target)`、`SWAP(target1, target2)`、`CNOT(control, target)`、`Toffoli(control1, control2, target)`。上限は256操作。提出はトップレベルに `operations` 配列だけを持つ JSON とし、各操作に `gate`、`targets`、必要に応じて `controls` と `angle` を指定する。角度は `pi/4` のようなラジアンの固定実数式を文字列で指定する。
