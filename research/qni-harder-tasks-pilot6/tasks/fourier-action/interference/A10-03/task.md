---
id: harder-pilot6/fourier-action/interference/A10-03
title: 一励起空間におけるウォルシュ重み付き反射
qubits: 8
available_gates:
  - Z(target)
  - CNOT(control, target)
  - CRy(angle, control, target)
  - Phase(angle, target)
allowed_commands:
  - qni add
grading_cases:
  - id: input-10000000
    setup_commands:
      - "qni state set 1.000000000000000|10000000>"
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00000001>"
              amplitude: {real: 0.000000000000000, imaginary: -0.637681159420290}
            - basis: "|00000010>"
              amplitude: {real: -0.079710144927536, imaginary: 0.000000000000000}
            - basis: "|00000100>"
              amplitude: {real: 0.000000000000000, imaginary: 0.159420289855072}
            - basis: "|00001000>"
              amplitude: {real: 0.398550724637681, imaginary: 0.000000000000000}
            - basis: "|00010000>"
              amplitude: {real: 0.000000000000000, imaginary: -0.318840579710145}
            - basis: "|00100000>"
              amplitude: {real: 0.239130434782609, imaginary: 0.000000000000000}
            - basis: "|01000000>"
              amplitude: {real: 0.000000000000000, imaginary: -0.478260869565217}
            - basis: "|10000000>"
              amplitude: {real: 0.123188405797101, imaginary: 0.000000000000000}
  - id: input-01000000
    setup_commands:
      - "qni state set 1.000000000000000|01000000>"
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00000001>"
              amplitude: {real: -0.347826086956522, imaginary: 0.000000000000000}
            - basis: "|00000010>"
              amplitude: {real: 0.000000000000000, imaginary: 0.043478260869565}
            - basis: "|00000100>"
              amplitude: {real: 0.086956521739130, imaginary: 0.000000000000000}
            - basis: "|00001000>"
              amplitude: {real: 0.000000000000000, imaginary: -0.217391304347826}
            - basis: "|00010000>"
              amplitude: {real: -0.173913043478261, imaginary: 0.000000000000000}
            - basis: "|00100000>"
              amplitude: {real: 0.000000000000000, imaginary: -0.130434782608696}
            - basis: "|01000000>"
              amplitude: {real: 0.739130434782609, imaginary: 0.000000000000000}
            - basis: "|10000000>"
              amplitude: {real: 0.000000000000000, imaginary: 0.478260869565217}
  - id: input-00100000
    setup_commands:
      - "qni state set 1.000000000000000|00100000>"
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00000001>"
              amplitude: {real: 0.000000000000000, imaginary: 0.173913043478261}
            - basis: "|00000010>"
              amplitude: {real: 0.021739130434783, imaginary: 0.000000000000000}
            - basis: "|00000100>"
              amplitude: {real: 0.000000000000000, imaginary: -0.043478260869565}
            - basis: "|00001000>"
              amplitude: {real: -0.108695652173913, imaginary: 0.000000000000000}
            - basis: "|00010000>"
              amplitude: {real: 0.000000000000000, imaginary: 0.086956521739130}
            - basis: "|00100000>"
              amplitude: {real: 0.934782608695652, imaginary: 0.000000000000000}
            - basis: "|01000000>"
              amplitude: {real: 0.000000000000000, imaginary: 0.130434782608696}
            - basis: "|10000000>"
              amplitude: {real: 0.239130434782609, imaginary: 0.000000000000000}
  - id: input-00010000
    setup_commands:
      - "qni state set 1.000000000000000|00010000>"
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00000001>"
              amplitude: {real: -0.231884057971014, imaginary: 0.000000000000000}
            - basis: "|00000010>"
              amplitude: {real: 0.000000000000000, imaginary: 0.028985507246377}
            - basis: "|00000100>"
              amplitude: {real: 0.057971014492754, imaginary: 0.000000000000000}
            - basis: "|00001000>"
              amplitude: {real: 0.000000000000000, imaginary: -0.144927536231884}
            - basis: "|00010000>"
              amplitude: {real: 0.884057971014493, imaginary: 0.000000000000000}
            - basis: "|00100000>"
              amplitude: {real: 0.000000000000000, imaginary: -0.086956521739130}
            - basis: "|01000000>"
              amplitude: {real: -0.173913043478261, imaginary: 0.000000000000000}
            - basis: "|10000000>"
              amplitude: {real: 0.000000000000000, imaginary: 0.318840579710145}
  - id: input-00001000
    setup_commands:
      - "qni state set 1.000000000000000|00001000>"
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00000001>"
              amplitude: {real: 0.000000000000000, imaginary: 0.289855072463768}
            - basis: "|00000010>"
              amplitude: {real: 0.036231884057971, imaginary: 0.000000000000000}
            - basis: "|00000100>"
              amplitude: {real: 0.000000000000000, imaginary: -0.072463768115942}
            - basis: "|00001000>"
              amplitude: {real: 0.818840579710145, imaginary: 0.000000000000000}
            - basis: "|00010000>"
              amplitude: {real: 0.000000000000000, imaginary: 0.144927536231884}
            - basis: "|00100000>"
              amplitude: {real: -0.108695652173913, imaginary: 0.000000000000000}
            - basis: "|01000000>"
              amplitude: {real: 0.000000000000000, imaginary: 0.217391304347826}
            - basis: "|10000000>"
              amplitude: {real: 0.398550724637681, imaginary: 0.000000000000000}
  - id: input-00000100
    setup_commands:
      - "qni state set 1.000000000000000|00000100>"
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00000001>"
              amplitude: {real: 0.115942028985507, imaginary: 0.000000000000000}
            - basis: "|00000010>"
              amplitude: {real: 0.000000000000000, imaginary: -0.014492753623188}
            - basis: "|00000100>"
              amplitude: {real: 0.971014492753623, imaginary: 0.000000000000000}
            - basis: "|00001000>"
              amplitude: {real: 0.000000000000000, imaginary: 0.072463768115942}
            - basis: "|00010000>"
              amplitude: {real: 0.057971014492754, imaginary: 0.000000000000000}
            - basis: "|00100000>"
              amplitude: {real: 0.000000000000000, imaginary: 0.043478260869565}
            - basis: "|01000000>"
              amplitude: {real: 0.086956521739130, imaginary: 0.000000000000000}
            - basis: "|10000000>"
              amplitude: {real: 0.000000000000000, imaginary: -0.159420289855072}
  - id: input-00000010
    setup_commands:
      - "qni state set 1.000000000000000|00000010>"
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00000001>"
              amplitude: {real: 0.000000000000000, imaginary: -0.057971014492754}
            - basis: "|00000010>"
              amplitude: {real: 0.992753623188406, imaginary: 0.000000000000000}
            - basis: "|00000100>"
              amplitude: {real: 0.000000000000000, imaginary: 0.014492753623188}
            - basis: "|00001000>"
              amplitude: {real: 0.036231884057971, imaginary: 0.000000000000000}
            - basis: "|00010000>"
              amplitude: {real: 0.000000000000000, imaginary: -0.028985507246377}
            - basis: "|00100000>"
              amplitude: {real: 0.021739130434783, imaginary: 0.000000000000000}
            - basis: "|01000000>"
              amplitude: {real: 0.000000000000000, imaginary: -0.043478260869565}
            - basis: "|10000000>"
              amplitude: {real: -0.079710144927536, imaginary: 0.000000000000000}
  - id: input-00000001
    setup_commands:
      - "qni state set 1.000000000000000|00000001>"
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00000001>"
              amplitude: {real: 0.536231884057971, imaginary: 0.000000000000000}
            - basis: "|00000010>"
              amplitude: {real: 0.000000000000000, imaginary: 0.057971014492754}
            - basis: "|00000100>"
              amplitude: {real: 0.115942028985507, imaginary: 0.000000000000000}
            - basis: "|00001000>"
              amplitude: {real: 0.000000000000000, imaginary: -0.289855072463768}
            - basis: "|00010000>"
              amplitude: {real: -0.231884057971014, imaginary: 0.000000000000000}
            - basis: "|00100000>"
              amplitude: {real: 0.000000000000000, imaginary: -0.173913043478261}
            - basis: "|01000000>"
              amplitude: {real: -0.347826086956522, imaginary: 0.000000000000000}
            - basis: "|10000000>"
              amplitude: {real: 0.000000000000000, imaginary: 0.637681159420290}
