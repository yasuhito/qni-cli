---
id: harder-pilot6/sparse-state/interference/A02-03
title: パリティ符号上の符号和
qubits: 7
available_gates:
  - X(target)
  - CNOT(control, target)
  - MCX(controls, target)
  - Ry(angle, target)
  - CRy(angle, control, target)
  - Phase(angle, target)
  - ControlledPhase(angle, control, target)
allowed_commands:
  - qni add
grading_cases:
  - id: zero-input
    setup_commands:
      - 'qni state set "1.0000000000000000|0000000>"'
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000000>"
              amplitude: {real: 0.2886751345948129, imaginary: 0.2886751345948129}
            - basis: "|0001111>"
              amplitude: {real: 0.2886751345948129, imaginary: 0.0000000000000000}
            - basis: "|0010011>"
              amplitude: {real: 0.1443375672974065, imaginary: 0.2886751345948129}
            - basis: "|0011100>"
              amplitude: {real: 0.1443375672974065, imaginary: 0.0000000000000000}
            - basis: "|0100101>"
              amplitude: {real: 0.1443375672974065, imaginary: 0.0000000000000000}
            - basis: "|0101010>"
              amplitude: {real: 0.1443375672974065, imaginary: 0.2886751345948129}
            - basis: "|0111001>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.2886751345948129}
            - basis: "|1000110>"
              amplitude: {real: 0.2886751345948129, imaginary: 0.1443375672974065}
            - basis: "|1001001>"
              amplitude: {real: 0.2886751345948129, imaginary: -0.1443375672974065}
            - basis: "|1010101>"
              amplitude: {real: 0.1443375672974065, imaginary: 0.1443375672974065}
            - basis: "|1011010>"
              amplitude: {real: 0.1443375672974065, imaginary: -0.1443375672974065}
            - basis: "|1100011>"
              amplitude: {real: 0.1443375672974065, imaginary: -0.1443375672974065}
            - basis: "|1101100>"
              amplitude: {real: 0.1443375672974065, imaginary: 0.1443375672974065}
            - basis: "|1110000>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.1443375672974065}
            - basis: "|1111111>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.1443375672974065}
---

# パリティ符号上の符号和

幅は 7 量子ビットで、ket の桁は左端の q0 から右端の q6 まで番号順に並ぶ。指定入力は振幅 1 の `|0000000>` のみとする。

\(a,b,c,d\) はそれぞれ 0 または 1 とし、\(\oplus\) は排他的論理和を表す。基底を指定するビット列 \(B\) と、複素数 \(F\) を次で定める。\(i\) は虚数単位である。

\[
\begin{aligned}
 B(a,b,c,d)&=(a,b,c,d,\ a\oplus b\oplus d,\ a\oplus c\oplus d,\ b\oplus c\oplus d),\\
 F(a,b,c,d)&=2+(-1)^b+(-1)^c
       +i\bigl(1+(-1)^a+2(-1)^{b+d}\bigr).
\end{aligned}
\]

出力は、符号語 \(B\) ごとに次の振幅を持つ状態とする。

\[
\frac{1}{\sqrt{192}}\sum_{(a,b,c,d)\in\{0,1\}^4}
 F(a,b,c,d)\,|B(a,b,c,d)\rangle .
\]

式に現れない基底の振幅は 0 とする。全体位相も式の通りに固定する。採点ではすべての計算基底について複素振幅の実部と虚部を個別に比較し、各々の絶対誤差が `1e-8` 以下であることを求める。

## 許可する操作

`X(target)`、`CNOT(control, target)`、`MCX(controls, target)`、`Ry(angle, target)`、`CRy(angle, control, target)`、`Phase(angle, target)`、`ControlledPhase(angle, control, target)` を使用できる。制御はすべて値 1 を条件とし、各操作の対象と制御には相異なるビットを指定する。MCX の制御は 1 個以上とする。追加の量子ビットや測定は使用できない。Ry は \(e^{-i\theta Y/2}\)、Phase は \(\operatorname{diag}(1,e^{i\theta})\) で、制御版も同じ位相規約に従う。

中立回路 JSON の `operations` に操作を実行順に並べる。使用できるゲートは上で指定したものとし、採点器で同じゲートに正規化される別名も使える。空の JSON キー名は使用できない。

角度はラジアン単位の文字列で指定する。変数のない実数式に、指数表記を使わない整数・有限小数、`pi` または `π`、`sqrt`、`asin`、`acos`、`atan`、括弧、四則演算、単項符号を使える。`pi_4` のような分母付き表記は `pi/4` と同じ。式には円周率またはいずれかの逆三角関数を含める。十進小数で指定する場合は、例えば `0.375+0*pi` と書ける。角度式の上限は4,096文字、構文木の256節点、深さ64。括弧と単項符号の入れ子も深さに含める。提出した式と、採点器が分母付き円周率を除算に展開し、括弧を補った後の式の両方にこの構文上限が適用される。数値の読み取り、途中の演算、上下限の判定はいずれも倍精度の浮動小数点で行う。数値リテラルと各部分式の絶対値は100万以下とし、部分式の値が丸め後に非零なら絶対値が `1e-9` 以上、最終角度の絶対値は `32*pi` 以下とする。

v2 で検算する回路は256ステップ以内で、`qni check state` に渡す各 ket 表記は4,096バイト以内とする。
