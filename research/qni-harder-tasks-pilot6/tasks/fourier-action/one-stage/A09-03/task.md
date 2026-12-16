---
id: harder-pilot6/fourier-action/one-stage/A09-03
title: 二つの四点環を歩く振幅と和の座標
qubits: 6
available_gates:
  - Rx(angle, target)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
allowed_commands:
  - qni add
grading_cases:
  - id: input-000100
    setup_commands:
      - qni state set "1.0000000000000000|000100>"
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|000000>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.3055050463303893}
            - basis: "|000101>"
              amplitude: {real: 0.4666666666666666, imaginary: 0.0000000000000000}
            - basis: "|001010>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.3055050463303893}
            - basis: "|001111>"
              amplitude: {real: -0.2000000000000000, imaginary: 0.0000000000000000}
            - basis: "|010001>"
              amplitude: {real: -0.2160246899469287, imaginary: 0.0000000000000000}
            - basis: "|010110>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.3299831645537222}
            - basis: "|011011>"
              amplitude: {real: -0.2160246899469287, imaginary: 0.0000000000000000}
            - basis: "|011100>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.1414213562373095}
            - basis: "|100010>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.1527525231651947}
            - basis: "|100111>"
              amplitude: {real: -0.2333333333333333, imaginary: 0.0000000000000000}
            - basis: "|101000>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.1527525231651947}
            - basis: "|101101>"
              amplitude: {real: 0.1000000000000000, imaginary: 0.0000000000000000}
            - basis: "|110011>"
              amplitude: {real: -0.2160246899469287, imaginary: 0.0000000000000000}
            - basis: "|110100>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.3299831645537222}
            - basis: "|111001>"
              amplitude: {real: -0.2160246899469287, imaginary: 0.0000000000000000}
            - basis: "|111110>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.1414213562373095}
  - id: input-101100
    setup_commands:
      - qni state set "1.0000000000000000|101100>"
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|000000>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.1527525231651947}
            - basis: "|000101>"
              amplitude: {real: 0.1000000000000000, imaginary: 0.0000000000000000}
            - basis: "|001010>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.1527525231651947}
            - basis: "|001111>"
              amplitude: {real: -0.2333333333333333, imaginary: 0.0000000000000000}
            - basis: "|010001>"
              amplitude: {real: -0.2160246899469287, imaginary: 0.0000000000000000}
            - basis: "|010110>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.1414213562373095}
            - basis: "|011011>"
              amplitude: {real: -0.2160246899469287, imaginary: 0.0000000000000000}
            - basis: "|011100>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.3299831645537222}
            - basis: "|100010>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.3055050463303893}
            - basis: "|100111>"
              amplitude: {real: -0.2000000000000000, imaginary: 0.0000000000000000}
            - basis: "|101000>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.3055050463303893}
            - basis: "|101101>"
              amplitude: {real: 0.4666666666666666, imaginary: 0.0000000000000000}
            - basis: "|110011>"
              amplitude: {real: -0.2160246899469287, imaginary: 0.0000000000000000}
            - basis: "|110100>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.1414213562373095}
            - basis: "|111001>"
              amplitude: {real: -0.2160246899469287, imaginary: 0.0000000000000000}
            - basis: "|111110>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.3299831645537222}
  - id: input-011000
    setup_commands:
      - qni state set "1.0000000000000000|011000>"
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|000000>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.1414213562373095}
            - basis: "|000101>"
              amplitude: {real: -0.2160246899469287, imaginary: 0.0000000000000000}
            - basis: "|001010>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.3299831645537222}
            - basis: "|001111>"
              amplitude: {real: -0.2160246899469287, imaginary: 0.0000000000000000}
            - basis: "|010001>"
              amplitude: {real: -0.2000000000000000, imaginary: 0.0000000000000000}
            - basis: "|010110>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.3055050463303893}
            - basis: "|011011>"
              amplitude: {real: 0.4666666666666666, imaginary: 0.0000000000000000}
            - basis: "|011100>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.3055050463303893}
            - basis: "|100010>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.1414213562373095}
            - basis: "|100111>"
              amplitude: {real: -0.2160246899469287, imaginary: 0.0000000000000000}
            - basis: "|101000>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.3299831645537222}
            - basis: "|101101>"
              amplitude: {real: -0.2160246899469287, imaginary: 0.0000000000000000}
            - basis: "|110011>"
              amplitude: {real: 0.1000000000000000, imaginary: 0.0000000000000000}
            - basis: "|110100>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.1527525231651947}
            - basis: "|111001>"
              amplitude: {real: -0.2333333333333333, imaginary: 0.0000000000000000}
            - basis: "|111110>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.1527525231651947}