---

# 一励起空間におけるウォルシュ重み付き反射

8 量子ビットを使い、ket の左から q0, q1, …, q7 とする。$|E_j\rangle$ は 線 $q_j$ だけが 1 の計算基底状態である。入力部分空間は $|E_0\rangle,\ldots,|E_7\rangle$ が張る一励起空間とする。

次の整数表 $M$ の行を上から $t=0,1,2,3$、列を左から $b=0,1$ とする。整数 $r,t\in\{0,1,2,3\}$ の二進 2 桁を用いて、$r\cdot t$ を対応するビットの積の和とする。
$$
M=\begin{pmatrix}1&4\\2&-2\\3&1\\5&3\end{pmatrix},
\qquad
v_{2r+b}=\frac{i^b}{2\sqrt{69}}\sum_{t=0}^3(-1)^{r\cdot t}M_{tb}.
$$

入力 $|E_j\rangle$ に対する出力 $|E_k\rangle$ の振幅を
$$
\langle E_k|U|E_j\rangle=\delta_{kj}-2v_k\overline{v_j}
\qquad(0\le j,k<8)
$$
とする。ここで $\delta_{kj}$ は $k=j$ のとき 1、それ以外で 0、上線は複素共役である。

指定した部分空間の任意の重ね合わせには、上の作用を線形に延長する。部分空間の外での作用は自由とする。出力で指定されていない計算基底の振幅はすべて 0 とする。全体位相も式の値に固定する。各指定入力について、全計算基底の振幅の実部と虚部を別々に比較し、それぞれの絶対誤差を 1e-8 以下とする。

