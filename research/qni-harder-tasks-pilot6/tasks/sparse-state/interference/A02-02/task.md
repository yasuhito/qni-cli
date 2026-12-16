---
id: harder-pilot6/sparse-state/interference/A02-02
title: 二つの標識位置の反対称振幅
qubits: 8
available_gates:
  - X(target)
  - CNOT(control, target)
  - MCX(controls, target)
  - Ry(angle, target)
  - CRy(angle, control, target)
  - Phase(angle, target)
  - ControlledPhase(angle, control, target)
  - SWAP(target1, target2)
allowed_commands:
  - qni add
grading_cases:
  - id: zero-input
    setup_commands:
      - 'qni state set "1.0000000000000000|00000000>"'
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00010010>"
              amplitude: {real: -0.0620173672946042, imaginary: 0.0000000000000000}
            - basis: "|00010100>"
              amplitude: {real: -0.1860521018838127, imaginary: 0.4341215710622296}
            - basis: "|00011000>"
              amplitude: {real: 0.2480694691784169, imaginary: 0.1240347345892085}
            - basis: "|00100001>"
              amplitude: {real: 0.0620173672946042, imaginary: 0.0000000000000000}
            - basis: "|00100100>"
              amplitude: {real: -0.2480694691784169, imaginary: 0.0000000000000000}
            - basis: "|00101000>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.1860521018838127}
            - basis: "|01000001>"
              amplitude: {real: 0.1860521018838127, imaginary: -0.4341215710622296}
            - basis: "|01000010>"
              amplitude: {real: 0.2480694691784169, imaginary: -0.0000000000000000}
            - basis: "|01001000>"
              amplitude: {real: 0.3100868364730212, imaginary: 0.0620173672946042}
            - basis: "|10000001>"
              amplitude: {real: -0.2480694691784169, imaginary: -0.1240347345892085}
            - basis: "|10000010>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.1860521018838127}
            - basis: "|10000100>"
              amplitude: {real: -0.3100868364730212, imaginary: -0.0620173672946042}
---

# 二つの標識位置の反対称振幅

幅は 8 量子ビットで、ket の桁は左端の q0 から右端の q7 まで番号順に並ぶ。指定入力は振幅 1 の `|00000000>` のみとする。

前半 4 ビットと後半 4 ビットに一つずつ標識を置く。\(e_j\) は左から位置 \(j\) だけが 1 の 4 ビット列で、位置は 0 から数える。\(|e_a e_b\rangle\) は両方をこの順に連結した 8 ビットの基底 ket を表す。\(i\) を虚数単位として、二つのベクトルを添字 0 から順に与える。

\[
u=(1,\ 2,\ 1+i,\ 2-i),\qquad
v=(2+i,\ -1+i,\ 1,\ 1-2i).
\]

出力は次の状態とする。各係数では通常の複素数の積を用いる。

\[
\frac{1}{\sqrt{260}}\sum_{a=0}^{3}\sum_{b=0}^{3}
  (u_a v_b-v_a u_b)\,|e_a e_b\rangle .
\]

式に現れない基底の振幅は 0 とする。全体位相も式の通りに固定する。採点ではすべての計算基底について複素振幅の実部と虚部を個別に比較し、各々の絶対誤差が `1e-8` 以下であることを求める。

## 許可する操作

`X(target)`、`CNOT(control, target)`、`MCX(controls, target)`、`Ry(angle, target)`、`CRy(angle, control, target)`、`Phase(angle, target)`、`ControlledPhase(angle, control, target)`、`SWAP(target1, target2)` を使用できる。制御はすべて値 1 を条件とし、各操作の対象と制御には相異なるビットを指定する。MCX の制御は 1 個以上とする。追加の量子ビットや測定は使用できない。Ry は \(e^{-i\theta Y/2}\)、Phase は \(\operatorname{diag}(1,e^{i\theta})\) で、制御版も同じ位相規約に従う。

中立回路 JSON の `operations` に操作を実行順に並べる。使用できるゲートは上で指定したものとし、採点器で同じゲートに正規化される別名も使える。空の JSON キー名は使用できない。

角度はラジアン単位の文字列で指定する。変数のない実数式に、指数表記を使わない整数・有限小数、`pi` または `π`、`sqrt`、`asin`、`acos`、`atan`、括弧、四則演算、単項符号を使える。`pi_4` のような分母付き表記は `pi/4` と同じ。式には円周率またはいずれかの逆三角関数を含める。十進小数で指定する場合は、例えば `0.375+0*pi` と書ける。角度式の上限は4,096文字、構文木の256節点、深さ64。括弧と単項符号の入れ子も深さに含める。提出した式と、採点器が分母付き円周率を除算に展開し、括弧を補った後の式の両方にこの構文上限が適用される。数値の読み取り、途中の演算、上下限の判定はいずれも倍精度の浮動小数点で行う。数値リテラルと各部分式の絶対値は100万以下とし、部分式の値が丸め後に非零なら絶対値が `1e-9` 以上、最終角度の絶対値は `32*pi` 以下とする。

v2 で検算する回路は256ステップ以内で、`qni check state` に渡す各 ket 表記は4,096バイト以内とする。
