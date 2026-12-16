---
id: harder-pilot6/conditional-action/one-stage/A07-01
title: 三つの分岐を持つ符号語
qubits: 6
available_gates:
  - S(target)
  - Ry(angle, target)
  - CRy(angle, control, target)
  - CNOT(control, target)
  - CZ(control, target)
allowed_commands:
  - qni add
grading_cases:
  - id: branch-00
    setup_commands:
      - 'qni state set "1.0000000000000000|000000>"'
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|000000>"
              amplitude: {real: 0.8164965809277260, imaginary: 0.0000000000000000}
            - basis: "|001010>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.4830458915396481}
            - basis: "|001101>"
              amplitude: {real: -0.3162277660168379, imaginary: 0.0000000000000000}
  - id: branch-01
    setup_commands:
      - 'qni state set "1.0000000000000000|010000>"'
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|010000>"
              amplitude: {real: 0.8801352863503081, imaginary: 0.0000000000000000}
            - basis: "|011010>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.3971817145901140}
            - basis: "|011101>"
              amplitude: {real: -0.2600164673945062, imaginary: 0.0000000000000000}
  - id: branch-10
    setup_commands:
      - 'qni state set "1.0000000000000000|100000>"'
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|100001>"
              amplitude: {real: 0.7038363410852941, imaginary: 0.0000000000000000}
            - basis: "|101011>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.5943316275257156}
            - basis: "|101100>"
              amplitude: {real: -0.3890813815775558, imaginary: 0.0000000000000000}
  - id: branch-11
    setup_commands:
      - 'qni state set "1.0000000000000000|110000>"'
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|110001>"
              amplitude: {real: -0.7843292788140939, imaginary: 0.0000000000000000}
            - basis: "|111011>"
              amplitude: {real: -0.0000000000000000, imaginary: -0.5190176371535695}
            - basis: "|111100>"
              amplitude: {real: 0.3397768013247652, imaginary: 0.0000000000000000}
---

# 三つの分岐を持つ符号語

入力空間は $a,b\in\{0,1\}$ に対する4状態 $|ab0000\rangle$ の複素線形包です。末尾の4本はすべて $|0\rangle$ で初期化します。$\oplus$ はビットの排他的論理和とします。

各入力について $\theta_{ab}=\arccos(1/3)+a\pi/9-b\pi/13$、$c_{ab}=\cos(\theta_{ab}/2)$、$s_{ab}=\sin(\theta_{ab}/2)$ とします。出力の最初の2ビットは $ab$ です。残り4ビットとのテンソル積を用いて、出力全体を次式で指定します。

$$
(-1)^{ab}|ab\rangle\otimes\left(
c_{ab}|0\,0\,0\,a\rangle
+i\,s_{ab}\sqrt{7/10}\,|1\,0\,1\,a\rangle
-s_{ab}\sqrt{3/10}\,|1\,1\,0\,(1\oplus a)\rangle
\right).
$$

ket のビット順は左から q0, …, q5。この 6 本だけを用い、指定した部分空間上で目標写像を線形に実現する回路を提出してください。部分空間の外での作用は任意です。

位相は式のとおりに固定します。各入力について全計算基底の振幅を照合し、実部と虚部それぞれの絶対誤差を 1e-8 以下とします。式に現れない成分の振幅は 0 です。

許可ゲートは `S(target)`, `Ry(angle, target)`, `CRy(angle, control, target)`, `CNOT(control, target)`, `CZ(control, target)` です。制御は 1 で有効です。一つのゲートに指定する線はすべて異なるものとします。測定は使えません。解答はトップレベルに `operations` 配列を持つ中立回路 JSON とし、実行順に各操作の `gate`、`targets` と、該当する場合の `controls`、`angle` を記入してください。

中立回路 JSON の `operations` に操作を実行順に並べる。使用できるゲートは上で指定したものとし、採点器で同じゲートに正規化される別名も使える。空の JSON キー名は使用できない。

角度はラジアン単位の文字列で指定する。変数のない実数式に、指数表記を使わない整数・有限小数、`pi` または `π`、`sqrt`、`asin`、`acos`、`atan`、括弧、四則演算、単項符号を使える。`pi_4` のような分母付き表記は `pi/4` と同じ。式には円周率またはいずれかの逆三角関数を含める。十進小数で指定する場合は、例えば `0.375+0*pi` と書ける。角度式の上限は4,096文字、構文木の256節点、深さ64。括弧と単項符号の入れ子も深さに含める。提出した式と、採点器が分母付き円周率を除算に展開し、括弧を補った後の式の両方にこの構文上限が適用される。数値の読み取り、途中の演算、上下限の判定はいずれも倍精度の浮動小数点で行う。数値リテラルと各部分式の絶対値は100万以下とし、部分式の値が丸め後に非零なら絶対値が `1e-9` 以上、最終角度の絶対値は `32*pi` 以下とする。

v2 で検算する回路は256ステップ以内で、`qni check state` に渡す各 ket 表記は4,096バイト以内とする。
