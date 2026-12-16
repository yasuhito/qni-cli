---
id: harder-pilot6/mixed-state/one-stage/A03-04
title: 六つの位置を覆う隣接対
qubits: 6
available_gates:
  - X(target)
  - Ry(angle, target)
  - CRy(angle, control, target)
  - Phase(angle, target)
  - CNOT(control, target)
allowed_commands:
  - qni add
grading_cases:
  - id: preparation
    setup_commands:
      - 'qni state set "1.0000000000000000|000000>"'
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|000000>"
              amplitude: {real: 0.2266348343246455, imaginary: 0.0000000000000000}
            - basis: "|000011>"
              amplitude: {real: 0.3777247238744093, imaginary: -0.1510898895497637}
            - basis: "|000110>"
              amplitude: {real: -0.3021797790995274, imaginary: -0.0755449447748818}
            - basis: "|001100>"
              amplitude: {real: 0.2266348343246455, imaginary: 0.0000000000000000}
            - basis: "|001111>"
              amplitude: {real: 0.3777247238744093, imaginary: -0.1510898895497637}
            - basis: "|011000>"
              amplitude: {real: -0.1510898895497637, imaginary: 0.0755449447748818}
            - basis: "|011011>"
              amplitude: {real: -0.2014531860663516, imaginary: 0.2266348343246455}
            - basis: "|011110>"
              amplitude: {real: 0.2266348343246455, imaginary: -0.0503632965165879}
            - basis: "|110000>"
              amplitude: {real: 0.0755449447748818, imaginary: 0.1510898895497637}
            - basis: "|110011>"
              amplitude: {real: 0.2266348343246455, imaginary: 0.2014531860663516}
            - basis: "|110110>"
              amplitude: {real: -0.0503632965165879, imaginary: -0.2266348343246455}
            - basis: "|111100>"
              amplitude: {real: 0.0755449447748818, imaginary: 0.1510898895497637}
            - basis: "|111111>"
              amplitude: {real: 0.2266348343246455, imaginary: 0.2014531860663516}
---

# 六つの位置を覆う隣接対

幅は 6 量子ビットで、ケットのビット順は左から q0、q1、q2、q3、q4、q5 である。入力は計算基底状態 `|000000>` に固定する。この入力が張る一次元部分空間について、次の純粋状態を準備する回路を提出せよ。追加の補助ビットは使わない。

左から順に番号 $0,1,\ldots,5$ を付けた六つの位置を考える。隣接対 $(j,j+1)$ をいくつか選び、どの二対も位置を共有しないようにする。選んだ対の開始位置の集合を $D$ とし、被覆された位置だけが 1 になる六ビット列を $b(D)$ と書く。空集合も含める。

開始位置 $j$ の重みを、虚数単位 $i$ を用いて

$$
d_j=\frac{(-1)^j(j+1)+i(2-j)}{3}\qquad (0\le j\le 4)
$$

と定める。目標状態は

$$
\frac{9}{\sqrt{1577}}\sum_D\left(\prod_{j\in D}d_j\right)|b(D)\rangle
$$

である。和は上の条件を満たす集合すべてにわたり、空積は 1 とする。

全体位相は式のとおりに固定する。式に現れない基底の振幅は 0 とする。すべての計算基底で、振幅の実部と虚部を別々に比較し、それぞれの絶対誤差が `1e-8` 以下なら合格とする。

使用できるゲートは `X(target)`、`Ry(angle, target)`、`CRy(angle, control, target)`、`Phase(angle, target)`、`CNOT(control, target)` である。制御はすべて正制御で、各ゲートの制御線と対象線はすべて異なるものとする。回路中の測定は認めない。

中立回路 JSON の `operations` に操作を実行順に並べる。使用できるゲートは上で指定したものとし、採点器で同じゲートに正規化される別名も使える。空の JSON キー名は使用できない。

角度はラジアン単位の文字列で指定する。変数のない実数式に、指数表記を使わない整数・有限小数、`pi` または `π`、`sqrt`、`asin`、`acos`、`atan`、括弧、四則演算、単項符号を使える。`pi_4` のような分母付き表記は `pi/4` と同じ。式には円周率またはいずれかの逆三角関数を含める。十進小数で指定する場合は、例えば `0.375+0*pi` と書ける。角度式の上限は4,096文字、構文木の256節点、深さ64。括弧と単項符号の入れ子も深さに含める。提出した式と、採点器が分母付き円周率を除算に展開し、括弧を補った後の式の両方にこの構文上限が適用される。数値の読み取り、途中の演算、上下限の判定はいずれも倍精度の浮動小数点で行う。数値リテラルと各部分式の絶対値は100万以下とし、部分式の値が丸め後に非零なら絶対値が `1e-9` 以上、最終角度の絶対値は `32*pi` 以下とする。

v2 で検算する回路は256ステップ以内で、`qni check state` に渡す各 ket 表記は4,096バイト以内とする。
