---
id: harder-pilot6/fourier-action/one-stage/A09-01
title: 隣接番地に記録する八点定在波
qubits: 6
available_gates:
  - H(target)
  - X(target)
  - Rz(angle, target)
  - ControlledPhase(angle, control, target)
  - SWAP(target1, target2)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
allowed_commands:
  - qni add
grading_cases:
  - id: input-000000
    setup_commands:
      - qni state set "1.0000000000000000|000000>"
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|000001>"
              amplitude: {real: 0.1666666666666666, imaginary: 0.0000000000000000}
            - basis: "|001010>"
              amplitude: {real: -0.2154822031355754, imaginary: 0.0000000000000000}
            - basis: "|010011>"
              amplitude: {real: -0.4714045207910317, imaginary: 0.0000000000000000}
            - basis: "|011100>"
              amplitude: {real: -0.4511844635310913, imaginary: 0.0000000000000000}
            - basis: "|100101>"
              amplitude: {real: -0.1666666666666667, imaginary: 0.0000000000000000}
            - basis: "|101110>"
              amplitude: {real: 0.2154822031355754, imaginary: 0.0000000000000000}
            - basis: "|110111>"
              amplitude: {real: 0.4714045207910317, imaginary: 0.0000000000000000}
            - basis: "|111000>"
              amplitude: {real: 0.4511844635310913, imaginary: 0.0000000000000000}
  - id: input-100000
    setup_commands:
      - qni state set "1.0000000000000000|100000>"
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|000001>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.4714045207910317}
            - basis: "|001010>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.4511844635310913}
            - basis: "|010011>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.1666666666666667}
            - basis: "|011100>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.2154822031355754}
            - basis: "|100101>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.4714045207910317}
            - basis: "|101110>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.4511844635310913}
            - basis: "|110111>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.1666666666666667}
            - basis: "|111000>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.2154822031355753}
---

# 隣接番地に記録する八点定在波

6 量子ビットを用いる。ケットは左から q0, …, q5 の順に読む。追加の量子ビットは使わない。

入力部分空間は $|b00000\rangle$（$b=0,1$）が張る空間である。$[k]_3$ を整数 $k$ の下位 3 ビットの二進表記（最上位ビットが左）とする。出力には八点環の番地 $k$ と、その次の番地をこの順に記録する。

$\theta=\arccos(1/3)$、$f_0(t)=\cos t$、$f_1(t)=\sin t$ とする。各入力に対して、次の定在波を出力する回路を合成せよ。ここで $i^2=-1$ とする。

$$
|b00000\rangle\ \longmapsto
\frac{i^b}{2}\sum_{k=0}^{7} f_b\!\left(\theta+\frac{\pi k}{4}\right)
\big|[k]_3\,[k+1]_3\big\rangle .
$$

部分空間上の任意の重ね合わせには、指定した作用を線形に拡張する。部分空間の外での作用は自由とする。式に現れない計算基底の出力振幅はゼロとする。全体位相も式のとおりに固定する。各指定入力について全計算基底の振幅を照合し、実部と虚部それぞれの絶対誤差がともに 1e-8 以下であれば一致とする。

許可ゲートは `H(target)`、`X(target)`、`Rz(angle, target)`、`ControlledPhase(angle, control, target)`、`SWAP(target1, target2)`、`CNOT(control, target)`、`Toffoli(control1, control2, target)`。制御はすべて正制御で、各操作の線番号は互いに異なるものとする。測定は使えない。

中立回路 JSON の `operations` に操作を実行順に並べる。使用できるゲートは上で指定したものとし、採点器で同じゲートに正規化される別名も使える。空の JSON キー名は使用できない。

角度はラジアン単位の文字列で指定する。変数のない実数式に、指数表記を使わない整数・有限小数、`pi` または `π`、`sqrt`、`asin`、`acos`、`atan`、括弧、四則演算、単項符号を使える。`pi_4` のような分母付き表記は `pi/4` と同じ。式には円周率またはいずれかの逆三角関数を含める。十進小数で指定する場合は、例えば `0.375+0*pi` と書ける。角度式の上限は4,096文字、構文木の256節点、深さ64。括弧と単項符号の入れ子も深さに含める。提出した式と、採点器が分母付き円周率を除算に展開し、括弧を補った後の式の両方にこの構文上限が適用される。数値の読み取り、途中の演算、上下限の判定はいずれも倍精度の浮動小数点で行う。数値リテラルと各部分式の絶対値は100万以下とし、部分式の値が丸め後に非零なら絶対値が `1e-9` 以上、最終角度の絶対値は `32*pi` 以下とする。

v2 で検算する回路は256ステップ以内で、`qni check state` に渡す各 ket 表記は4,096バイト以内とする。
