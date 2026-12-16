---
id: harder-pilot6/fourier-action/one-stage/A09-02
title: 三つのウォルシュ係数が定める鏡映
qubits: 7
available_gates:
  - X(target)
  - H(target)
  - S(target)
  - Ry(angle, target)
  - CRy(angle, control, target)
  - CZ(control, target)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
allowed_commands:
  - qni add
grading_cases:
  - id: input-0000000
    setup_commands:
      - qni state set "1.0000000000000000|0000000>"
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000000>"
              amplitude: {real: 0.2918670613173631, imaginary: 0.0000000000000000}
            - basis: "|0010111>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.7081329386826369}
            - basis: "|0101101>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.3437499999999999}
            - basis: "|0111010>"
              amplitude: {real: 0.3437499999999999, imaginary: 0.0000000000000000}
            - basis: "|1001011>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.0770031754730548}
            - basis: "|1011100>"
              amplitude: {real: -0.0770031754730548, imaginary: 0.0000000000000000}
            - basis: "|1100110>"
              amplitude: {real: 0.2873797632095822, imaginary: 0.0000000000000000}
            - basis: "|1110001>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.2873797632095822}
  - id: input-0100000
    setup_commands:
      - qni state set "1.0000000000000000|0100000>"
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000000>"
              amplitude: {real: -0.3437499999999999, imaginary: 0.0000000000000000}
            - basis: "|0010111>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.3437499999999999}
            - basis: "|0101101>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.8331329386826372}
            - basis: "|0111010>"
              amplitude: {real: 0.1668670613173629, imaginary: 0.0000000000000000}
            - basis: "|1001011>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.0373797632095822}
            - basis: "|1011100>"
              amplitude: {real: -0.0373797632095822, imaginary: 0.0000000000000000}
            - basis: "|1100110>"
              amplitude: {real: 0.1395031754730548, imaginary: 0.0000000000000000}
            - basis: "|1110001>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.1395031754730548}
  - id: input-1010000
    setup_commands:
      - qni state set "1.0000000000000000|1010000>"
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000000>"
              amplitude: {real: -0.0770031754730548, imaginary: 0.0000000000000000}
            - basis: "|0010111>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.0770031754730548}
            - basis: "|0101101>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.0373797632095822}
            - basis: "|0111010>"
              amplitude: {real: 0.0373797632095822, imaginary: 0.0000000000000000}
            - basis: "|1001011>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.0083734122634726}
            - basis: "|1011100>"
              amplitude: {real: 0.9916265877365275, imaginary: 0.0000000000000000}
            - basis: "|1100110>"
              amplitude: {real: 0.0312500000000000, imaginary: 0.0000000000000000}
            - basis: "|1110001>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.0312500000000000}
---

# 三つのウォルシュ係数が定める鏡映

7 量子ビットを用いる。ケットは左から q0, …, q6 の順に読む。追加の量子ビットは使わない。

3 ビット列 $x=abc$ に対し、次の実数 $v_x$ と 7 ビット列 $E(x)$ を定める。$\oplus$ は排他的論理和、$p(x)=a\oplus b\oplus c$ である。

$$
v_{abc}=\frac{(-1)^{bc}}{4\sqrt8}
\left(2+3(-1)^a+\sqrt3\,(-1)^b\right),\qquad
E(abc)=\big(a,b,c,a\oplus b,b\oplus c,c\oplus a,p(x)\big).
$$

入力部分空間は $|j\,0000\rangle$（$j\in\{000,010,101\}$）が張る空間である。各入力を次の状態に写す回路を合成せよ。$\delta_{xj}$ は $x=j$ のとき 1、それ以外は 0 であり、$i^2=-1$ とする。

$$
|j\,0000\rangle\ \longmapsto
\sum_{x\in\{0,1\}^3} i^{p(x)}
\big(\delta_{xj}-2 v_x v_j\big)\,|E(x)\rangle .
$$

部分空間上の任意の重ね合わせには、指定した作用を線形に拡張する。部分空間の外での作用は自由とする。式に現れない計算基底の出力振幅はゼロとする。全体位相も式のとおりに固定する。各指定入力について全計算基底の振幅を照合し、実部と虚部それぞれの絶対誤差がともに 1e-8 以下であれば一致とする。

許可ゲートは `X(target)`、`H(target)`、`S(target)`、`Ry(angle, target)`、`CRy(angle, control, target)`、`CZ(control, target)`、`CNOT(control, target)`、`Toffoli(control1, control2, target)`。制御はすべて正制御で、各操作の線番号は互いに異なるものとする。測定は使えない。

中立回路 JSON の `operations` に操作を実行順に並べる。使用できるゲートは上で指定したものとし、採点器で同じゲートに正規化される別名も使える。空の JSON キー名は使用できない。

角度はラジアン単位の文字列で指定する。変数のない実数式に、指数表記を使わない整数・有限小数、`pi` または `π`、`sqrt`、`asin`、`acos`、`atan`、括弧、四則演算、単項符号を使える。`pi_4` のような分母付き表記は `pi/4` と同じ。式には円周率またはいずれかの逆三角関数を含める。十進小数で指定する場合は、例えば `0.375+0*pi` と書ける。角度式の上限は4,096文字、構文木の256節点、深さ64。括弧と単項符号の入れ子も深さに含める。提出した式と、採点器が分母付き円周率を除算に展開し、括弧を補った後の式の両方にこの構文上限が適用される。数値の読み取り、途中の演算、上下限の判定はいずれも倍精度の浮動小数点で行う。数値リテラルと各部分式の絶対値は100万以下とし、部分式の値が丸め後に非零なら絶対値が `1e-9` 以上、最終角度の絶対値は `32*pi` 以下とする。

v2 で検算する回路は256ステップ以内で、`qni check state` に渡す各 ket 表記は4,096バイト以内とする。
