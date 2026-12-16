---
id: harder-pilot6/mixed-state/interference/A04/04
title: 連続区間で重み付けした部分集合
qubits: 7
available_gates:
  - Ry(angle, target)
  - Phase(angle, target)
  - MCX(controls, target)
  - Toffoli(control1, control2, target)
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
              amplitude: {real: 0.0213833433033195, imaginary: 0.0000000000000000}
            - basis: "|0010011>"
              amplitude: {real: -0.2280889952354078, imaginary: -0.0403208188112457}
            - basis: "|0011110>"
              amplitude: {real: 0.0302406141084343, imaginary: 0.0000000000000000}
            - basis: "|0100001>"
              amplitude: {real: 0.5274558014818805, imaginary: 0.1612832752449830}
            - basis: "|0101100>"
              amplitude: {real: -0.2318447081646631, imaginary: -0.0570222488088519}
            - basis: "|0110010>"
              amplitude: {real: 0.1995778708309817, imaginary: -0.0403208188112459}
            - basis: "|0111111>"
              amplitude: {real: 0.2318447081646631, imaginary: 0.0570222488088520}
            - basis: "|1000110>"
              amplitude: {real: 0.1568111842243428, imaginary: -0.0403208188112459}
            - basis: "|1001011>"
              amplitude: {real: -0.0504010235140572, imaginary: 0.5417113636840937}
            - basis: "|1010101>"
              amplitude: {real: 0.1425556220221298, imaginary: 0.1612832752449830}
            - basis: "|1011000>"
              amplitude: {real: 0.1310426611365487, imaginary: 0.1995778708309819}
            - basis: "|1100111>"
              amplitude: {real: -0.0142555622022130, imaginary: -0.0403208188112457}
            - basis: "|1101010>"
              amplitude: {real: -0.1310426611365487, imaginary: -0.1995778708309818}
            - basis: "|1111001>"
              amplitude: {real: 0.0100802047028114, imaginary: 0.0285111244044260}
---

# 連続区間で重み付けした部分集合

7 量子ビットの回路を合成せよ。入力は計算基底状態 $|0000000\rangle$ に固定する。ket のビット順は左から q0, …, q6 とする。この 7 本だけを使う。

集合 $\{1,2,3,4,5,6,7\}$ の部分集合 $J$ を考える。$r(J)$ は $J$ に含まれる極大な連続整数区間の個数とし、$r(\varnothing)=0$ とする。たとえば $\{1,2,4,6,7\}$ は三つの区間を持つ。$[P]$ は命題 $P$ の真偽を 1 または 0 で表す。

先頭の 3 ビット $a,h,l$ で整数 $k=4a+2h+l$ を表し、4 番目のビットを $b$ とする。末尾の 3 ビットが順に $a\oplus b,\ a\oplus l,\ h\oplus l\oplus b$ である ket に、次の振幅を与えよ。$\oplus$ は排他的論理和である。

$$
\frac{1}{27\sqrt3}
\sum_{\substack{J\subseteq\{1,\ldots,7\}\\ |J|=k,\ [7\in J]=b}}
(-1)^{r(J)-b}(\sqrt2)^{2r(J)-b}
\left(\frac{1+2\sqrt2\,i}{3}\right)^{[4\in J]}.
$$

和の条件に該当する部分集合がない場合と、末尾のビットが条件から外れる場合の振幅はゼロとする。

位相は式のとおりに固定する。すべての計算基底について、出力振幅の実部と虚部をそれぞれ目標値と比較し、両方の絶対誤差が `1e-8` 以下ならその成分は合格とする。全成分が合格すること。

使用できるゲートは `Ry(angle, target)`、`Phase(angle, target)`、`MCX(controls, target)`、`Toffoli(control1, control2, target)`、`CNOT(control, target)`。制御はすべて正制御とし、各操作の対象と制御には互いに異なる線を指定する。測定は使用できない。Ry$(\theta)=e^{-i\theta Y/2}$、Phase$(\theta)=\operatorname{diag}(1,e^{i\theta})$ とする。MCX の制御線は 1 本以上とする。

中立回路 JSON の `operations` に操作を実行順に並べる。使用できるゲートは上で指定したものとし、採点器で同じゲートに正規化される別名も使える。空の JSON キー名は使用できない。

角度はラジアン単位の文字列で指定する。変数のない実数式に、指数表記を使わない整数・有限小数、`pi` または `π`、`sqrt`、`asin`、`acos`、`atan`、括弧、四則演算、単項符号を使える。`pi_4` のような分母付き表記は `pi/4` と同じ。式には円周率またはいずれかの逆三角関数を含める。十進小数で指定する場合は、例えば `0.375+0*pi` と書ける。角度式の上限は4,096文字、構文木の256節点、深さ64。括弧と単項符号の入れ子も深さに含める。提出した式と、採点器が分母付き円周率を除算に展開し、括弧を補った後の式の両方にこの構文上限が適用される。数値の読み取り、途中の演算、上下限の判定はいずれも倍精度の浮動小数点で行う。数値リテラルと各部分式の絶対値は100万以下とし、部分式の値が丸め後に非零なら絶対値が `1e-9` 以上、最終角度の絶対値は `32*pi` 以下とする。

v2 で検算する回路は256ステップ以内で、`qni check state` に渡す各 ket 表記は4,096バイト以内とする。
