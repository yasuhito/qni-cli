---
id: harder-pilot/qft/branch-composition/02
title: 基準点を持つ半刻みの位相勾配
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
          - [1, 1, 1, "H", 1]
          - [1, 1, "•", "P(pi/2)", 1]
          - [1, 1, 1, "P(pi/4)", "•"]
          - [1, "•", 1, "P(pi/8)", 1]
          - [1, 1, "H", 1, 1]
          - [1, 1, "P(pi/2)", 1, "•"]
          - [1, "•", "P(pi/4)", 1, 1]
          - [1, 1, 1, 1, "H"]
          - [1, "•", 1, 1, "P(pi/2)"]
          - [1, "H", 1, 1, 1]
          - [1, 1, "Swap", "Swap", 1]
          - [1, "Swap", 1, 1, "Swap"]
          - ["•", 1, "X", 1, 1]
          - ["•", 1, 1, "X", 1]
          - ["•", "X", 1, 1, 1]
          - ["•", 1, 1, 1, "X"]
          - ["•", "•", "•", "•", "X"]
          - ["•", "X", "•", "•", 1]
          - ["•", 1, "•", "X", 1]
          - ["•", 1, "X", 1, 1]
          - [1, 1, "P(3*pi/16)", 1, 1]
          - [1, 1, 1, "P(3*pi/8)", 1]
          - [1, "P(3*pi/4)", 1, 1, 1]
          - [1, 1, 1, 1, "P(-pi/2)"]
          - ["•", 1, "P(-pi/2)", 1, 1]
          - ["•", 1, 1, "P(pi)", 1]
          - ["P(-pi/16)", 1, 1, 1, 1]
---

# 基準点を持つ半刻みの位相勾配

5量子ビットを使う。番号は0始まりで、ket の左端が `q0`。制御ビットの値を `c` とし、`q0` に置く。残りの線は、入力では `q1` が 1、`q4` が 2、`q2` が 4、`q3` が 8 の重みで整数 `x` を、出力では `q2` が 1、`q3` が 2、`q1` が 4、`q4` が 8 の重みで整数 `y` を表す。以下ではこれらの重みに従って入力を $|c;x\rangle_{\mathrm{in}}$、出力を $|c;y\rangle_{\mathrm{out}}$ と書く。`x` と `y` は 0 から 15 まで。制御線の値は出力でも同じとし、補助ビットは使わない。

出力の基準点で位相係数が 1 になる、枝別の位相勾配つきフーリエ変換を実装せよ。$E(t)=e^{2\pi i t/16}$ とする。枝 0 のフーリエ核は $E(xy)$、枝 1 はその逆変換の核 $E(-xy)$ であり、どちらも正規化係数は $1/4$ である。

正規化したフーリエ核に、枝 0 では $E\bigl(\frac32(y-2)\bigr)$、枝 1 では $E\bigl(-\frac52(y-5)\bigr)$ を掛けたものを目標とする。勾配を測る $y$ は出力の重みで読んだ整数の代表元 $0,\ldots,15$ とし、$y-2$ や $y-5$ は整数として引き算する。

指定の作用を任意の入力に対して実現せよ。比較では全ユニタリ行列に共通する全体位相を一つだけ許す。制御枝ごと、入力ごと、出力ごとの位相差は保つこと。

使用できるゲートは `H(target)`、`Phase(angle, target)`、`ControlledPhase(angle, control, target)`、`CNOT(control, target)`、`MCX(controls, target)`、`SWAP(target1, target2)`。`Phase` は対象が $|1\rangle$ のとき係数 $e^{i\theta}$ を掛け、`ControlledPhase` は制御と対象がともに 1 のとき同じ係数を掛ける。その他の制御付きゲートも、指定された制御ビットがすべて 1 のときに作用する。

提出は中立回路 JSON とし、トップレベルの `operations` 配列に実行順で操作を並べる。各操作に `gate` と `targets` を指定し、制御付き操作には `controls`、角度付き操作には `angle` を加える。角度はラジアンの固定実数式を文字列で指定する。
