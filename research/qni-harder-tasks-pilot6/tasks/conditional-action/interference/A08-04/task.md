---
id: harder-pilot6/conditional-action/interference/A08-04
title: 対称部分空間における二経路干渉
qubits: 8
available_gates:
  - CNOT(control, target)
  - CRx(angle, control, target)
  - H(target)
  - Rx(angle, target)
  - X(target)
allowed_commands:
  - qni add
grading_cases:
  - id: weight-0
    setup_commands:
      - "qni state set 1.0000000000000000|00000000>"
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00000000>"
              amplitude: {real: 0.2042250448649376, imaginary: 0.0000000000000000}
            - basis: "|00011110>"
              amplitude: {real: 0.0117749551350623, imaginary: 0.0000000000000000}
            - basis: "|00100011>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.2800827634879544}
            - basis: "|00111101>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.0079172365120456}
            - basis: "|01000101>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.2800827634879544}
            - basis: "|01011011>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.0079172365120456}
            - basis: "|01100110>"
              amplitude: {real: -0.3844500897298753, imaginary: 0.0000000000000000}
            - basis: "|01111000>"
              amplitude: {real: 0.0004500897298752, imaginary: 0.0000000000000000}
            - basis: "|10001001>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.2800827634879544}
            - basis: "|10010111>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.0079172365120456}
            - basis: "|10101010>"
              amplitude: {real: -0.3844500897298753, imaginary: 0.0000000000000000}
            - basis: "|10110100>"
              amplitude: {real: 0.0004500897298752, imaginary: 0.0000000000000000}
            - basis: "|11001100>"
              amplitude: {real: -0.3844500897298753, imaginary: 0.0000000000000000}
            - basis: "|11010010>"
              amplitude: {real: 0.0004500897298752, imaginary: 0.0000000000000000}
            - basis: "|11101111>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.5281655269759087}
            - basis: "|11110001>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.0161655269759085}
  - id: weight-1
    setup_commands:
      - "qni state set 0.5773502691896258|00100101>+0.5773502691896258|01001011>+0.5773502691896258|10010010>"
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00000000>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.4851175766854343}
            - basis: "|00011110>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.0137130558944024}
            - basis: "|00100011>"
              amplitude: {real: -0.3260153409630034, imaginary: 0.0000000000000000}
            - basis: "|00111101>"
              amplitude: {real: 0.0073179923703299, imaginary: 0.0000000000000000}
            - basis: "|01000101>"
              amplitude: {real: -0.3260153409630034, imaginary: 0.0000000000000000}
            - basis: "|01011011>"
              amplitude: {real: 0.0073179923703299, imaginary: 0.0000000000000000}
            - basis: "|01100110>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.0184752086140681}
            - basis: "|01111000>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.0184752086140679}
            - basis: "|10001001>"
              amplitude: {real: -0.3260153409630034, imaginary: 0.0000000000000000}
            - basis: "|10010111>"
              amplitude: {real: 0.0073179923703299, imaginary: 0.0000000000000000}
            - basis: "|10101010>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.0184752086140681}
            - basis: "|10110100>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.0184752086140679}
            - basis: "|11001100>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.0184752086140681}
            - basis: "|11010010>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.0184752086140679}
            - basis: "|11101111>"
              amplitude: {real: -0.6658870883865580, imaginary: 0.0000000000000000}
            - basis: "|11110001>"
              amplitude: {real: 0.0007795782801088, imaginary: 0.0000000000000000}
  - id: weight-2
    setup_commands:
      - "qni state set 0.5773502691896258|01101110>+0.5773502691896258|10110111>+0.5773502691896258|11011001>"
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00000000>"
              amplitude: {real: -0.6658870883865580, imaginary: 0.0000000000000000}
            - basis: "|00011110>"
              amplitude: {real: 0.0007795782801088, imaginary: 0.0000000000000000}
            - basis: "|00100011>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.0184752086140681}
            - basis: "|00111101>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.0184752086140679}
            - basis: "|01000101>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.0184752086140681}
            - basis: "|01011011>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.0184752086140679}
            - basis: "|01100110>"
              amplitude: {real: -0.3260153409630034, imaginary: 0.0000000000000000}
            - basis: "|01111000>"
              amplitude: {real: 0.0073179923703299, imaginary: 0.0000000000000000}
            - basis: "|10001001>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.0184752086140681}
            - basis: "|10010111>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.0184752086140679}
            - basis: "|10101010>"
              amplitude: {real: -0.3260153409630034, imaginary: 0.0000000000000000}
            - basis: "|10110100>"
              amplitude: {real: 0.0073179923703299, imaginary: 0.0000000000000000}
            - basis: "|11001100>"
              amplitude: {real: -0.3260153409630034, imaginary: 0.0000000000000000}
            - basis: "|11010010>"
              amplitude: {real: 0.0073179923703299, imaginary: 0.0000000000000000}
            - basis: "|11101111>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.4851175766854343}
            - basis: "|11110001>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.0137130558944024}
  - id: weight-3
    setup_commands:
      - "qni state set 1.0000000000000000|11111100>"
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00000000>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.5281655269759087}
            - basis: "|00011110>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.0161655269759085}
            - basis: "|00100011>"
              amplitude: {real: -0.3844500897298753, imaginary: 0.0000000000000000}
            - basis: "|00111101>"
              amplitude: {real: 0.0004500897298752, imaginary: 0.0000000000000000}
            - basis: "|01000101>"
              amplitude: {real: -0.3844500897298753, imaginary: 0.0000000000000000}
            - basis: "|01011011>"
              amplitude: {real: 0.0004500897298752, imaginary: 0.0000000000000000}
            - basis: "|01100110>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.2800827634879544}
            - basis: "|01111000>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.0079172365120456}
            - basis: "|10001001>"
              amplitude: {real: -0.3844500897298753, imaginary: 0.0000000000000000}
            - basis: "|10010111>"
              amplitude: {real: 0.0004500897298752, imaginary: 0.0000000000000000}
            - basis: "|10101010>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.2800827634879544}
            - basis: "|10110100>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.0079172365120456}
            - basis: "|11001100>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.2800827634879544}
            - basis: "|11010010>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.0079172365120456}
            - basis: "|11101111>"
              amplitude: {real: 0.2042250448649376, imaginary: 0.0000000000000000}
            - basis: "|11110001>"
              amplitude: {real: 0.0117749551350623, imaginary: 0.0000000000000000}
