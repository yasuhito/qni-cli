---
id: harder-pilot6/mixed-state/interference/A04/01
title: 二組の対が定める複素振幅
qubits: 7
available_gates:
  - H(target)
  - X(target)
  - MCX(controls, target)
  - Phase(angle, target)
  - CNOT(control, target)
allowed_commands:
  - qni add
grading_cases:
  - id: fixed-input
    setup_commands:
      - 'qni state set "|0000000>"'
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000000>"
              amplitude: {real: 0.8666666666666667, imaginary: 0.0178511301977579}
            - basis: "|0001011>"
              amplitude: {real: -0.0500000000000000, imaginary: -0.1000000000000000}
            - basis: "|0010100>"
              amplitude: {real: -0.0833333333333333, imaginary: 0.1178511301977579}
            - basis: "|0100011>"
              amplitude: {real: -0.0333333333333333, imaginary: 0.2178511301977579}
            - basis: "|0101000>"
              amplitude: {real: 0.0500000000000000, imaginary: 0.1000000000000000}
            - basis: "|0110111>"
              amplitude: {real: -0.0833333333333333, imaginary: 0.1178511301977579}
            - basis: "|1000101>"
              amplitude: {real: -0.0333333333333333, imaginary: 0.2178511301977579}
            - basis: "|1001110>"
              amplitude: {real: 0.0500000000000000, imaginary: 0.1000000000000000}
            - basis: "|1010001>"
              amplitude: {real: -0.0833333333333333, imaginary: 0.1178511301977579}
            - basis: "|1100110>"
              amplitude: {real: -0.1333333333333334, imaginary: 0.0178511301977579}
            - basis: "|1101101>"
              amplitude: {real: -0.0500000000000000, imaginary: -0.1000000000000000}
            - basis: "|1110010>"
              amplitude: {real: -0.0833333333333333, imaginary: 0.1178511301977579}
---

# 二組の対が定める複素振幅

7 量子ビットの回路を合成せよ。入力は計算基底状態 $|0000000\rangle$ に固定する。ket のビット順は左から q0, …, q6 とする。この 7 本だけを使う。

$a,b,c,d$ をそれぞれ 0 または 1 とする。$\oplus$ は排他的論理和、$[P]$ は命題 $P$ が真なら 1、偽なら 0 とする。次の二つの複素数を用いる。

$$
z=\frac{1+2\sqrt 2\,i}{3},\qquad w=\frac{3-4i}{5}.
$$

目標状態では、先頭の 4 ビットが $abcd$、末尾の 3 ビットが順に $a\oplus c,\ b\oplus d,\ a\oplus b\oplus d$ である ket の振幅を
$$
[a=b=c=d=0]+\frac{[d=0](z-1)+(-1)^{a+b}[c=0](w-1)}{8}
$$
とする。それ以外の ket の振幅はゼロとする。

位相は式のとおりに固定する。すべての計算基底について、出力振幅の実部と虚部をそれぞれ目標値と比較し、両方の絶対誤差が `1e-8` 以下ならその成分は合格とする。全成分が合格すること。

使用できるゲートは `H(target)`、`X(target)`、`MCX(controls, target)`、`Phase(angle, target)`、`CNOT(control, target)`。制御はすべて正制御とし、各操作の対象と制御には互いに異なる線を指定する。測定は使用できない。Phase$(\theta)$ は $\operatorname{diag}(1,e^{i\theta})$ とする。MCX の制御線は 1 本以上とする。

中立回路 JSON の `operations` に操作を実行順に並べる。使用できるゲートは上で指定したものとし、採点器で同じゲートに正規化される別名も使える。空の JSON キー名は使用できない。

角度はラジアン単位の文字列で指定する。変数のない実数式に、指数表記を使わない整数・有限小数、`pi` または `π`、`sqrt`、`asin`、`acos`、`atan`、括弧、四則演算、単項符号を使える。`pi_4` のような分母付き表記は `pi/4` と同じ。式には円周率またはいずれかの逆三角関数を含める。十進小数で指定する場合は、例えば `0.375+0*pi` と書ける。角度式の上限は4,096文字、構文木の256節点、深さ64。括弧と単項符号の入れ子も深さに含める。提出した式と、採点器が分母付き円周率を除算に展開し、括弧を補った後の式の両方にこの構文上限が適用される。数値の読み取り、途中の演算、上下限の判定はいずれも倍精度の浮動小数点で行う。数値リテラルと各部分式の絶対値は100万以下とし、部分式の値が丸め後に非零なら絶対値が `1e-9` 以上、最終角度の絶対値は `32*pi` 以下とする。

v2 で検算する回路は256ステップ以内で、`qni check state` に渡す各 ket 表記は4,096バイト以内とする。
