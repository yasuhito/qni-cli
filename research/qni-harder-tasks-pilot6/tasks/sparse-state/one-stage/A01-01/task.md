---
id: harder-pilot6/sparse-state/one-stage/A01-01
title: 連続する 1 の長さと三角数の位相
qubits: 6
available_gates:
  - S(target)
  - Z(target)
  - Ry(angle, target)
  - CRy(angle, control, target)
allowed_commands:
  - qni add
grading_cases:
  - id: zero-input
    setup_commands:
      - "qni state set 1.0000000000000000|000000>"
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|000000>"
              amplitude: {real: 0.1259881576697424, imaginary: 0}
            - basis: "|100000>"
              amplitude: {real: 0, imaginary: 0.1781741612749496}
            - basis: "|110000>"
              amplitude: {real: 0, imaginary: -0.2519763153394848}
            - basis: "|111000>"
              amplitude: {real: -0.3333333333333333, imaginary: 0}
            - basis: "|111100>"
              amplitude: {real: -0.4178554470186724, imaginary: 0}
            - basis: "|111110>"
              amplitude: {real: 0, imaginary: -0.5039526306789697}
            - basis: "|111111>"
              amplitude: {real: 0, imaginary: 0.5909368402852788}
---

# 連続する 1 の長さと三角数の位相

6 量子ビットの回路を合成せよ。ket のビット列は左端を q0、右端を q5 とし、添字の昇順に読む。指定する入力は係数が +1 の `|000000>` だけである。

$k=0,\ldots,6$ に対して、$d_k$ を左から 1 が $k$ 個、続いて 0 が $6-k$ 個並ぶビット列とする。$T_k=k(k+1)/2$、$i^2=-1$（$i$ は虚数単位）とする。次の状態を出力せよ。

$$
\sum_{k=0}^{6} i^{T_k}\sqrt{\frac{1+T_k}{63}}\,|d_k\rangle .
$$

これら 7 個以外の基底の振幅はゼロとする。

上式で指定した全体位相まで一致させること。全 64 個の計算基底について、実部の絶対誤差と虚部の絶対誤差がそれぞれ `1e-8` 以下なら合格とする。

使用できるゲートは `S(target)`、`Z(target)`、`Ry(angle, target)`、`CRy(angle, control, target)`。制御は 1 を条件とし、各操作内の線番号はすべて異なるものとする。回路は指定した 6 本の線だけを使い、測定は行わない。

中立回路 JSON の `operations` に操作を実行順に並べる。使用できるゲートは上で指定したものとし、採点器で同じゲートに正規化される別名も使える。空の JSON キー名は使用できない。

角度はラジアン単位の文字列で指定する。変数のない実数式に、指数表記を使わない整数・有限小数、`pi` または `π`、`sqrt`、`asin`、`acos`、`atan`、括弧、四則演算、単項符号を使える。`pi_4` のような分母付き表記は `pi/4` と同じ。式には円周率またはいずれかの逆三角関数を含める。十進小数で指定する場合は、例えば `0.375+0*pi` と書ける。角度式の上限は4,096文字、構文木の256節点、深さ64。括弧と単項符号の入れ子も深さに含める。提出した式と、採点器が分母付き円周率を除算に展開し、括弧を補った後の式の両方にこの構文上限が適用される。数値の読み取り、途中の演算、上下限の判定はいずれも倍精度の浮動小数点で行う。数値リテラルと各部分式の絶対値は100万以下とし、部分式の値が丸め後に非零なら絶対値が `1e-9` 以上、最終角度の絶対値は `32*pi` 以下とする。

v2 で検算する回路は256ステップ以内で、`qni check state` に渡す各 ket 表記は4,096バイト以内とする。