使用できるゲートは `Z(target)`、`CNOT(control, target)`、`CRy(angle, control, target)`、`Phase(angle, target)`。指定の 8 本だけを使い、測定は行わない。制御は 1 で有効とし、一つのゲートに指定する線は互いに異なるものとする。

中立回路 JSON の `operations` に操作を実行順に並べる。使用できるゲートは上で指定したものとし、採点器で同じゲートに正規化される別名も使える。空の JSON キー名は使用できない。

角度はラジアン単位の文字列で指定する。変数のない実数式に、指数表記を使わない整数・有限小数、`pi` または `π`、`sqrt`、`asin`、`acos`、`atan`、括弧、四則演算、単項符号を使える。`pi_4` のような分母付き表記は `pi/4` と同じ。式には円周率またはいずれかの逆三角関数を含める。十進小数で指定する場合は、例えば `0.375+0*pi` と書ける。角度式の上限は4,096文字、構文木の256節点、深さ64。括弧と単項符号の入れ子も深さに含める。提出した式と、採点器が分母付き円周率を除算に展開し、括弧を補った後の式の両方にこの構文上限が適用される。数値の読み取り、途中の演算、上下限の判定はいずれも倍精度の浮動小数点で行う。数値リテラルと各部分式の絶対値は100万以下とし、部分式の値が丸め後に非零なら絶対値が `1e-9` 以上、最終角度の絶対値は `32*pi` 以下とする。

v2 で検算する回路は256ステップ以内で、`qni check state` に渡す各 ket 表記は4,096バイト以内とする。