---

# 二つの四点環を歩く振幅と和の座標

6 量子ビットを用いる。ケットは左から q0, …, q5 の順に読む。追加の量子ビットは使わない。

2 ビットを上位ビットから読み、$[r]_2$ で $r\bmod 4$ の 2 ビット表記を表す。入力部分空間は $|[a]_2\,[b]_2\,00\rangle$ のうち $(a,b)=(0,1),(2,3),(1,2)$ に対応する三つのケットが張る空間である。

四点環の変位 $d$ に対し、重み $K_t(d)$ を次のフーリエ和で定める。$i^2=-1$、$\alpha=\arccos(1/3)$、$\beta=\arccos(2/5)$ とする。

$$
K_t(d)=\frac14\sum_{r=0}^3 i^{rd}\exp\!\left(-it\cos\frac{\pi r}{2}\right).
$$

二つの環で到達した座標を $u,v$ とし、最後の 2 ビットにその和を記録する。各指定入力に対して次の出力を与える回路を合成せよ。

$$
|[a]_2\,[b]_2\,00\rangle\ \longmapsto
\sum_{u,v=0}^3 K_\alpha(u-a)K_\beta(v-b)
\big|[u]_2\,[v]_2\,[u+v]_2\big\rangle .
$$

部分空間上の任意の重ね合わせには、指定した作用を線形に拡張する。部分空間の外での作用は自由とする。式に現れない計算基底の出力振幅はゼロとする。全体位相も式のとおりに固定する。各指定入力について全計算基底の振幅を照合し、実部と虚部それぞれの絶対誤差がともに 1e-8 以下であれば一致とする。

許可ゲートは `Rx(angle, target)`、`CNOT(control, target)`、`Toffoli(control1, control2, target)`。制御はすべて正制御で、各操作の線番号は互いに異なるものとする。測定は使えない。

中立回路 JSON の `operations` に操作を実行順に並べる。使用できるゲートは上で指定したものとし、採点器で同じゲートに正規化される別名も使える。空の JSON キー名は使用できない。

角度はラジアン単位の文字列で指定する。変数のない実数式に、指数表記を使わない整数・有限小数、`pi` または `π`、`sqrt`、`asin`、`acos`、`atan`、括弧、四則演算、単項符号を使える。`pi_4` のような分母付き表記は `pi/4` と同じ。式には円周率またはいずれかの逆三角関数を含める。十進小数で指定する場合は、例えば `0.375+0*pi` と書ける。角度式の上限は4,096文字、構文木の256節点、深さ64。括弧と単項符号の入れ子も深さに含める。提出した式と、採点器が分母付き円周率を除算に展開し、括弧を補った後の式の両方にこの構文上限が適用される。数値の読み取り、途中の演算、上下限の判定はいずれも倍精度の浮動小数点で行う。数値リテラルと各部分式の絶対値は100万以下とし、部分式の値が丸め後に非零なら絶対値が `1e-9` 以上、最終角度の絶対値は `32*pi` 以下とする。

v2 で検算する回路は256ステップ以内で、`qni check state` に渡す各 ket 表記は4,096バイト以内とする。
