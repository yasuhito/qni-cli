---
id: harder-pilot/qft/branch-composition/04
title: 負周波数の符号付き読み出し
qubits: 5
available_gates:
  - H(target)
  - Phase(angle, target)
  - ControlledPhase(angle, control, target)
  - CNOT(control, target)
  - MCX(controls, target)
  - SWAP(target1, target2)
  - Toffoli(control1, control2, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: unitary
      up_to_global_phase: true
      reference_circuit:
        qubits: 5
        cols:
          - [1, 1, 1, "H", 1]
          - ["•", 1, 1, "P(pi/2)", 1]
          - [1, 1, 1, "P(pi/4)", "•"]
          - [1, 1, "•", "P(pi/8)", 1]
          - ["H", 1, 1, 1, 1]
          - ["P(pi/2)", 1, 1, 1, "•"]
          - ["P(pi/4)", 1, "•", 1, 1]
          - [1, 1, 1, 1, "H"]
          - [1, 1, "•", 1, "P(pi/2)"]
          - [1, 1, "H", 1, 1]
          - [1, 1, 1, "Swap", "Swap"]
          - [1, "•", 1, 1, "X"]
          - ["X", "•", 1, 1, 1]
          - [1, "•", 1, "X", 1]
          - [1, "•", "X", 1, 1]
          - ["•", "•", "X", "•", "•"]
          - ["•", "•", 1, "X", "•"]
          - ["X", "•", 1, 1, "•"]
          - [1, "•", 1, 1, "X"]
          - [1, 1, "•", "X", "•"]
          - ["•", 1, "•", "X", 1]
          - ["•", 1, "•", "X", "•"]
          - ["X", 1, "•", 1, "•"]
          - [1, "P(3*pi/8)", 1, 1, 1]
---

# 負周波数の符号付き読み出し

5量子ビットを使う。番号は0始まりで、ket の左端が `q0`。制御ビットの値を `c` とし、`q1` に置く。残りの線は、入力では `q2` が 1、`q4` が 2、`q0` が 4、`q3` が 8 の重みで整数 `x` を、出力では `q4` が 1、`q0` が 2、`q3` が 4、`q2` が 8 の重みで整数 `y` を表す。以下ではこれらの重みに従って入力を $|c;x\rangle_{\mathrm{in}}$、出力を $|c;y\rangle_{\mathrm{out}}$ と書く。`x` と `y` は 0 から 15 まで。制御線の値は出力でも同じとし、補助ビットは使わない。

出力ラベルの上位ビットを、周波数の符号の指示に使う。$y=8h+m$ と分け、$h\in\{0,1\}$、$0\le m<8$ とする。出力ラベルが表す周波数 $k(y)$ を次で定める。

- $h=0$ なら $k(y)=m$。
- $h=1$ かつ $m>0$ なら $k(y)=-m$。
- $h=1$ かつ $m=0$ なら $k(y)=-8$。

この周波数の並びで、枝 0 では順変換、枝 1 では逆変換を実装せよ。振幅は $|c;y\rangle_{\mathrm{out}}$ に対して

$$
\frac14\exp\!\left(\frac{2\pi i}{16}\bigl((-1)^c x k(y)+3c\bigr)\right)
$$

とする。周波数は指数の中で 16 を法として扱う。

指定の作用を任意の入力に対して実現せよ。比較では全ユニタリ行列に共通する全体位相を一つだけ許す。制御枝ごと、入力ごと、出力ごとの位相差は保つこと。

使用できるゲートは `H(target)`、`Phase(angle, target)`、`ControlledPhase(angle, control, target)`、`CNOT(control, target)`、`MCX(controls, target)`、`SWAP(target1, target2)`、`Toffoli(control1, control2, target)`。`Phase` は対象が $|1\rangle$ のとき係数 $e^{i\theta}$ を掛け、`ControlledPhase` は制御と対象がともに 1 のとき同じ係数を掛ける。その他の制御付きゲートも、指定された制御ビットがすべて 1 のときに作用する。

提出は中立回路 JSON とし、トップレベルの `operations` 配列に実行順で操作を並べる。各操作に `gate` と `targets` を指定し、制御付き操作には `controls`、角度付き操作には `angle` を加える。角度はラジアンの固定実数式を文字列で指定する。
