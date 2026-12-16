---
id: harder-pilot6/block-unitary/interference/A06-01
title: もつれた方向に関する鏡映
qubits: 7
available_gates:
  - X(target)
  - Ry(angle, target)
  - Phase(angle, target)
  - CNOT(control, target)
  - CZ(control, target)
  - CRy(angle, control, target)
  - ControlledPhase(angle, control, target)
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
              - ["X", 1, "•", 1, 1, 1, 1]
              - ["X", 1, 1, 1, "•", 1, 1]
              - [1, "X", 1, "•", 1, 1, 1]
              - ["•", 1, 1, 1, 1, "Ry(-(2*(acos(5/13)-acos(3/5))))", 1]
              - [1, 1, 1, 1, 1, "Ry(-(2*acos(3/5)))", 1]
              - [1, 1, 1, 1, 1, "X", "•"]
              - [1, "•", 1, 1, 1, 1, "P(-(pi/2))"]
              - [1, 1, 1, 1, 1, 1, "P(-(pi/2))"]
              - [1, 1, 1, 1, 1, 1, "Ry(-(acos(1/3)))"]
              - [1, 1, 1, 1, 1, "X", 1]
              - [1, 1, 1, 1, 1, 1, "X"]
              - [1, 1, 1, 1, 1, "•", "Z"]
              - [1, 1, 1, 1, 1, 1, "X"]
              - [1, 1, 1, 1, 1, "X", 1]
              - [1, 1, 1, 1, 1, 1, "Ry(acos(1/3))"]
              - [1, 1, 1, 1, 1, 1, "P(pi/2)"]
              - [1, "•", 1, 1, 1, 1, "P(pi/2)"]
              - [1, 1, 1, 1, 1, "X", "•"]
              - [1, 1, 1, 1, 1, "Ry(2*acos(3/5))", 1]
              - ["•", 1, 1, 1, 1, "Ry(2*(acos(5/13)-acos(3/5)))", 1]
              - [1, "X", 1, "•", 1, 1, 1]
              - ["X", 1, 1, 1, "•", 1, 1]
              - ["X", 1, "•", 1, 1, 1, 1]
              - ["•", 1, 1, "P(pi/2)", 1, 1, 1]
---

# もつれた方向に関する鏡映

7 量子ビット q0 から q6 の全空間で、以下のユニタリ $U$ を実現する。ket の左端を q0 とし、左から順に $|abcde\,jk\rangle$ と書く。先頭 5 ビットを $s=abcde$ とする。目標出力は、任意の入力 $|\psi\rangle$ に対する $U|\psi\rangle$ である。

$p=a\oplus c\oplus e$、$r=b\oplus d$ とする（$\oplus$ は排他的論理和）。$(u_0,w_0)=(3/5,4/5)$、$(u_1,w_1)=(5/13,12/13)$ を使い、末尾 2 ビットの方向 $|v_s\rangle$ を次の成分で指定する。行と列の添字は 0 から始まる。

$$
 L_p=\begin{pmatrix}u_p&-w_p\\ w_p&u_p\end{pmatrix},
 \qquad
 \langle jk|v_s\rangle=(L_p)_{jk}
 \begin{cases}
 \sqrt{2/3} & k=0,\\
 i^{1+r}/\sqrt3 & k=1 .
 \end{cases}
$$

各 $s$ と任意の 2 ビット状態 $|z\rangle$ における出力を
$$
 U(|s\rangle\otimes|z\rangle)=
 i^{ad}|s\rangle\otimes
 \bigl(|z\rangle-2|v_s\rangle\langle v_s|z\rangle\bigr)
$$
とし、この式を入力全体に線形に拡張する。

使えるゲートは `X(target)`、`Ry(angle, target)`、`Phase(angle, target)`、`CNOT(control, target)`、`CZ(control, target)`、`CRy(angle, control, target)`、`ControlledPhase(angle, control, target)`。制御は指定した全制御ビットが 1 のときに働く。一つのゲートの引数で同じ線を重ねて指定しない。位相ゲートの対象への作用は $\operatorname{diag}(1,e^{i\theta})$ とする。回転はパウリ行列 $P$ に対する $R_P(\theta)=\exp(-i\theta P/2)$ の規約に従う。

中立回路 JSON の `operations` に操作を実行順に並べる。使用できるゲートは上で指定したものとし、採点器で同じゲートに正規化される別名も使える。空の JSON キー名は使用できない。

角度はラジアン単位の文字列で指定する。変数のない実数式に、指数表記を使わない整数・有限小数、`pi` または `π`、`sqrt`、`asin`、`acos`、`atan`、括弧、四則演算、単項符号を使える。`pi_4` のような分母付き表記は `pi/4` と同じ。式には円周率またはいずれかの逆三角関数を含める。十進小数で指定する場合は、例えば `0.375+0*pi` と書ける。角度式の上限は4,096文字、構文木の256節点、深さ64。括弧と単項符号の入れ子も深さに含める。提出した式と、採点器が分母付き円周率を除算に展開し、括弧を補った後の式の両方にこの構文上限が適用される。数値の読み取り、途中の演算、上下限の判定はいずれも倍精度の浮動小数点で行う。数値リテラルと各部分式の絶対値は100万以下とし、部分式の値が丸め後に非零なら絶対値が `1e-9` 以上、最終角度の絶対値は `32*pi` 以下とする。

v2 で検算する回路は256ステップ以内で、`qni check state` に渡す各 ket 表記は4,096バイト以内とする。

補助ビットと測定は使用しない。位相は上の定義で固定する。全 128 個の計算基底入力の出力を列とし、列間の相対位相を保ったまま、全体位相の補正なしで全行列要素を比較する。各複素振幅の実部と虚部について、それぞれの絶対誤差が 1e-8 以下であれば合格とする。
