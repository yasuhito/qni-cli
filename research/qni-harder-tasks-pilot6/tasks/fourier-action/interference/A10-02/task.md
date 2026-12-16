---
id: harder-pilot6/fourier-action/interference/A10-02
title: 鏡像の干渉と八つの周波数ポート
qubits: 8
available_gates:
  - H(target)
  - X(target)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
  - SWAP(target1, target2)
  - Ry(angle, target)
  - ControlledPhase(angle, control, target)
allowed_commands:
  - qni add
grading_cases:
  - id: input-00000000
    setup_commands:
      - "qni state set 1.000000000000000|00000000>"
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00000001>"
              amplitude: {real: 0.235702260395516, imaginary: 0.000000000000000}
            - basis: "|00000010>"
              amplitude: {real: -0.372677996249965, imaginary: 0.000000000000000}
            - basis: "|00000100>"
              amplitude: {real: -0.235702260395516, imaginary: 0.000000000000000}
            - basis: "|00001000>"
              amplitude: {real: 0.039344662916632, imaginary: 0.000000000000000}
            - basis: "|00010000>"
              amplitude: {real: -0.235702260395516, imaginary: 0.000000000000000}
            - basis: "|00100000>"
              amplitude: {real: -0.372677996249965, imaginary: 0.000000000000000}
            - basis: "|01000000>"
              amplitude: {real: 0.235702260395516, imaginary: 0.000000000000000}
            - basis: "|10000000>"
              amplitude: {real: 0.706011329583298, imaginary: 0.000000000000000}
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
              amplitude: {real: -0.263523138347365, imaginary: 0.000000000000000}
            - basis: "|00000010>"
              amplitude: {real: -0.333333333333333, imaginary: 0.000000000000000}
            - basis: "|00000100>"
              amplitude: {real: 0.263523138347365, imaginary: 0.000000000000000}
            - basis: "|00001000>"
              amplitude: {real: 0.706011329583298, imaginary: 0.000000000000000}
            - basis: "|00010000>"
              amplitude: {real: 0.263523138347365, imaginary: 0.000000000000000}
            - basis: "|00100000>"
              amplitude: {real: -0.333333333333333, imaginary: 0.000000000000000}
            - basis: "|01000000>"
              amplitude: {real: -0.263523138347365, imaginary: 0.000000000000000}
            - basis: "|10000000>"
              amplitude: {real: -0.039344662916632, imaginary: 0.000000000000000}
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
              amplitude: {real: 0.000000000000000, imaginary: -0.608380256645481}
            - basis: "|00000010>"
              amplitude: {real: 0.000000000000000, imaginary: -0.333333333333333}
            - basis: "|00000100>"
              amplitude: {real: 0.000000000000000, imaginary: 0.136975735854449}
            - basis: "|00010000>"
              amplitude: {real: 0.000000000000000, imaginary: -0.136975735854449}
            - basis: "|00100000>"
              amplitude: {real: 0.000000000000000, imaginary: 0.333333333333333}
            - basis: "|01000000>"
              amplitude: {real: 0.000000000000000, imaginary: 0.608380256645481}
  - id: input-00101000
    setup_commands:
      - "qni state set 1.000000000000000|00101000>"
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00000001>"
              amplitude: {real: 0.000000000000000, imaginary: -0.069810194985968}
            - basis: "|00000010>"
              amplitude: {real: 0.000000000000000, imaginary: 0.372677996249965}
            - basis: "|00000100>"
              amplitude: {real: 0.000000000000000, imaginary: 0.596856471680698}
            - basis: "|00010000>"
              amplitude: {real: 0.000000000000000, imaginary: -0.596856471680698}
            - basis: "|00100000>"
              amplitude: {real: 0.000000000000000, imaginary: -0.372677996249965}
            - basis: "|01000000>"
              amplitude: {real: 0.000000000000000, imaginary: 0.069810194985968}
---

# 鏡像の干渉と八つの周波数ポート

8 量子ビットの ket では左端を q0 とし、右へ順に q1, …, q7 とする。入力 $|I_{vu}\rangle$ は q4 が $v$、q2 が $u$、ほかの線が 0 の計算基底状態である。$(v,u)\in\{0,1\}^2$ の 4 状態が張る部分空間上で、次の変換を合成せよ。

出力の第 $k$ ポート $|E_k\rangle$ は 線 $q_k$ だけが 1 の状態である（$0\le k<8$）。$\omega=\exp(2\pi i/8)$ とし、実行列 $B$ の行と列をいずれも 0, 1 の順に並べる。

$$
B=\frac13\begin{pmatrix}2&-\sqrt5\\ \sqrt5&2\end{pmatrix},
\qquad
\langle E_k|U|I_{vu}\rangle
=\frac14\sum_{t=0}^1 B_{tu}
\left(\omega^{(1+t)k}+(-1)^v\omega^{-(1+t)k}\right).
$$

指定した部分空間の任意の重ね合わせには、上の作用を線形に延長する。部分空間の外での作用は自由とする。出力で指定されていない計算基底の振幅はすべて 0 とする。全体位相も式の値に固定する。各指定入力について、全計算基底の振幅の実部と虚部を別々に比較し、それぞれの絶対誤差を 1e-8 以下とする。

使用できるゲートは `H(target)`、`X(target)`、`CNOT(control, target)`、`Toffoli(control1, control2, target)`、`SWAP(target1, target2)`、`Ry(angle, target)`、`ControlledPhase(angle, control, target)`。指定の 8 本だけを使い、測定は行わない。制御は 1 で有効とし、一つのゲートに指定する線は互いに異なるものとする。

中立回路 JSON の `operations` に操作を実行順に並べる。使用できるゲートは上で指定したものとし、採点器で同じゲートに正規化される別名も使える。空の JSON キー名は使用できない。

角度はラジアン単位の文字列で指定する。変数のない実数式に、指数表記を使わない整数・有限小数、`pi` または `π`、`sqrt`、`asin`、`acos`、`atan`、括弧、四則演算、単項符号を使える。`pi_4` のような分母付き表記は `pi/4` と同じ。式には円周率またはいずれかの逆三角関数を含める。十進小数で指定する場合は、例えば `0.375+0*pi` と書ける。角度式の上限は4,096文字、構文木の256節点、深さ64。括弧と単項符号の入れ子も深さに含める。提出した式と、採点器が分母付き円周率を除算に展開し、括弧を補った後の式の両方にこの構文上限が適用される。数値の読み取り、途中の演算、上下限の判定はいずれも倍精度の浮動小数点で行う。数値リテラルと各部分式の絶対値は100万以下とし、部分式の値が丸め後に非零なら絶対値が `1e-9` 以上、最終角度の絶対値は `32*pi` 以下とする。

v2 で検算する回路は256ステップ以内で、`qni check state` に渡す各 ket 表記は4,096バイト以内とする。
