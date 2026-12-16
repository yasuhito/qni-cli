---
id: harder-pilot6/sparse-state/one-stage/A01-02
title: 二つの添字の交換と反対称振幅
qubits: 7
available_gates:
  - X(target)
  - H(target)
  - S(target)
  - Z(target)
  - Ry(angle, target)
  - CRy(angle, control, target)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
allowed_commands:
  - qni add
grading_cases:
  - id: zero-input
    setup_commands:
      - "qni state set 1.0000000000000000|0000000>"
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0001010>"
              amplitude: {real: 0, imaginary: 0.1042572070285374}
            - basis: "|0010100>"
              amplitude: {real: -0.2606430175713434, imaginary: 0}
            - basis: "|0011110>"
              amplitude: {real: 0, imaginary: -0.4691574316284183}
            - basis: "|0100011>"
              amplitude: {real: 0, imaginary: -0.1042572070285374}
            - basis: "|0110110>"
              amplitude: {real: 0, imaginary: -0.1563858105428061}
            - basis: "|0111100>"
              amplitude: {real: 0.3649002245998809, imaginary: 0}
            - basis: "|1000101>"
              amplitude: {real: 0.2606430175713434, imaginary: 0}
            - basis: "|1001111>"
              amplitude: {real: 0, imaginary: 0.1563858105428061}
            - basis: "|1011010>"
              amplitude: {real: 0, imaginary: 0.2085144140570748}
            - basis: "|1100111>"
              amplitude: {real: 0, imaginary: 0.4691574316284183}
            - basis: "|1101101>"
              amplitude: {real: -0.3649002245998809, imaginary: 0}
            - basis: "|1110011>"
              amplitude: {real: 0, imaginary: -0.2085144140570748}
---

# 二つの添字の交換と反対称振幅

7 量子ビットの回路を合成せよ。ket のビット列は左端を q0、右端を q6 とし、添字の昇順に読む。指定する入力は係数が +1 の `|0000000>` だけである。

$a,b\in\{0,1,2,3\}$ とし、$[a]_2$ は上位ビットを左に置いた 2 ビット表記とする。出力 ket の最初の 2 ビットは $[a]_2$、次の 2 ビットは $[b]_2$、続く 2 ビットは両者のビットごとの排他的論理和 $[a\mathbin{\oplus} b]_2$ とする。最後のビット $s(a,b)$ は $a>b$ のとき 1、それ以外では 0 である。

$(v_0,v_1,v_2,v_3)=(0,2,5,9)$、$i$ を虚数単位とする。異なる添字のすべての順序対について、次式の状態を出力せよ。ket 内は左からの連結を表す。

$$
\frac{1}{\sqrt{368}}
\sum_{a\ne b}(v_b-v_a)i^{a+b}\,
\big|[a]_2\,[b]_2\,[a\mathbin{\oplus}b]_2\,s(a,b)\big\rangle .
$$

この和に現れない基底の振幅はゼロとする。

上式で指定した全体位相まで一致させること。全 128 個の計算基底について、実部の絶対誤差と虚部の絶対誤差がそれぞれ `1e-8` 以下なら合格とする。

使用できるゲートは `X(target)`、`H(target)`、`S(target)`、`Z(target)`、`Ry(angle, target)`、`CRy(angle, control, target)`、`CNOT(control, target)`、`Toffoli(control1, control2, target)`。制御は 1 を条件とし、各操作内の線番号はすべて異なるものとする。回路は指定した 7 本の線だけを使い、測定は行わない。

中立回路 JSON の `operations` に操作を実行順に並べる。使用できるゲートは上で指定したものとし、採点器で同じゲートに正規化される別名も使える。空の JSON キー名は使用できない。

角度はラジアン単位の文字列で指定する。変数のない実数式に、指数表記を使わない整数・有限小数、`pi` または `π`、`sqrt`、`asin`、`acos`、`atan`、括弧、四則演算、単項符号を使える。`pi_4` のような分母付き表記は `pi/4` と同じ。式には円周率またはいずれかの逆三角関数を含める。十進小数で指定する場合は、例えば `0.375+0*pi` と書ける。角度式の上限は4,096文字、構文木の256節点、深さ64。括弧と単項符号の入れ子も深さに含める。提出した式と、採点器が分母付き円周率を除算に展開し、括弧を補った後の式の両方にこの構文上限が適用される。数値の読み取り、途中の演算、上下限の判定はいずれも倍精度の浮動小数点で行う。数値リテラルと各部分式の絶対値は100万以下とし、部分式の値が丸め後に非零なら絶対値が `1e-9` 以上、最終角度の絶対値は `32*pi` 以下とする。

v2 で検算する回路は256ステップ以内で、`qni check state` に渡す各 ket 表記は4,096バイト以内とする。
