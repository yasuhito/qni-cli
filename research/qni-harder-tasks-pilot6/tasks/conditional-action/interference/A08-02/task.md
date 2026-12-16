---
id: harder-pilot6/conditional-action/interference/A08-02
title: 二つの占有位置の反対称振幅
qubits: 8
available_gates:
  - CNOT(control, target)
  - CRy(angle, control, target)
  - S(target)
  - X(target)
  - Z(target)
allowed_commands:
  - qni add
grading_cases:
  - id: pair-01
    setup_commands:
      - "qni state set 1.0000000000000000|11000011>"
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00111100>"
              amplitude: {real: 0.8333333333333331, imaginary: -0.0000000000000000}
            - basis: "|01011010>"
              amplitude: {real: 0.3333333333333333, imaginary: -0.0000000000000000}
            - basis: "|01101001>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.1666666666666666}
            - basis: "|10010110>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.1666666666666666}
            - basis: "|10100101>"
              amplitude: {real: -0.3333333333333333, imaginary: 0.0000000000000000}
            - basis: "|11000011>"
              amplitude: {real: -0.1666666666666666, imaginary: 0.0000000000000000}
  - id: pair-02
    setup_commands:
      - "qni state set 1.0000000000000000|10100101>"
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00111100>"
              amplitude: {real: -0.0666666666666667, imaginary: 0.0000000000000000}
            - basis: "|01011010>"
              amplitude: {real: -0.6666666666666665, imaginary: 0.0000000000000000}
            - basis: "|01101001>"
              amplitude: {real: -0.0000000000000000, imaginary: -0.4666666666666666}
            - basis: "|10010110>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.4666666666666666}
            - basis: "|10100101>"
              amplitude: {real: -0.3333333333333333, imaginary: 0.0000000000000000}
            - basis: "|11000011>"
              amplitude: {real: -0.0666666666666667, imaginary: 0.0000000000000000}
  - id: pair-03
    setup_commands:
      - "qni state set 1.0000000000000000|10010110>"
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00111100>"
              amplitude: {real: 0.3666666666666666, imaginary: -0.0000000000000000}
            - basis: "|01011010>"
              amplitude: {real: -0.3333333333333333, imaginary: 0.0000000000000000}
            - basis: "|01101001>"
              amplitude: {real: -0.0000000000000000, imaginary: -0.4333333333333332}
            - basis: "|10010110>"
              amplitude: {real: -0.0000000000000000, imaginary: -0.5666666666666665}
            - basis: "|10100101>"
              amplitude: {real: 0.3333333333333333, imaginary: 0.0000000000000000}
            - basis: "|11000011>"
              amplitude: {real: 0.3666666666666666, imaginary: -0.0000000000000000}
  - id: pair-12
    setup_commands:
      - "qni state set 1.0000000000000000|01101001>"
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00111100>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.3666666666666666}
            - basis: "|01011010>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.3333333333333333}
            - basis: "|01101001>"
              amplitude: {real: -0.5666666666666665, imaginary: 0.0000000000000000}
            - basis: "|10010110>"
              amplitude: {real: -0.4333333333333332, imaginary: 0.0000000000000000}
            - basis: "|10100101>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.3333333333333333}
            - basis: "|11000011>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.3666666666666666}
  - id: pair-13
    setup_commands:
      - "qni state set 1.0000000000000000|01011010>"
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00111100>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.0666666666666667}
            - basis: "|01011010>"
              amplitude: {real: -0.0000000000000000, imaginary: -0.3333333333333333}
            - basis: "|01101001>"
              amplitude: {real: -0.4666666666666666, imaginary: 0.0000000000000000}
            - basis: "|10010110>"
              amplitude: {real: 0.4666666666666666, imaginary: 0.0000000000000000}
            - basis: "|10100101>"
              amplitude: {real: -0.0000000000000000, imaginary: -0.6666666666666665}
            - basis: "|11000011>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.0666666666666667}
  - id: pair-23
    setup_commands:
      - "qni state set 1.0000000000000000|00111100>"
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00111100>"
              amplitude: {real: -0.0000000000000000, imaginary: -0.1666666666666666}
            - basis: "|01011010>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.3333333333333333}
            - basis: "|01101001>"
              amplitude: {real: 0.1666666666666666, imaginary: 0.0000000000000000}
            - basis: "|10010110>"
              amplitude: {real: -0.1666666666666666, imaginary: 0.0000000000000000}
            - basis: "|10100101>"
              amplitude: {real: -0.0000000000000000, imaginary: -0.3333333333333333}
            - basis: "|11000011>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.8333333333333331}
