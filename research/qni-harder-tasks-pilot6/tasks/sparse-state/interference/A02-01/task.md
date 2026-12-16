---
id: harder-pilot6/sparse-state/interference/A02-01
title: 七角形の辺と短い対角線
qubits: 7
available_gates:
  - X(target)
  - CNOT(control, target)
  - MCX(controls, target)
  - Ry(angle, target)
  - CRy(angle, control, target)
  - Phase(angle, target)
  - ControlledPhase(angle, control, target)
allowed_commands:
  - qni add
grading_cases:
  - id: zero-input
    setup_commands:
      - 'qni state set "1.0000000000000000|0000000>"'
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000011>"
              amplitude: {real: -0.0714285714285714, imaginary: -0.2857142857142857}
            - basis: "|0000101>"
              amplitude: {real: 0.2857142857142857, imaginary: 0.2857142857142857}
            - basis: "|0000110>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.1428571428571428}
            - basis: "|0001010>"
              amplitude: {real: 0.0714285714285714, imaginary: -0.2857142857142857}
            - basis: "|0001100>"
              amplitude: {real: 0.3571428571428572, imaginary: 0.1428571428571428}
            - basis: "|0010100>"
              amplitude: {real: -0.2857142857142857, imaginary: 0.2142857142857143}
            - basis: "|0011000>"
              amplitude: {real: 0.1428571428571428, imaginary: 0.0714285714285714}
            - basis: "|0100001>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.2142857142857143}
            - basis: "|0101000>"
              amplitude: {real: 0.2142857142857143, imaginary: -0.0714285714285714}
            - basis: "|0110000>"
              amplitude: {real: 0.0714285714285714, imaginary: 0.2142857142857143}
            - basis: "|1000001>"
              amplitude: {real: 0.1428571428571428, imaginary: -0.2142857142857143}
            - basis: "|1000010>"
              amplitude: {real: -0.2142857142857143, imaginary: 0.1428571428571428}
            - basis: "|1010000>"
              amplitude: {real: -0.0714285714285714, imaginary: -0.0714285714285714}
            - basis: "|1100000>"
              amplitude: {real: 0.2142857142857143, imaginary: 0.0714285714285714}
---

# 七角形の辺と短い対角線

幅は 7 量子ビットで、ket の桁は左端の q0 から右端の q6 まで番号順に並ぶ。指定入力は振幅 1 の `|0000000>` のみとする。

頂点に順に \(0,1,\ldots,6\) と番号を付けた七角形を考える。\(B(j,d)\) は、位置 \(j\) と \(j+d\) のビットだけが 1 の 7 ビット列とする。頂点番号と下付き添字はすべて 7 を法として読む。\(i\) は虚数単位とし、頂点の重みを次の順に定める。

\[
(a_0,a_1,a_2,a_3,a_4,a_5,a_6)
=(1,\ 2+i,\ -1+2i,\ 3-i,\ 2+3i,\ -2-i,\ 1-3i).
\]

辺と短い対角線に対応する次の状態を出力せよ。

\[
\frac{1}{14}\sum_{j=0}^{6}
\left[(a_j+a_{j+1})|B(j,1)\rangle
      +(a_j-a_{j+1})|B(j,2)\rangle\right].
\]

式に現れない基底の振幅は 0 とする。全体位相も式の通りに固定する。採点ではすべての計算基底について複素振幅の実部と虚部を個別に比較し、各々の絶対誤差が `1e-8` 以下であることを求める。

## 許可する操作

`X(target)`、`CNOT(control, target)`、`MCX(controls, target)`、`Ry(angle, target)`、`CRy(angle, control, target)`、`Phase(angle, target)`、`ControlledPhase(angle, control, target)` を使用できる。制御はすべて値 1 を条件とし、各操作の対象と制御には相異なるビットを指定する。MCX の制御は 1 個以上とする。追加の量子ビットや測定は使用できない。Ry は \(e^{-i\theta Y/2}\)、Phase は \(\operatorname{diag}(1,e^{i\theta})\) で、制御版も同じ位相規約に従う。

中立回路 JSON の `operations` に操作を実行順に並べる。使用できるゲートは上で指定したものとし、採点器で同じゲートに正規化される別名も使える。空の JSON キー名は使用できない。

角度はラジアン単位の文字列で指定する。変数のない実数式に、指数表記を使わない整数・有限小数、`pi` または `π`、`sqrt`、`asin`、`acos`、`atan`、括弧、四則演算、単項符号を使える。`pi_4` のような分母付き表記は `pi/4` と同じ。式には円周率またはいずれかの逆三角関数を含める。十進小数で指定する場合は、例えば `0.375+0*pi` と書ける。角度式の上限は4,096文字、構文木の256節点、深さ64。括弧と単項符号の入れ子も深さに含める。提出した式と、採点器が分母付き円周率を除算に展開し、括弧を補った後の式の両方にこの構文上限が適用される。数値の読み取り、途中の演算、上下限の判定はいずれも倍精度の浮動小数点で行う。数値リテラルと各部分式の絶対値は100万以下とし、部分式の値が丸め後に非零なら絶対値が `1e-9` 以上、最終角度の絶対値は `32*pi` 以下とする。

v2 で検算する回路は256ステップ以内で、`qni check state` に渡す各 ket 表記は4,096バイト以内とする。
