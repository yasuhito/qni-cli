---
id: harder-pilot6/mixed-state/interference/A04/02
title: 二つの軌道が定める占有対
qubits: 7
available_gates:
  - X(target)
  - S(target)
  - CNOT(control, target)
  - CRy(angle, control, target)
  - CZ(control, target)
  - SWAP(target1, target2)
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
            - basis: "|0000011>"
              amplitude: {real: 0.2614881801842454, imaginary: 0.0000000000000000}
            - basis: "|0000101>"
              amplitude: {real: 0.2614881801842454, imaginary: 0.0000000000000000}
            - basis: "|0000110>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.3698001308168194}
            - basis: "|0001001>"
              amplitude: {real: 0.2614881801842454, imaginary: 0.0000000000000000}
            - basis: "|0001010>"
              amplitude: {real: -0.1849000654084097, imaginary: 0.1849000654084097}
            - basis: "|0001100>"
              amplitude: {real: -0.1849000654084097, imaginary: -0.1849000654084097}
            - basis: "|0010001>"
              amplitude: {real: 0.2614881801842454, imaginary: 0.0000000000000000}
            - basis: "|0010010>"
              amplitude: {real: 0.1849000654084097, imaginary: 0.1849000654084097}
            - basis: "|0010100>"
              amplitude: {real: 0.1849000654084097, imaginary: -0.1849000654084097}
            - basis: "|0011000>"
              amplitude: {real: 0.3698001308168194, imaginary: 0.0000000000000000}
            - basis: "|0100001>"
              amplitude: {real: 0.1307440900921227, imaginary: 0.0000000000000000}
            - basis: "|0100010>"
              amplitude: {real: -0.0924500327042048, imaginary: 0.0924500327042048}
            - basis: "|0100100>"
              amplitude: {real: -0.0924500327042048, imaginary: -0.0924500327042048}
            - basis: "|0110000>"
              amplitude: {real: -0.1849000654084097, imaginary: 0.0000000000000000}
            - basis: "|1000001>"
              amplitude: {real: 0.1307440900921227, imaginary: 0.0000000000000000}
            - basis: "|1000010>"
              amplitude: {real: 0.0924500327042048, imaginary: 0.0924500327042048}
            - basis: "|1000100>"
              amplitude: {real: 0.0924500327042048, imaginary: -0.0924500327042048}
            - basis: "|1001000>"
              amplitude: {real: 0.1849000654084097, imaginary: 0.0000000000000000}
            - basis: "|1100000>"
              amplitude: {real: 0.0924500327042048, imaginary: 0.0000000000000000}
---

# 二つの軌道が定める占有対

7 量子ビットの回路を合成せよ。入力は計算基底状態 $|0000000\rangle$ に固定する。ket のビット順は左から q0, …, q6 とする。この 7 本だけを使う。

次のベクトルの成分番号を左から $0,1,\ldots,6$ とする。

$$
u=\frac{(1,1,2,2,2,2,0)}{3\sqrt2},\qquad
v=\frac{(-1,1,-2,2,-2i,2i,2\sqrt2)}{\sqrt{26}}.
$$

$0\le p<q\le6$ に対し、番号 $p,q$ の量子ビットだけが 1 である計算基底 ket に振幅 $u_p v_q-u_q v_p$ を与えよ。1 の個数が 2 以外の ket はすべて振幅ゼロとする。

位相は式のとおりに固定する。すべての計算基底について、出力振幅の実部と虚部をそれぞれ目標値と比較し、両方の絶対誤差が `1e-8` 以下ならその成分は合格とする。全成分が合格すること。

使用できるゲートは `X(target)`、`S(target)`、`CNOT(control, target)`、`CRy(angle, control, target)`、`CZ(control, target)`、`SWAP(target1, target2)`。制御はすべて正制御とし、各操作の対象と制御には互いに異なる線を指定する。測定は使用できない。CRy$(\theta)$ は制御線が 1 のとき対象に $e^{-i\theta Y/2}$ を作用させる。S は $\operatorname{diag}(1,i)$ とする。

中立回路 JSON の `operations` に操作を実行順に並べる。使用できるゲートは上で指定したものとし、採点器で同じゲートに正規化される別名も使える。空の JSON キー名は使用できない。

角度はラジアン単位の文字列で指定する。変数のない実数式に、指数表記を使わない整数・有限小数、`pi` または `π`、`sqrt`、`asin`、`acos`、`atan`、括弧、四則演算、単項符号を使える。`pi_4` のような分母付き表記は `pi/4` と同じ。式には円周率またはいずれかの逆三角関数を含める。十進小数で指定する場合は、例えば `0.375+0*pi` と書ける。角度式の上限は4,096文字、構文木の256節点、深さ64。括弧と単項符号の入れ子も深さに含める。提出した式と、採点器が分母付き円周率を除算に展開し、括弧を補った後の式の両方にこの構文上限が適用される。数値の読み取り、途中の演算、上下限の判定はいずれも倍精度の浮動小数点で行う。数値リテラルと各部分式の絶対値は100万以下とし、部分式の値が丸め後に非零なら絶対値が `1e-9` 以上、最終角度の絶対値は `32*pi` 以下とする。

v2 で検算する回路は256ステップ以内で、`qni check state` に渡す各 ket 表記は4,096バイト以内とする。
