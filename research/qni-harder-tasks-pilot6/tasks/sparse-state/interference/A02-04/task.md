---
id: harder-pilot6/sparse-state/interference/A02-04
title: 格子路の山頂が決める振幅
qubits: 8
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
      - 'qni state set "1.0000000000000000|00000000>"'
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|10101100>"
              amplitude: {real: -0.1252448582170299, imaginary: 0.0000000000000000}
            - basis: "|10110010>"
              amplitude: {real: -0.0626224291085150, imaginary: 0.1252448582170299}
            - basis: "|10110100>"
              amplitude: {real: -0.1565560727712874, imaginary: 0.0939336436627724}
            - basis: "|10111000>"
              amplitude: {real: -0.0626224291085150, imaginary: 0.3131121455425748}
            - basis: "|11001010>"
              amplitude: {real: 0.0626224291085150, imaginary: 0.0626224291085150}
            - basis: "|11001100>"
              amplitude: {real: 0.0626224291085150, imaginary: 0.1878672873255449}
            - basis: "|11010010>"
              amplitude: {real: 0.0313112145542575, imaginary: 0.1565560727712874}
            - basis: "|11010100>"
              amplitude: {real: -0.0626224291085150, imaginary: 0.1252448582170299}
            - basis: "|11011000>"
              amplitude: {real: 0.0313112145542575, imaginary: 0.3444233600968322}
            - basis: "|11100010>"
              amplitude: {real: 0.2504897164340598, imaginary: 0.1252448582170299}
            - basis: "|11100100>"
              amplitude: {real: 0.2191785018798023, imaginary: 0.2191785018798023}
            - basis: "|11101000>"
              amplitude: {real: 0.1878672873255449, imaginary: 0.3757345746510897}
            - basis: "|11110000>"
              amplitude: {real: 0.5009794328681196, imaginary: 0.1252448582170299}
---

# 格子路の山頂が決める振幅

幅は 8 量子ビットで、ket の桁は左端の q0 から右端の q7 まで番号順に並ぶ。指定入力は振幅 1 の `|00000000>` のみとする。

8 ビット列 \(x\) を左から読んで、高さ 0 から始まる格子路を描く。1 は高さを 1 増やし、0 は高さを 1 減らす。途中の高さが常に 0 以上で、最後に高さ 0 に戻るビット列の集合を \(D\) とする。

連続する 2 ビットが 10 のとき、その 1 を読んだ直後の点を山頂と呼ぶ。\(x\in D\) の山頂の高さを左から \(h_1,\ldots,h_{m(x)}\) とする。\(i\) を虚数単位として、出力を次の状態にせよ。

\[
\frac{1}{\sqrt{1020}}\sum_{x\in D}
 \left(\sum_{r=1}^{m(x)} i^{r-1}h_r(h_r+i)\right)|x\rangle .
\]

式に現れない基底の振幅は 0 とする。全体位相も式の通りに固定する。採点ではすべての計算基底について複素振幅の実部と虚部を個別に比較し、各々の絶対誤差が `1e-8` 以下であることを求める。

## 許可する操作

`X(target)`、`CNOT(control, target)`、`MCX(controls, target)`、`Ry(angle, target)`、`CRy(angle, control, target)`、`Phase(angle, target)`、`ControlledPhase(angle, control, target)` を使用できる。制御はすべて値 1 を条件とし、各操作の対象と制御には相異なるビットを指定する。MCX の制御は 1 個以上とする。追加の量子ビットや測定は使用できない。Ry は \(e^{-i\theta Y/2}\)、Phase は \(\operatorname{diag}(1,e^{i\theta})\) で、制御版も同じ位相規約に従う。

中立回路 JSON の `operations` に操作を実行順に並べる。使用できるゲートは上で指定したものとし、採点器で同じゲートに正規化される別名も使える。空の JSON キー名は使用できない。

角度はラジアン単位の文字列で指定する。変数のない実数式に、指数表記を使わない整数・有限小数、`pi` または `π`、`sqrt`、`asin`、`acos`、`atan`、括弧、四則演算、単項符号を使える。`pi_4` のような分母付き表記は `pi/4` と同じ。式には円周率またはいずれかの逆三角関数を含める。十進小数で指定する場合は、例えば `0.375+0*pi` と書ける。角度式の上限は4,096文字、構文木の256節点、深さ64。括弧と単項符号の入れ子も深さに含める。提出した式と、採点器が分母付き円周率を除算に展開し、括弧を補った後の式の両方にこの構文上限が適用される。数値の読み取り、途中の演算、上下限の判定はいずれも倍精度の浮動小数点で行う。数値リテラルと各部分式の絶対値は100万以下とし、部分式の値が丸め後に非零なら絶対値が `1e-9` 以上、最終角度の絶対値は `32*pi` 以下とする。

v2 で検算する回路は256ステップ以内で、`qni check state` に渡す各 ket 表記は4,096バイト以内とする。