---

# 対称部分空間における二経路干渉

回路は 8 量子ビットからなる。ケットのビット順は左から q0, …, q7 とする。以下で $i$ は虚数単位、$\oplus$ はビットごとの排他的論理和を表す。

3 ビット語 $x=x_0x_1x_2$ の 1 の数を $|x|$ と書く。二つの符号語を
$$\begin{aligned}
I(x)&=(x_0,x_1,x_2,x_0,x_1,x_2,x_0\oplus x_1,x_1\oplus x_2),\\
O(y,h)&=(y_0,y_1,y_2,h,y_0\oplus h,y_1\oplus h,y_2\oplus h,y_0\oplus y_1\oplus y_2)
\end{aligned}$$
と定める。入力部分空間を張る四つの正規直交基底状態は
$$|D_j\rangle=\frac{1}{\sqrt{\binom{3}{j}}}
\sum_{x:\,|x|=j}|I(x)\rangle \qquad (j=0,1,2,3)$$
である。

$d(x,y)$ を $x$ と $y$ が異なる位置の数とする。$0<c<1$ に対して
$$F_j(y;c)=\frac{1}{\sqrt{\binom{3}{j}}}
\sum_{x:\,|x|=j} c^{3-d(x,y)}
\big(-i\sqrt{1-c^2}\big)^{d(x,y)}$$
と置く。$c_A=3/5,\ c_B=1/\sqrt{3}$ として、各基底状態に求める作用は
$$|D_j\rangle\longmapsto
\sum_{y\in\{0,1\}^3}\sum_{h=0}^1
\frac{F_j(y;c_A)+(-1)^h F_j(y;c_B)}{2}\,|O(y,h)\rangle.$$


指定した正規直交基底の任意の重ね合わせに、同じ回路で上の写像を複素線形に作用させること。式に現れない出力ケットの振幅は 0 とする。部分空間の外での作用は自由とする。位相は式のとおりに固定する。採点では各基底入力について全出力振幅を調べ、各振幅の実部と虚部それぞれの絶対誤差がともに `1e-8` 以下であることを求める。

使用できるゲートは `CNOT`、`CRx`、`H`、`Rx`、`X`。制御はすべて正制御とし、一つの操作に指定する線は互いに異なるものとする。測定および追加の量子ビットは使用しない。提出形式は中立回路 JSON で、トップレベルの `operations` に操作を実行順に並べる。

中立回路 JSON の `operations` に操作を実行順に並べる。使用できるゲートは上で指定したものとし、採点器で同じゲートに正規化される別名も使える。空の JSON キー名は使用できない。

角度はラジアン単位の文字列で指定する。変数のない実数式に、指数表記を使わない整数・有限小数、`pi` または `π`、`sqrt`、`asin`、`acos`、`atan`、括弧、四則演算、単項符号を使える。`pi_4` のような分母付き表記は `pi/4` と同じ。式には円周率またはいずれかの逆三角関数を含める。十進小数で指定する場合は、例えば `0.375+0*pi` と書ける。角度式の上限は4,096文字、構文木の256節点、深さ64。括弧と単項符号の入れ子も深さに含める。提出した式と、採点器が分母付き円周率を除算に展開し、括弧を補った後の式の両方にこの構文上限が適用される。数値の読み取り、途中の演算、上下限の判定はいずれも倍精度の浮動小数点で行う。数値リテラルと各部分式の絶対値は100万以下とし、部分式の値が丸め後に非零なら絶対値が `1e-9` 以上、最終角度の絶対値は `32*pi` 以下とする。

v2 で検算する回路は256ステップ以内で、`qni check state` に渡す各 ket 表記は4,096バイト以内とする。
