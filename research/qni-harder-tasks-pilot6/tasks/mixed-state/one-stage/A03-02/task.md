---
id: harder-pilot6/mixed-state/one-stage/A03-02
title: 三変数の符号付き和
qubits: 7
available_gates:
  - X(target)
  - H(target)
  - S(target)
  - Ry(angle, target)
  - CZ(control, target)
  - ControlledPhase(angle, control, target)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
allowed_commands:
  - qni add
grading_cases:
  - id: preparation
    setup_commands:
      - 'qni state set "1.0000000000000000|0000000>"'
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000001>"
              amplitude: {real: -0.0517489292305159, imaginary: 0.2748199435605981}
            - basis: "|0011011>"
              amplitude: {real: -0.2369262053642970, imaginary: 0.0138551910342148}
            - basis: "|0100011>"
              amplitude: {real: 0.0497122580049416, imaginary: -0.0777002316299003}
            - basis: "|0111001>"
              amplitude: {real: 0.3544329304277964, imaginary: 0.0199652047109377}
            - basis: "|1001001>"
              amplitude: {real: 0.1911336142422511, imaginary: -0.3465638370820282}
            - basis: "|1010010>"
              amplitude: {real: 0.2130115741904869, imaginary: 0.4042988640009907}
            - basis: "|1101111>"
              amplitude: {real: 0.0896724270067935, imaginary: 0.1494441251513304}
            - basis: "|1110100>"
              amplitude: {real: -0.3783475616016065, imaginary: -0.4381192597461432}
---

# 三変数の符号付き和

幅は 7 量子ビットで、ケットのビット順は左から q0、q1、q2、q3、q4、q5、q6 である。入力は計算基底状態 `|0000000>` に固定する。この入力が張る一次元部分空間について、次の純粋状態を準備する回路を提出せよ。追加の補助ビットは使わない。

$s=(u,v,h)$ は三ビット列とする。$\oplus$ を排他的論理和、ビットの積を通常の乗算として、七ビット列 $L(s)$ を次の順で定義する。

$$
L(s)=(u,v,h,\ u\oplus h,\ uv,\ v\oplus h,\ 1\oplus uh).
$$

目標状態は $\sum_{s\in\{0,1\}^3} A(s)|L(s)\rangle$ である。虚数単位を $i$ とし、各振幅を

$$
A(u,v,h)=\frac{1}{\sqrt{1200}}
\sum_{x,y,z\in\{0,1\}}
 (-1)^{ux+vy+hz+yz}\,
 2^x 3^y (\sqrt 2)^z\, i^{x+y}
 \left(\frac{1+i\sqrt 3}{2}\right)^{xz}
$$

と定める。

全体位相は式のとおりに固定する。式に現れない基底の振幅は 0 とする。すべての計算基底で、振幅の実部と虚部を別々に比較し、それぞれの絶対誤差が `1e-8` 以下なら合格とする。

使用できるゲートは `X(target)`、`H(target)`、`S(target)`、`Ry(angle, target)`、`CZ(control, target)`、`ControlledPhase(angle, control, target)`、`CNOT(control, target)`、`Toffoli(control1, control2, target)` である。制御はすべて正制御で、各ゲートの制御線と対象線はすべて異なるものとする。回路中の測定は認めない。

中立回路 JSON の `operations` に操作を実行順に並べる。使用できるゲートは上で指定したものとし、採点器で同じゲートに正規化される別名も使える。空の JSON キー名は使用できない。

角度はラジアン単位の文字列で指定する。変数のない実数式に、指数表記を使わない整数・有限小数、`pi` または `π`、`sqrt`、`asin`、`acos`、`atan`、括弧、四則演算、単項符号を使える。`pi_4` のような分母付き表記は `pi/4` と同じ。式には円周率またはいずれかの逆三角関数を含める。十進小数で指定する場合は、例えば `0.375+0*pi` と書ける。角度式の上限は4,096文字、構文木の256節点、深さ64。括弧と単項符号の入れ子も深さに含める。提出した式と、採点器が分母付き円周率を除算に展開し、括弧を補った後の式の両方にこの構文上限が適用される。数値の読み取り、途中の演算、上下限の判定はいずれも倍精度の浮動小数点で行う。数値リテラルと各部分式の絶対値は100万以下とし、部分式の値が丸め後に非零なら絶対値が `1e-9` 以上、最終角度の絶対値は `32*pi` 以下とする。

v2 で検算する回路は256ステップ以内で、`qni check state` に渡す各 ket 表記は4,096バイト以内とする。
