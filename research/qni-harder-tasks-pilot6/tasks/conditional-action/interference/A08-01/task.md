---
id: harder-pilot6/conditional-action/interference/A08-01
title: 複素方向を反転する符号空間の反射
qubits: 7
available_gates:
  - CNOT(control, target)
  - CRy(angle, control, target)
  - CZ(control, target)
  - Phase(angle, target)
  - Ry(angle, target)
  - Toffoli(control1, control2, target)
  - X(target)
  - Z(target)
allowed_commands:
  - qni add
grading_cases:
  - id: column-0
    setup_commands:
      - "qni state set 1.0000000000000000|0000001>"
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000001>"
              amplitude: {real: 0.9333333333333333, imaginary: 0.0000000000000000}
            - basis: "|0110100>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.1333333333333333}
            - basis: "|1011001>"
              amplitude: {real: 0.2000000000000000, imaginary: 0.0000000000000000}
            - basis: "|1101110>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.2666666666666666}
  - id: column-1
    setup_commands:
      - "qni state set 1.0000000000000000|0110100>"
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000001>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.1333333333333333}
            - basis: "|0110100>"
              amplitude: {real: 0.7333333333333334, imaginary: -0.0000000000000000}
            - basis: "|1011001>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.4000000000000000}
            - basis: "|1101110>"
              amplitude: {real: 0.5333333333333332, imaginary: -0.0000000000000000}
  - id: column-2
    setup_commands:
      - "qni state set 1.0000000000000000|1011001>"
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000001>"
              amplitude: {real: 0.2000000000000000, imaginary: 0.0000000000000000}
            - basis: "|0110100>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.4000000000000000}
            - basis: "|1011001>"
              amplitude: {real: 0.4000000000000001, imaginary: 0.0000000000000000}
            - basis: "|1101110>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.7999999999999999}
  - id: column-3
    setup_commands:
      - "qni state set 1.0000000000000000|1101110>"
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000001>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.2666666666666666}
            - basis: "|0110100>"
              amplitude: {real: 0.5333333333333332, imaginary: -0.0000000000000000}
            - basis: "|1011001>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.7999999999999999}
            - basis: "|1101110>"
              amplitude: {real: -0.0666666666666664, imaginary: -0.0000000000000000}
---

# 複素方向を反転する符号空間の反射

回路は 7 量子ビットからなる。ケットのビット順は左から q0, …, q6 とする。以下で $i$ は虚数単位、$\oplus$ はビットごとの排他的論理和を表す。

2 ビット $a,b$ に対し、7 ビットの語を
$$E(a,b)=(a,b,a\oplus b,a,b,ab,1\oplus b)$$
と定める。$j=2a+b$ のとき $|e_j\rangle=|E(a,b)\rangle$ と書く。入力部分空間の基底は $|e_0\rangle,\ldots,|e_3\rangle$ である。

$v=(1,2i,-3,-4i)^{\mathsf T}/\sqrt{30}$ とする。各 $j=0,1,2,3$ について、求める出力は
$$|e_j\rangle\longmapsto\sum_{k=0}^3
  (\delta_{kj}-2v_k\overline{v_j})|e_k\rangle.$$
ここで $\delta_{kj}$ は $k=j$ のとき 1、それ以外で 0 である。

指定した正規直交基底の任意の重ね合わせに、同じ回路で上の写像を複素線形に作用させること。式に現れない出力ケットの振幅は 0 とする。部分空間の外での作用は自由とする。位相は式のとおりに固定する。採点では各基底入力について全出力振幅を調べ、各振幅の実部と虚部それぞれの絶対誤差がともに `1e-8` 以下であることを求める。

使用できるゲートは `CNOT`、`CRy`、`CZ`、`Phase`、`Ry`、`Toffoli`、`X`、`Z`。制御はすべて正制御とし、一つの操作に指定する線は互いに異なるものとする。測定および追加の量子ビットは使用しない。提出形式は中立回路 JSON で、トップレベルの `operations` に操作を実行順に並べる。

中立回路 JSON の `operations` に操作を実行順に並べる。使用できるゲートは上で指定したものとし、採点器で同じゲートに正規化される別名も使える。空の JSON キー名は使用できない。

角度はラジアン単位の文字列で指定する。変数のない実数式に、指数表記を使わない整数・有限小数、`pi` または `π`、`sqrt`、`asin`、`acos`、`atan`、括弧、四則演算、単項符号を使える。`pi_4` のような分母付き表記は `pi/4` と同じ。式には円周率またはいずれかの逆三角関数を含める。十進小数で指定する場合は、例えば `0.375+0*pi` と書ける。角度式の上限は4,096文字、構文木の256節点、深さ64。括弧と単項符号の入れ子も深さに含める。提出した式と、採点器が分母付き円周率を除算に展開し、括弧を補った後の式の両方にこの構文上限が適用される。数値の読み取り、途中の演算、上下限の判定はいずれも倍精度の浮動小数点で行う。数値リテラルと各部分式の絶対値は100万以下とし、部分式の値が丸め後に非零なら絶対値が `1e-9` 以上、最終角度の絶対値は `32*pi` 以下とする。

v2 で検算する回路は256ステップ以内で、`qni check state` に渡す各 ket 表記は4,096バイト以内とする。