---

# 二つの占有位置の反対称振幅

回路は 8 量子ビットからなる。ケットのビット順は左から q0, …, q7 とする。以下で $i$ は虚数単位を表す。

位置 $0,1,2,3$ のうち $a<b$ の二か所だけが 1 となる 4 ビット語を $n(a,b)$ とする。$|p_{ab}\rangle=|n(a,b)\,\overline{n(a,b)}\rangle$ の後半は前半の各ビットの反転である。入力部分空間の基底はこの六つの $|p_{ab}\rangle$ とする。

行と列を 0 から数え、次の行列 $M$ を定める。
$$M=\frac1{\sqrt{30}}\operatorname{diag}(1,i,i,1)
\begin{pmatrix}
1&-2&-3&-4\\
2&1&-4&3\\
3&4&1&-2\\
4&-3&2&1
\end{pmatrix}\operatorname{diag}(i,1,1,-1).$$

各基底入力の出力を、二つの位置の割り当てを反対符号で足した振幅で指定する。
$$|p_{ab}\rangle\longmapsto\sum_{0\le r<s\le3}
\big(M_{ra}M_{sb}-M_{rb}M_{sa}\big)|p_{rs}\rangle.$$

指定した正規直交基底の任意の重ね合わせに、同じ回路で上の写像を複素線形に作用させること。式に現れない出力ケットの振幅は 0 とする。部分空間の外での作用は自由とする。位相は式のとおりに固定する。採点では各基底入力について全出力振幅を調べ、各振幅の実部と虚部それぞれの絶対誤差がともに `1e-8` 以下であることを求める。

使用できるゲートは `CNOT`、`CRy`、`S`、`X`、`Z`。制御はすべて正制御とし、一つの操作に指定する線は互いに異なるものとする。測定および追加の量子ビットは使用しない。提出形式は中立回路 JSON で、トップレベルの `operations` に操作を実行順に並べる。

中立回路 JSON の `operations` に操作を実行順に並べる。使用できるゲートは上で指定したものとし、採点器で同じゲートに正規化される別名も使える。空の JSON キー名は使用できない。

角度はラジアン単位の文字列で指定する。変数のない実数式に、指数表記を使わない整数・有限小数、`pi` または `π`、`sqrt`、`asin`、`acos`、`atan`、括弧、四則演算、単項符号を使える。`pi_4` のような分母付き表記は `pi/4` と同じ。式には円周率またはいずれかの逆三角関数を含める。十進小数で指定する場合は、例えば `0.375+0*pi` と書ける。角度式の上限は4,096文字、構文木の256節点、深さ64。括弧と単項符号の入れ子も深さに含める。提出した式と、採点器が分母付き円周率を除算に展開し、括弧を補った後の式の両方にこの構文上限が適用される。数値の読み取り、途中の演算、上下限の判定はいずれも倍精度の浮動小数点で行う。数値リテラルと各部分式の絶対値は100万以下とし、部分式の値が丸め後に非零なら絶対値が `1e-9` 以上、最終角度の絶対値は `32*pi` 以下とする。

v2 で検算する回路は256ステップ以内で、`qni check state` に渡す各 ket 表記は4,096バイト以内とする。
