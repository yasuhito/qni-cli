---
id: harder-pilot/qft/branch-composition/01
title: 順・逆フーリエ枝の巡回平行移動
qubits: 4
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
        qubits: 4
        cols:
          - [1, 1, 1, "P(-3*pi/4)"]
          - ["P(pi/2)", 1, 1, 1]
          - [1, "P(pi)", 1, 1]
          - [1, 1, "•", "P(pi/2)"]
          - ["P(pi)", 1, "•", 1]
          - [1, "H", 1, 1]
          - ["•", "P(pi/2)", 1, 1]
          - [1, "P(pi/4)", 1, "•"]
          - ["H", 1, 1, 1]
          - ["P(pi/2)", 1, 1, "•"]
          - [1, 1, 1, "H"]
          - ["Swap", "Swap", 1, 1]
          - ["X", 1, "•", 1]
          - [1, "X", "•", 1]
          - [1, 1, "•", "X"]
          - ["•", "•", "•", "X"]
          - ["•", "X", "•", 1]
          - ["X", 1, "•", 1]
          - [1, 1, "P(pi/4)", 1]
---

# 順・逆フーリエ枝の巡回平行移動

4量子ビットを使う。番号は0始まりで、ket の左端が `q0`。制御ビットの値を `c` とし、`q2` に置く。残りの線は、入力では `q3` が 1、`q0` が 2、`q1` が 4 の重みで整数 `x` を、出力では `q0` が 1、`q1` が 2、`q3` が 4 の重みで整数 `y` を表す。以下ではこれらの重みに従って入力を $|c;x\rangle_{\mathrm{in}}$、出力を $|c;y\rangle_{\mathrm{out}}$ と書く。`x` と `y` は 0 から 7 まで。制御線の値は出力でも同じとし、補助ビットは使わない。

周波数ラベルを枝ごとに巡回移動させるフーリエ変換を実装せよ。$s_0=1,\ s_1=-1$ とし、枝 $c$ の未移動スペクトルにおけるラベル $k$ の振幅は $8^{-1/2}\exp(2\pi i s_c xk/8)$ とする。指数の正符号が順変換、負符号が逆変換である。

そのラベル $k$ を枝 0 では $y=(k+3)\bmod 8$、枝 1 では $y=(k-1)\bmod 8$ に移す。枝 1 の振幅にはさらに $e^{i\pi/4}$ を掛ける。枝 0 の追加の位相係数は 1 とする。ラベルの移動では振幅をそのまま運ぶ。

指定の作用を任意の入力に対して実現せよ。比較では全ユニタリ行列に共通する全体位相を一つだけ許す。制御枝ごと、入力ごと、出力ごとの位相差は保つこと。

使用できるゲートは `H(target)`、`Phase(angle, target)`、`ControlledPhase(angle, control, target)`、`CNOT(control, target)`、`MCX(controls, target)`、`SWAP(target1, target2)`。`Phase` は対象が $|1\rangle$ のとき係数 $e^{i\theta}$ を掛け、`ControlledPhase` は制御と対象がともに 1 のとき同じ係数を掛ける。その他の制御付きゲートも、指定された制御ビットがすべて 1 のときに作用する。

提出は中立回路 JSON とし、トップレベルの `operations` 配列に実行順で操作を並べる。各操作に `gate` と `targets` を指定し、制御付き操作には `controls`、角度付き操作には `angle` を加える。角度はラジアンの固定実数式を文字列で指定する。
