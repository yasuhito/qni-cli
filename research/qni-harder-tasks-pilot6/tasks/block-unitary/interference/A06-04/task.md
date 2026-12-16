---
id: harder-pilot6/block-unitary/interference/A06-04
title: 四元数の左右の積
qubits: 8
available_gates:
  - H(target)
  - Ry(angle, target)
  - CNOT(control, target)
  - CZ(control, target)
  - ControlledPhase(angle, control, target)
  - Toffoli(control1, control2, target)
allowed_commands:
  - qni add
grading_cases:
  - id: full-unitary
    setup_commands:
      - "qni state set |00000000>"
    checks:
      tolerance: 1e-8
      items:
        - type: unitary
          up_to_global_phase: false
          reference_circuit:
            qubits: 8
            cols:
              - [1, 1, 1, "•", 1, 1, 1, "P(pi/2)"]
              - ["X", 1, 1, 1, "•", 1, 1, 1]
              - [1, "•", 1, 1, 1, 1, 1, "Z"]
              - [1, 1, "•", 1, 1, 1, "Z", 1]
              - ["•", 1, 1, 1, 1, 1, "Z", 1]
              - ["•", 1, 1, 1, 1, 1, 1, "Z"]
              - [1, 1, 1, 1, 1, 1, 1, "H"]
              - ["•", 1, 1, 1, 1, 1, "•", "X"]
              - [1, 1, 1, 1, 1, 1, 1, "H"]
              - [1, 1, 1, 1, 1, 1, 1, "Ry(acos(2/sqrt(13))-acos(5/sqrt(74)))"]
              - [1, 1, 1, 1, 1, 1, "•", "Z"]
              - [1, 1, 1, 1, 1, 1, "Ry(2*acos(sqrt(13/87)))", 1]
              - [1, 1, 1, 1, 1, 1, "•", "Z"]
              - [1, 1, 1, 1, 1, 1, 1, "Ry(acos(2/sqrt(13))+acos(5/sqrt(74)))"]
              - [1, 1, 1, 1, 1, 1, 1, "H"]
              - ["•", 1, 1, 1, 1, 1, "•", "X"]
              - [1, 1, 1, 1, 1, 1, 1, "H"]
              - ["•", 1, 1, 1, 1, 1, 1, "Z"]
              - ["•", 1, 1, 1, 1, 1, "Z", 1]
              - [1, 1, "•", 1, 1, 1, "Z", 1]
              - [1, "•", 1, 1, 1, 1, 1, "Z"]
              - ["X", 1, 1, 1, "•", 1, 1, 1]
              - ["X", 1, 1, 1, "•", "•", 1, 1]
---

# 四元数の左右の積

8 量子ビット q0 から q7 の全空間で、以下のユニタリを実現する。ket の左端を q0 とし、左から $|abcdef\,hk\rangle$ と書く。$E_0=1,E_1=\mathbf i,E_2=\mathbf j,E_3=\mathbf k$ を四元数の基底とする。積は $\mathbf i^2=\mathbf j^2=\mathbf k^2=\mathbf i\mathbf j\mathbf k=-1$ に従う。$[E_t]v$ は四元数 $v$ の $E_t$ 成分である。

$$
 Q_{bc}=\frac{2+3(-1)^b\mathbf i+5(-1)^c\mathbf j+
 7(-1)^{b+c}\mathbf k}{\sqrt{87}},
 \qquad
 F_{abc e}(v)=
 \begin{cases}
 Q_{bc}v & a\oplus e=0,\\
 v\,\overline{Q_{bc}} & a\oplus e=1 .
 \end{cases}
$$

ここでバーは四元数共役、$\oplus$ は排他的論理和である。入力 $|abcdef\rangle|hk\rangle$ に対する目標出力は
$$
 i^{dk}|a\oplus(ef),b,c,d,e,f\rangle
 \otimes\sum_{t=0}^{3}([E_t]F_{abc e}(E_{2h+k}))\,|t\rangle .
$$
$ef$ は 2 ビット $e,f$ の通常の積、$|t\rangle$ は上位ビットを左にした 2 桁の ket である。位相因子の $i$ は複素数の虚数単位とする。任意の入力重ね合わせに対する出力は、この基底入力の式を複素線形に拡張して定める。

使えるゲートは `H(target)`、`Ry(angle, target)`、`CNOT(control, target)`、`CZ(control, target)`、`ControlledPhase(angle, control, target)`、`Toffoli(control1, control2, target)`。制御は指定した全制御ビットが 1 のときに働く。一つのゲートの引数で同じ線を重ねて指定しない。位相ゲートの対象への作用は $\operatorname{diag}(1,e^{i\theta})$ とする。回転はパウリ行列 $P$ に対する $R_P(\theta)=\exp(-i\theta P/2)$ の規約に従う。

中立回路 JSON の `operations` に操作を実行順に並べる。使用できるゲートは上で指定したものとし、採点器で同じゲートに正規化される別名も使える。空の JSON キー名は使用できない。

角度はラジアン単位の文字列で指定する。変数のない実数式に、指数表記を使わない整数・有限小数、`pi` または `π`、`sqrt`、`asin`、`acos`、`atan`、括弧、四則演算、単項符号を使える。`pi_4` のような分母付き表記は `pi/4` と同じ。式には円周率またはいずれかの逆三角関数を含める。十進小数で指定する場合は、例えば `0.375+0*pi` と書ける。角度式の上限は4,096文字、構文木の256節点、深さ64。括弧と単項符号の入れ子も深さに含める。提出した式と、採点器が分母付き円周率を除算に展開し、括弧を補った後の式の両方にこの構文上限が適用される。数値の読み取り、途中の演算、上下限の判定はいずれも倍精度の浮動小数点で行う。数値リテラルと各部分式の絶対値は100万以下とし、部分式の値が丸め後に非零なら絶対値が `1e-9` 以上、最終角度の絶対値は `32*pi` 以下とする。

v2 で検算する回路は256ステップ以内で、`qni check state` に渡す各 ket 表記は4,096バイト以内とする。

補助ビットと測定は使用しない。位相は上の定義で固定する。全 256 個の計算基底入力の出力を列とし、列間の相対位相を保ったまま、全体位相の補正なしで全行列要素を比較する。各複素振幅の実部と虚部について、それぞれの絶対誤差が 1e-8 以下であれば合格とする。
