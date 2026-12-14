---
id: harder-pilot/qft/branch-composition/06
title: 二つのパリティを使う入力位相
qubits: 5
available_gates:
  - H(target)
  - Phase(angle, target)
  - ControlledPhase(angle, control, target)
  - CNOT(control, target)
  - MCX(controls, target)
  - SWAP(target1, target2)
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
          - [1, 1, 1, "X", "•"]
          - [1, "•", "X", 1, 1]
          - [1, 1, 1, "P(-pi/4)", 1]
          - ["•", 1, 1, "P(pi/4)", 1]
          - ["•", 1, 1, "P(5*pi/16)", 1]
          - ["•", 1, "P(5*pi/16)", 1, 1]
          - [1, 1, "X", "•", 1]
          - ["•", 1, "P(-5*pi/16)", 1, 1]
          - [1, 1, "X", "•", 1]
          - [1, "•", "X", 1, 1]
          - [1, 1, 1, "X", "•"]
          - ["•", 1, 1, 1, "P(-3*pi/16)"]
          - ["•", 1, "P(-3*pi/16)", 1, 1]
          - [1, 1, "X", 1, "•"]
          - ["•", 1, "P(3*pi/16)", 1, 1]
          - [1, 1, "X", 1, "•"]
          - ["P(pi/4)", 1, 1, 1, 1]
          - [1, 1, "H", 1, 1]
          - [1, 1, "P(pi/2)", "•", 1]
          - [1, "•", "P(pi/4)", 1, 1]
          - [1, 1, "P(pi/8)", 1, "•"]
          - [1, 1, 1, "H", 1]
          - [1, "•", 1, "P(pi/2)", 1]
          - [1, 1, 1, "P(pi/4)", "•"]
          - [1, "H", 1, 1, 1]
          - [1, "P(pi/2)", 1, 1, "•"]
          - [1, 1, 1, 1, "H"]
          - [1, "Swap", "Swap", 1, 1]
          - ["•", "X", 1, 1, 1]
          - ["•", 1, 1, "X", 1]
          - ["•", 1, "X", 1, 1]
          - ["•", 1, 1, 1, "X"]
          - ["•", "•", "•", "•", "X"]
          - ["•", "•", "X", "•", 1]
          - ["•", "•", 1, "X", 1]
          - ["•", "X", 1, 1, 1]
---

# 二つのパリティを使う入力位相

5量子ビットを使う。番号は0始まりで、ket の左端が `q0`。制御ビットの値を `c` とし、`q0` に置く。残りの線は、入力では `q4` が 1、`q1` が 2、`q3` が 4、`q2` が 8 の重みで整数 `x` を、出力では `q1` が 1、`q3` が 2、`q2` が 4、`q4` が 8 の重みで整数 `y` を表す。以下ではこれらの重みに従って入力を $|c;x\rangle_{\mathrm{in}}$、出力を $|c;y\rangle_{\mathrm{out}}$ と書く。`x` と `y` は 0 から 15 まで。制御線の値は出力でも同じとし、補助ビットは使わない。

入力パターンで位相が変わる、枝別のフーリエ変換を実装せよ。入力を $x=x_0+2x_1+4x_2+8x_3$ と分け、二つのパリティ $A=x_0\oplus x_2$、$B=x_1\oplus x_3$ を使う。入力の位相指数を

$$
p_0(x)=-2A,\qquad p_1(x)=2+5AB-3x_0x_3
$$

とする。積と和は整数演算、$\oplus$ は排他的論理和である。

振幅は出力 $|c;y\rangle_{\mathrm{out}}$ に対して
$$
\frac14\exp\!\left(\frac{2\pi i}{16}\bigl((-1)^c xy+p_c(x)\bigr)\right)
$$

とする。枝 0 は順変換、枝 1 は逆変換を使う。この位相が入力ごとの重ね合わせにも反映されるようにせよ。

指定の作用を任意の入力に対して実現せよ。比較では全ユニタリ行列に共通する全体位相を一つだけ許す。制御枝ごと、入力ごと、出力ごとの位相差は保つこと。

使用できるゲートは `H(target)`、`Phase(angle, target)`、`ControlledPhase(angle, control, target)`、`CNOT(control, target)`、`MCX(controls, target)`、`SWAP(target1, target2)`。`Phase` は対象が $|1\rangle$ のとき係数 $e^{i\theta}$ を掛け、`ControlledPhase` は制御と対象がともに 1 のとき同じ係数を掛ける。その他の制御付きゲートも、指定された制御ビットがすべて 1 のときに作用する。

提出は中立回路 JSON とし、トップレベルの `operations` 配列に実行順で操作を並べる。各操作に `gate` と `targets` を指定し、制御付き操作には `controls`、角度付き操作には `angle` を加える。角度はラジアンの固定実数式を文字列で指定する。
