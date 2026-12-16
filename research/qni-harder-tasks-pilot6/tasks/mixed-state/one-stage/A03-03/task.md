---
id: harder-pilot6/mixed-state/one-stage/A03-03
title: 二つのラベルの反対称振幅
qubits: 6
available_gates:
  - X(target)
  - H(target)
  - S(target)
  - Z(target)
  - Ry(angle, target)
  - CRy(angle, control, target)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
  - CSWAP(control, target1, target2)
allowed_commands:
  - qni add
grading_cases:
  - id: preparation
    setup_commands:
      - 'qni state set "1.0000000000000000|000000>"'
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|000101>"
              amplitude: {real: -0.0944911182523068, imaginary: -0.2834733547569204}
            - basis: "|001001>"
              amplitude: {real: -0.2834733547569204, imaginary: 0.0000000000000000}
            - basis: "|001100>"
              amplitude: {real: -0.1889822365046136, imaginary: -0.2834733547569204}
            - basis: "|010010>"
              amplitude: {real: 0.0944911182523068, imaginary: 0.2834733547569204}
            - basis: "|011011>"
              amplitude: {real: -0.1889822365046136, imaginary: 0.2834733547569204}
            - basis: "|011110>"
              amplitude: {real: -0.0944911182523068, imaginary: 0.0000000000000000}
            - basis: "|100010>"
              amplitude: {real: 0.2834733547569204, imaginary: 0.0000000000000000}
            - basis: "|100111>"
              amplitude: {real: 0.1889822365046136, imaginary: -0.2834733547569204}
            - basis: "|101110>"
              amplitude: {real: 0.0944911182523068, imaginary: -0.2834733547569204}
            - basis: "|110000>"
              amplitude: {real: 0.1889822365046136, imaginary: 0.2834733547569204}
            - basis: "|110101>"
              amplitude: {real: 0.0944911182523068, imaginary: 0.0000000000000000}
            - basis: "|111001>"
              amplitude: {real: -0.0944911182523068, imaginary: 0.2834733547569204}
---

# 二つのラベルの反対称振幅

幅は 6 量子ビットで、ケットのビット順は左から q0、q1、q2、q3、q4、q5 である。入力は計算基底状態 `|000000>` に固定する。この入力が張る一次元部分空間について、次の純粋状態を準備する回路を提出せよ。追加の補助ビットは使わない。

二ビットのラベル $j=(a,b)$ に対し、そのパリティを $p(j)=a\oplus b$（排他的論理和）とする。虚数単位 $i$ を使って、各ラベルに複素数

$$
F(j)=2(-1)^a+3i(-1)^b+(-1)^{a+b}
$$

を割り当てる。順序付きのラベル対 $j=(a,b),\ k=(c,d)$ を六ビット列 $E(j,k)=(a,b,c,d,p(j),p(k))$ で表す。目標状態は

$$
\frac{1}{4\sqrt{28}}\sum_{j,k\in\{0,1\}^2}
    \bigl(F(k)-F(j)\bigr)\,|E(j,k)\rangle
$$

である。

全体位相は式のとおりに固定する。式に現れない基底の振幅は 0 とする。すべての計算基底で、振幅の実部と虚部を別々に比較し、それぞれの絶対誤差が `1e-8` 以下なら合格とする。

使用できるゲートは `X(target)`、`H(target)`、`S(target)`、`Z(target)`、`Ry(angle, target)`、`CRy(angle, control, target)`、`CNOT(control, target)`、`Toffoli(control1, control2, target)`、`CSWAP(control, target1, target2)` である。制御はすべて正制御で、各ゲートの制御線と対象線はすべて異なるものとする。回路中の測定は認めない。

中立回路 JSON の `operations` に操作を実行順に並べる。使用できるゲートは上で指定したものとし、採点器で同じゲートに正規化される別名も使える。空の JSON キー名は使用できない。

角度はラジアン単位の文字列で指定する。変数のない実数式に、指数表記を使わない整数・有限小数、`pi` または `π`、`sqrt`、`asin`、`acos`、`atan`、括弧、四則演算、単項符号を使える。`pi_4` のような分母付き表記は `pi/4` と同じ。式には円周率またはいずれかの逆三角関数を含める。十進小数で指定する場合は、例えば `0.375+0*pi` と書ける。角度式の上限は4,096文字、構文木の256節点、深さ64。括弧と単項符号の入れ子も深さに含める。提出した式と、採点器が分母付き円周率を除算に展開し、括弧を補った後の式の両方にこの構文上限が適用される。数値の読み取り、途中の演算、上下限の判定はいずれも倍精度の浮動小数点で行う。数値リテラルと各部分式の絶対値は100万以下とし、部分式の値が丸め後に非零なら絶対値が `1e-9` 以上、最終角度の絶対値は `32*pi` 以下とする。

v2 で検算する回路は256ステップ以内で、`qni check state` に渡す各 ket 表記は4,096バイト以内とする。
