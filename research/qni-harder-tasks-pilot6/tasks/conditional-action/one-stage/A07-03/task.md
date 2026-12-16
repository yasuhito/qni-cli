---
id: harder-pilot6/conditional-action/one-stage/A07-03
title: ベル基底から六ビット符号への等長写像
qubits: 6
available_gates:
  - H(target)
  - S(target)
  - Ry(angle, target)
  - CRy(angle, control, target)
  - CNOT(control, target)
  - CZ(control, target)
allowed_commands:
  - qni add
grading_cases:
  - id: bell-00
    setup_commands:
      - 'qni state set "0.7071067811865475|000000> + 0.7071067811865475|110000>"'
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|000000>"
              amplitude: {real: 0.2182178902359924, imaginary: 0.0000000000000000}
            - basis: "|011011>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.4879500364742667}
            - basis: "|101101>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.7071067811865476}
            - basis: "|110110>"
              amplitude: {real: 0.4629100498862758, imaginary: -0.0000000000000000}
  - id: bell-01
    setup_commands:
      - 'qni state set "0.7071067811865475|010000> + 0.7071067811865475|100000>"'
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|000000>"
              amplitude: {real: -0.7216878364870323, imaginary: -0.0000000000000000}
            - basis: "|011011>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.3227486121839514}
            - basis: "|101101>"
              amplitude: {real: -0.0000000000000000, imaginary: -0.3354101966249685}
            - basis: "|110110>"
              amplitude: {real: 0.5123475382979799, imaginary: -0.0000000000000000}
  - id: bell-10
    setup_commands:
      - 'qni state set "0.7071067811865475|000000> - 0.7071067811865475|110000>"'
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|000000>"
              amplitude: {real: -0.3450327796711771, imaginary: -0.0000000000000000}
            - basis: "|011011>"
              amplitude: {real: -0.0000000000000000, imaginary: -0.7715167498104596}
            - basis: "|101101>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.4472135954999580}
            - basis: "|110110>"
              amplitude: {real: 0.2927700218845600, imaginary: -0.0000000000000000}
  - id: bell-11
    setup_commands:
      - 'qni state set "0.7071067811865475|010000> - 0.7071067811865475|100000>"'
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|000000>"
              amplitude: {real: 0.5590169943749475, imaginary: 0.0000000000000000}
            - basis: "|011011>"
              amplitude: {real: -0.0000000000000000, imaginary: -0.2500000000000000}
            - basis: "|101101>"
              amplitude: {real: -0.0000000000000000, imaginary: -0.4330127018922194}
            - basis: "|110110>"
              amplitude: {real: 0.6614378277661477, imaginary: -0.0000000000000000}
---

# ベル基底から六ビット符号への等長写像

$a,b\in\{0,1\}$ とし、入力の正規直交基底を次の4状態とします。$\oplus$ は排他的論理和です。

$$
|B_{ab}\rangle=\frac{|0\,b\rangle+(-1)^a|1\,(1\oplus b)\rangle}{\sqrt{2}}\otimes|0000\rangle .
$$

入力空間はこれらの複素線形包で、q2 から q5 は $|0000\rangle$ で初期化します。出力を記述するため、実行列 $F(t)$ と6ビットの符号語 $C(u,v)$ を定義します。

$$
F(t)=\begin{pmatrix}\sqrt{t}&-\sqrt{1-t}\\ \sqrt{1-t}&\sqrt{t}\end{pmatrix},
\qquad C(u,v)=(u,v,u\oplus v,u,v,u\oplus v).
$$

行番号と列番号はともに0から始めます。$(p_0,p_1)=(2/7,5/8)$、$(s_0,s_1)=(1/6,7/10)$ として、各基底入力に要求する出力は

$$
V|B_{ab}\rangle=\sum_{u,v\in\{0,1\}}
 i^{u+v}(-1)^{uv} F(p_b)_{u,a}\,F(s_u)_{v,b}\,|C(u,v)\rangle
$$

です。各平方根には正の値を用います。

ket のビット順は左から q0, …, q5。この 6 本だけを用い、指定した部分空間上で目標写像を線形に実現する回路を提出してください。部分空間の外での作用は任意です。

位相は式のとおりに固定します。各入力について全計算基底の振幅を照合し、実部と虚部それぞれの絶対誤差を 1e-8 以下とします。式に現れない成分の振幅は 0 です。

許可ゲートは `H(target)`, `S(target)`, `Ry(angle, target)`, `CRy(angle, control, target)`, `CNOT(control, target)`, `CZ(control, target)` です。制御は 1 で有効です。一つのゲートに指定する線はすべて異なるものとします。測定は使えません。解答はトップレベルに `operations` 配列を持つ中立回路 JSON とし、実行順に各操作の `gate`、`targets` と、該当する場合の `controls`、`angle` を記入してください。

中立回路 JSON の `operations` に操作を実行順に並べる。使用できるゲートは上で指定したものとし、採点器で同じゲートに正規化される別名も使える。空の JSON キー名は使用できない。

角度はラジアン単位の文字列で指定する。変数のない実数式に、指数表記を使わない整数・有限小数、`pi` または `π`、`sqrt`、`asin`、`acos`、`atan`、括弧、四則演算、単項符号を使える。`pi_4` のような分母付き表記は `pi/4` と同じ。式には円周率またはいずれかの逆三角関数を含める。十進小数で指定する場合は、例えば `0.375+0*pi` と書ける。角度式の上限は4,096文字、構文木の256節点、深さ64。括弧と単項符号の入れ子も深さに含める。提出した式と、採点器が分母付き円周率を除算に展開し、括弧を補った後の式の両方にこの構文上限が適用される。数値の読み取り、途中の演算、上下限の判定はいずれも倍精度の浮動小数点で行う。数値リテラルと各部分式の絶対値は100万以下とし、部分式の値が丸め後に非零なら絶対値が `1e-9` 以上、最終角度の絶対値は `32*pi` 以下とする。

v2 で検算する回路は256ステップ以内で、`qni check state` に渡す各 ket 表記は4,096バイト以内とする。
