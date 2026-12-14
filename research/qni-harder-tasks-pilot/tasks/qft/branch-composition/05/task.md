---
id: harder-pilot/qft/branch-composition/05
title: 枝ごとに異なる出力ラベルの置換
qubits: 4
available_gates:
  - H(target)
  - Phase(angle, target)
  - ControlledPhase(angle, control, target)
  - CNOT(control, target)
  - MCX(controls, target)
  - SWAP(target1, target2)
  - X(target)
  - CSWAP(control, target1, target2)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: unitary
      up_to_global_phase: true
      reference_circuit:
        qubits: 4
        cols:
          - [1, 1, "H", 1]
          - ["•", 1, "P(pi/2)", 1]
          - [1, "•", "P(pi/4)", 1]
          - ["H", 1, 1, 1]
          - ["P(pi/2)", "•", 1, 1]
          - [1, "H", 1, 1]
          - ["Swap", "Swap", 1, 1]
          - [1, 1, "X", "•"]
          - [1, "X", 1, "•"]
          - ["X", 1, 1, "•"]
          - ["X", "•", "•", "•"]
          - [1, "X", "•", "•"]
          - [1, 1, "X", "•"]
          - [1, 1, 1, "X"]
          - [1, "Swap", "Swap", "•"]
          - ["Swap", "Swap", 1, "•"]
          - [1, 1, 1, "X"]
          - ["•", "X", "•", "•"]
          - ["Swap", 1, "Swap", "•"]
          - [1, 1, 1, "P(3*pi/4)"]
---

# 枝ごとに異なる出力ラベルの置換

4量子ビットを使う。番号は0始まりで、ket の左端が `q0`。制御ビットの値を `c` とし、`q3` に置く。残りの線は、入力では `q1` が 1、`q0` が 2、`q2` が 4 の重みで整数 `x` を、出力では `q2` が 1、`q1` が 2、`q0` が 4 の重みで整数 `y` を表す。以下ではこれらの重みに従って入力を $|c;x\rangle_{\mathrm{in}}$、出力を $|c;y\rangle_{\mathrm{out}}$ と書く。`x` と `y` は 0 から 7 まで。制御線の値は出力でも同じとし、補助ビットは使わない。

枝 0 で順フーリエ変換、枝 1 で逆フーリエ変換を行い、得られる周波数 $k$ に枝別のラベルを与える回路を実装せよ。周波数の振幅は $8^{-1/2}\exp\bigl(2\pi i((-1)^c xk+3c)/8\bigr)$ とする。

$k=u+2v+4w$ に対し、最下位から重み $1,2,4$ の順に並べた出力ラベル $y$ のビットを次で定める。

| 枝 | $y$ のビット |
| --- | --- |
| $c=0$ | $(v,w,u)$ |
| $c=1$ | $(w,v\oplus(uw),u)$ |

$uw$ はビットの積、$\oplus$ は排他的論理和とする。右辺はすべて同じ元の $k$ のビットから評価し、そのラベル $y$ に周波数 $k$ の振幅を割り当てる。

指定の作用を任意の入力に対して実現せよ。比較では全ユニタリ行列に共通する全体位相を一つだけ許す。制御枝ごと、入力ごと、出力ごとの位相差は保つこと。

使用できるゲートは `H(target)`、`Phase(angle, target)`、`ControlledPhase(angle, control, target)`、`CNOT(control, target)`、`MCX(controls, target)`、`SWAP(target1, target2)`、`X(target)`、`CSWAP(control, target1, target2)`。`Phase` は対象が $|1\rangle$ のとき係数 $e^{i\theta}$ を掛け、`ControlledPhase` は制御と対象がともに 1 のとき同じ係数を掛ける。その他の制御付きゲートも、指定された制御ビットがすべて 1 のときに作用する。

提出は中立回路 JSON とし、トップレベルの `operations` 配列に実行順で操作を並べる。各操作に `gate` と `targets` を指定し、制御付き操作には `controls`、角度付き操作には `angle` を加える。角度はラジアンの固定実数式を文字列で指定する。
