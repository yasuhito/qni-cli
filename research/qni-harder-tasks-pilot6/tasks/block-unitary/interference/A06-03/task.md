---
id: harder-pilot6/block-unitary/interference/A06-03
title: 反交換する二つのパウリ積
qubits: 7
available_gates:
  - H(target)
  - Rx(angle, target)
  - Rz(angle, target)
  - CNOT(control, target)
  - CZ(control, target)
  - ControlledPhase(angle, control, target)
  - CSWAP(control, target1, target2)
allowed_commands:
  - qni add
grading_cases:
  - id: full-unitary
    setup_commands:
      - "qni state set |0000000>"
    checks:
      tolerance: 1e-8
      items:
        - type: unitary
          up_to_global_phase: false
          reference_circuit:
            qubits: 7
            cols:
              - ["•", 1, 1, 1, "Swap", 1, "Swap"]
              - [1, 1, 1, "•", "P(-(pi/2))", 1, 1]
              - [1, 1, 1, 1, "•", "X", 1]
              - [1, 1, 1, 1, "H", 1, 1]
              - [1, 1, 1, 1, "•", 1, "X"]
              - [1, 1, 1, 1, "H", 1, 1]
              - [1, 1, "•", 1, "X", 1, 1]
              - [1, "•", 1, 1, "Z", 1, 1]
              - [1, 1, 1, 1, "Rz(-acos(1/sqrt(10)))", 1, 1]
              - [1, 1, 1, 1, "Rx(2*acos(3/7))", 1, 1]
              - [1, 1, 1, 1, "Rz(acos(1/sqrt(10)))", 1, 1]
              - [1, "•", 1, 1, "Z", 1, 1]
              - [1, 1, "•", 1, "X", 1, 1]
              - [1, 1, 1, 1, "H", 1, 1]
              - [1, 1, 1, 1, "•", 1, "X"]
              - [1, 1, 1, 1, "H", 1, 1]
              - [1, 1, 1, 1, "•", "X", 1]
              - [1, 1, 1, "•", "P(pi/2)", 1, 1]
              - ["•", 1, 1, 1, "Swap", 1, "Swap"]
---

# 反交換する二つのパウリ積

7 量子ビット q0 から q6 の全空間を入力とする。ket の左端が q0 で、左から $|abcd\rangle|hjk\rangle$ と書く。以下で指定する $U$ について、任意の入力 $|\psi\rangle$ を $U|\psi\rangle$ に変換する。

先頭 4 ビット $s=abcd$ に応じて、末尾の線を読む順を $a=0$ なら (q4, q5, q6)、$a=1$ なら (q6, q5, q4) とする。この順でパウリ積を表す。$X,Y,Z$ は標準パウリ行列（$Y|0\rangle=i|1\rangle$）、$I$ は恒等行列である。$(A_0,B_0)=(X,Y)$、$(A_1,B_1)=(Y,-X)$ と定める。

$s$ を保存する $U$ の各対角ブロックは、上記の線の順で次の 8 次行列とする。他のブロックの成分はすべて 0 とする。

$$
 U_s=\frac{1}{7}\left(
 3 I_8-i\left[
 2(-1)^b\,A_d\otimes X\otimes I
 +6(-1)^{b+c}\,B_d\otimes X\otimes X
 \right]\right).
$$

使えるゲートは `H(target)`、`Rx(angle, target)`、`Rz(angle, target)`、`CNOT(control, target)`、`CZ(control, target)`、`ControlledPhase(angle, control, target)`、`CSWAP(control, target1, target2)`。制御は指定した全制御ビットが 1 のときに働く。一つのゲートの引数で同じ線を重ねて指定しない。位相ゲートの対象への作用は $\operatorname{diag}(1,e^{i\theta})$ とする。回転はパウリ行列 $P$ に対する $R_P(\theta)=\exp(-i\theta P/2)$ の規約に従う。

中立回路 JSON の `operations` に操作を実行順に並べる。使用できるゲートは上で指定したものとし、採点器で同じゲートに正規化される別名も使える。空の JSON キー名は使用できない。

角度はラジアン単位の文字列で指定する。変数のない実数式に、指数表記を使わない整数・有限小数、`pi` または `π`、`sqrt`、`asin`、`acos`、`atan`、括弧、四則演算、単項符号を使える。`pi_4` のような分母付き表記は `pi/4` と同じ。式には円周率またはいずれかの逆三角関数を含める。十進小数で指定する場合は、例えば `0.375+0*pi` と書ける。角度式の上限は4,096文字、構文木の256節点、深さ64。括弧と単項符号の入れ子も深さに含める。提出した式と、採点器が分母付き円周率を除算に展開し、括弧を補った後の式の両方にこの構文上限が適用される。数値の読み取り、途中の演算、上下限の判定はいずれも倍精度の浮動小数点で行う。数値リテラルと各部分式の絶対値は100万以下とし、部分式の値が丸め後に非零なら絶対値が `1e-9` 以上、最終角度の絶対値は `32*pi` 以下とする。

v2 で検算する回路は256ステップ以内で、`qni check state` に渡す各 ket 表記は4,096バイト以内とする。

補助ビットと測定は使用しない。位相は上の定義で固定する。全 128 個の計算基底入力の出力を列とし、列間の相対位相を保ったまま、全体位相の補正なしで全行列要素を比較する。各複素振幅の実部と虚部について、それぞれの絶対誤差が 1e-8 以下であれば合格とする。
