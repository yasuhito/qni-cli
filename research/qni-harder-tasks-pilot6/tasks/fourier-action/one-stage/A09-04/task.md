---
id: harder-pilot6/fourier-action/one-stage/A09-04
title: 六つの位置における二粒子の離散正弦変換
qubits: 6
available_gates:
  - CNOT(control, target)
  - CRy(angle, control, target)
  - S(target)
  - Z(target)
  - CZ(control, target)
allowed_commands:
  - qni add
grading_cases:
  - id: input-110000
    setup_commands:
      - qni state set "1.0000000000000000|110000>"
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|000011>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.0537871711630381}
            - basis: "|000101>"
              amplitude: {real: -0.1639926388028409, imaginary: 0.0000000000000000}
            - basis: "|000110>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.1746458477080449}
            - basis: "|001001>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.2715669811289171}
            - basis: "|001010>"
              amplitude: {real: 0.3684881145497892, imaginary: 0.0000000000000000}
            - basis: "|001100>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.2417173530900137}
            - basis: "|010001>"
              amplitude: {real: 0.2955045242530518, imaginary: 0.0000000000000000}
            - basis: "|010010>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.4355596199317580}
            - basis: "|010100>"
              amplitude: {real: -0.3684881145497891, imaginary: 0.0000000000000000}
            - basis: "|011000>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.1746458477080449}
            - basis: "|100001>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.1938422668417443}
            - basis: "|100010>"
              amplitude: {real: -0.2955045242530518, imaginary: 0.0000000000000000}
            - basis: "|100100>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.2715669811289170}
            - basis: "|101000>"
              amplitude: {real: 0.1639926388028409, imaginary: 0.0000000000000000}
            - basis: "|110000>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.0537871711630380}
  - id: input-010010
    setup_commands:
      - qni state set "1.0000000000000000|010010>"
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|000011>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.4355596199317576}
            - basis: "|000110>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.2417173530900138}
            - basis: "|001001>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.1938422668417439}
            - basis: "|001100>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.1075743423260761}
            - basis: "|010010>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.5431339622578342}
            - basis: "|011000>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.2417173530900135}
            - basis: "|100001>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.3492916954160896}
            - basis: "|100100>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.1938422668417443}
            - basis: "|110000>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.4355596199317580}
  - id: input-001001
    setup_commands:
      - qni state set "1.0000000000000000|001001>"
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|000011>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.2715669811289165}
            - basis: "|000101>"
              amplitude: {real: 0.3684881145497890, imaginary: 0.0000000000000000}
            - basis: "|000110>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.0537871711630381}
            - basis: "|001001>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.1746458477080452}
            - basis: "|001010>"
              amplitude: {real: 0.2955045242530512, imaginary: 0.0000000000000000}
            - basis: "|001100>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.4355596199317580}
            - basis: "|010001>"
              amplitude: {real: -0.1639926388028410, imaginary: 0.0000000000000000}
            - basis: "|010010>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.1938422668417439}
            - basis: "|010100>"
              amplitude: {real: -0.2955045242530518, imaginary: 0.0000000000000000}
            - basis: "|011000>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.0537871711630380}
            - basis: "|100001>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.2417173530900136}
            - basis: "|100010>"
              amplitude: {real: 0.1639926388028407, imaginary: 0.0000000000000000}
            - basis: "|100100>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.1746458477080448}
            - basis: "|101000>"
              amplitude: {real: -0.3684881145497892, imaginary: 0.0000000000000000}
            - basis: "|110000>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.2715669811289171}
---

# 六つの位置における二粒子の離散正弦変換

6 量子ビットを用いる。ケットは左から q0, …, q5 の順に読む。追加の量子ビットは使わない。

$0\le a<b\le5$ に対し、$|a,b\rangle_{\rm occ}$ を、番号 $a,b$ の線だけが 1 である 6 ビット計算基底ケットとする。例えば $|0,1\rangle_{\rm occ}=|110000\rangle$ である。入力部分空間を $|0,1\rangle_{\rm occ},|1,4\rangle_{\rm occ},|2,5\rangle_{\rm occ}$ の張る空間とする。

端点の外側で消える六点の正弦波を用い、二粒子の出力振幅を定める。行は出力位置、列は入力位置を表す。

$$
D_{ra}=\sqrt{\frac{2}{7}}\sin\!\left(\frac{\pi(r+1)(a+1)}{7}\right),
\qquad 0\le r,a\le5.
$$

指定した各入力を次の状態に写す回路を合成せよ。位置の対は常に小さい順に書き、$i^2=-1$ とする。

$$
|a,b\rangle_{\rm occ}\ \longmapsto
\sum_{0\le r<s\le5} i^{r+s}
\big(D_{ra}D_{sb}-D_{rb}D_{sa}\big)\,|r,s\rangle_{\rm occ}.
$$

部分空間上の任意の重ね合わせには、指定した作用を線形に拡張する。部分空間の外での作用は自由とする。式に現れない計算基底の出力振幅はゼロとする。全体位相も式のとおりに固定する。各指定入力について全計算基底の振幅を照合し、実部と虚部それぞれの絶対誤差がともに 1e-8 以下であれば一致とする。

許可ゲートは `CNOT(control, target)`、`CRy(angle, control, target)`、`S(target)`、`Z(target)`、`CZ(control, target)`。制御はすべて正制御で、各操作の線番号は互いに異なるものとする。測定は使えない。

中立回路 JSON の `operations` に操作を実行順に並べる。使用できるゲートは上で指定したものとし、採点器で同じゲートに正規化される別名も使える。空の JSON キー名は使用できない。

角度はラジアン単位の文字列で指定する。変数のない実数式に、指数表記を使わない整数・有限小数、`pi` または `π`、`sqrt`、`asin`、`acos`、`atan`、括弧、四則演算、単項符号を使える。`pi_4` のような分母付き表記は `pi/4` と同じ。式には円周率またはいずれかの逆三角関数を含める。十進小数で指定する場合は、例えば `0.375+0*pi` と書ける。角度式の上限は4,096文字、構文木の256節点、深さ64。括弧と単項符号の入れ子も深さに含める。提出した式と、採点器が分母付き円周率を除算に展開し、括弧を補った後の式の両方にこの構文上限が適用される。数値の読み取り、途中の演算、上下限の判定はいずれも倍精度の浮動小数点で行う。数値リテラルと各部分式の絶対値は100万以下とし、部分式の値が丸め後に非零なら絶対値が `1e-9` 以上、最終角度の絶対値は `32*pi` 以下とする。

v2 で検算する回路は256ステップ以内で、`qni check state` に渡す各 ket 表記は4,096バイト以内とする。
