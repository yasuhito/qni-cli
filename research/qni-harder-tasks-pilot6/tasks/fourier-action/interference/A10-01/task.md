---
id: harder-pilot6/fourier-action/interference/A10-01
title: 符号対をもつウォルシュ・スペクトル
qubits: 7
available_gates:
  - H(target)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
  - Rz(angle, target)
  - CRz(angle, control, target)
allowed_commands:
  - qni add
grading_cases:
  - id: input-0000000
    setup_commands:
      - "qni state set 1.000000000000000|0000000>"
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000000>"
              amplitude: {real: 0.162927577885670, imaginary: 0.000000000000000}
            - basis: "|0011011>"
              amplitude: {real: -0.050634189353000, imaginary: 0.000000000000000}
            - basis: "|0100001>"
              amplitude: {real: 0.415659879695124, imaginary: 0.000000000000000}
            - basis: "|0111010>"
              amplitude: {real: -0.194619934894460, imaginary: 0.000000000000000}
            - basis: "|1001000>"
              amplitude: {real: 0.000000000000000, imaginary: 0.855409796279631}
            - basis: "|1010011>"
              amplitude: {real: 0.000000000000000, imaginary: 0.113029478452172}
            - basis: "|1101101>"
              amplitude: {real: 0.000000000000000, imaginary: -0.100595215658888}
            - basis: "|1110110>"
              amplitude: {real: 0.000000000000000, imaginary: 0.074964982509149}
  - id: input-0110000
    setup_commands:
      - "qni state set 1.000000000000000|0110000>"
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000000>"
              amplitude: {real: -0.194619934894460, imaginary: 0.000000000000000}
            - basis: "|0011011>"
              amplitude: {real: 0.415659879695124, imaginary: 0.000000000000000}
            - basis: "|0100001>"
              amplitude: {real: -0.050634189353000, imaginary: 0.000000000000000}
            - basis: "|0111010>"
              amplitude: {real: 0.162927577885670, imaginary: 0.000000000000000}
            - basis: "|1001000>"
              amplitude: {real: 0.000000000000000, imaginary: 0.074964982509149}
            - basis: "|1010011>"
              amplitude: {real: 0.000000000000000, imaginary: -0.100595215658888}
            - basis: "|1101101>"
              amplitude: {real: 0.000000000000000, imaginary: 0.113029478452172}
            - basis: "|1110110>"
              amplitude: {real: 0.000000000000000, imaginary: 0.855409796279631}
  - id: input-1010000
    setup_commands:
      - "qni state set 1.000000000000000|1010000>"
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000000>"
              amplitude: {real: 0.000000000000000, imaginary: 0.113029478452172}
            - basis: "|0011011>"
              amplitude: {real: 0.000000000000000, imaginary: 0.855409796279631}
            - basis: "|0100001>"
              amplitude: {real: 0.000000000000000, imaginary: 0.074964982509149}
            - basis: "|0111010>"
              amplitude: {real: 0.000000000000000, imaginary: -0.100595215658888}
            - basis: "|1001000>"
              amplitude: {real: -0.050634189353000, imaginary: 0.000000000000000}
            - basis: "|1010011>"
              amplitude: {real: 0.162927577885670, imaginary: 0.000000000000000}
            - basis: "|1101101>"
              amplitude: {real: -0.194619934894460, imaginary: 0.000000000000000}
            - basis: "|1110110>"
              amplitude: {real: 0.415659879695124, imaginary: 0.000000000000000}
---

# 符号対をもつウォルシュ・スペクトル

7 本の線を ket の左から q0, q1, …, q6 とする。入力部分空間は $|x\,0000\rangle$ のうち $x\in\{000,011,101\}$ の 3 状態が張る空間である。文字列の連結は、この順に各ビットを並べることを表す。

3 ビット列 $y=(h,m,l)$ に対し、$L(y)=(h\oplus l,hm,l,m\oplus l)$ とする。$\oplus$ は排他的論理和、積は通常のビットの積である。入力 $x$ に対する出力 $|y\,L(y)\rangle$ の振幅を次で定める。

$$
A_x(y)=\frac{1}{8}\sum_{a,b,c\in\{0,1\}}
 (-1)^{(x\oplus y)\cdot(a,b,c)}
 \exp\!\big(i(-1)^a\theta_{bc}\big),\qquad
\theta_{bc}=\arccos(1/3)+b\pi/7-c\pi/5+bc\,\arccos(3/5).
$$

内積は対応するビットの積の和であり、$\arccos$ は $[0,\pi]$ に値をとる。

指定した部分空間の任意の重ね合わせには、上の作用を線形に延長する。部分空間の外での作用は自由とする。出力で指定されていない計算基底の振幅はすべて 0 とする。全体位相も式の値に固定する。各指定入力について、全計算基底の振幅の実部と虚部を別々に比較し、それぞれの絶対誤差を 1e-8 以下とする。

使用できるゲートは `H(target)`、`CNOT(control, target)`、`Toffoli(control1, control2, target)`、`Rz(angle, target)`、`CRz(angle, control, target)`。指定の 7 本だけを使い、測定は行わない。制御は 1 で有効とし、一つのゲートに指定する線は互いに異なるものとする。

中立回路 JSON の `operations` に操作を実行順に並べる。使用できるゲートは上で指定したものとし、採点器で同じゲートに正規化される別名も使える。空の JSON キー名は使用できない。

角度はラジアン単位の文字列で指定する。変数のない実数式に、指数表記を使わない整数・有限小数、`pi` または `π`、`sqrt`、`asin`、`acos`、`atan`、括弧、四則演算、単項符号を使える。`pi_4` のような分母付き表記は `pi/4` と同じ。式には円周率またはいずれかの逆三角関数を含める。十進小数で指定する場合は、例えば `0.375+0*pi` と書ける。角度式の上限は4,096文字、構文木の256節点、深さ64。括弧と単項符号の入れ子も深さに含める。提出した式と、採点器が分母付き円周率を除算に展開し、括弧を補った後の式の両方にこの構文上限が適用される。数値の読み取り、途中の演算、上下限の判定はいずれも倍精度の浮動小数点で行う。数値リテラルと各部分式の絶対値は100万以下とし、部分式の値が丸め後に非零なら絶対値が `1e-9` 以上、最終角度の絶対値は `32*pi` 以下とする。

v2 で検算する回路は256ステップ以内で、`qni check state` に渡す各 ket 表記は4,096バイト以内とする。
