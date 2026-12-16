---
id: harder-pilot6/fourier-action/interference/A10-04
title: 二次元周期格子を伝わる二周期の波
qubits: 7
available_gates:
  - H(target)
  - X(target)
  - S(target)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
  - Ry(angle, target)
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
              amplitude: {real: 0.500000000000000, imaginary: 0.000000000000000}
            - basis: "|0000001>"
              amplitude: {real: 0.000000000000000, imaginary: -0.140000000000000}
            - basis: "|0000100>"
              amplitude: {real: -0.480000000000000, imaginary: 0.000000000000000}
            - basis: "|0100000>"
              amplitude: {real: 0.240000000000000, imaginary: 0.000000000000000}
            - basis: "|0100001>"
              amplitude: {real: 0.000000000000000, imaginary: 0.240000000000000}
            - basis: "|0100100>"
              amplitude: {real: 0.180000000000000, imaginary: 0.000000000000000}
            - basis: "|0101101>"
              amplitude: {real: 0.000000000000000, imaginary: 0.320000000000000}
            - basis: "|1100000>"
              amplitude: {real: 0.240000000000000, imaginary: 0.000000000000000}
            - basis: "|1100001>"
              amplitude: {real: 0.000000000000000, imaginary: -0.240000000000000}
            - basis: "|1100100>"
              amplitude: {real: 0.320000000000000, imaginary: 0.000000000000000}
            - basis: "|1101101>"
              amplitude: {real: 0.000000000000000, imaginary: -0.180000000000000}
  - id: input-0000001
    setup_commands:
      - "qni state set 1.000000000000000|0000001>"
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000000>"
              amplitude: {real: 0.140000000000000, imaginary: 0.000000000000000}
            - basis: "|0000001>"
              amplitude: {real: 0.000000000000000, imaginary: 0.500000000000000}
            - basis: "|0001101>"
              amplitude: {real: 0.000000000000000, imaginary: -0.480000000000000}
            - basis: "|0100000>"
              amplitude: {real: 0.240000000000000, imaginary: 0.000000000000000}
            - basis: "|0100001>"
              amplitude: {real: 0.000000000000000, imaginary: 0.240000000000000}
            - basis: "|0100100>"
              amplitude: {real: 0.180000000000000, imaginary: 0.000000000000000}
            - basis: "|0101101>"
              amplitude: {real: 0.000000000000000, imaginary: 0.320000000000000}
            - basis: "|1100000>"
              amplitude: {real: -0.240000000000000, imaginary: 0.000000000000000}
            - basis: "|1100001>"
              amplitude: {real: 0.000000000000000, imaginary: 0.240000000000000}
            - basis: "|1100100>"
              amplitude: {real: -0.320000000000000, imaginary: 0.000000000000000}
            - basis: "|1101101>"
              amplitude: {real: 0.000000000000000, imaginary: 0.180000000000000}
  - id: input-1110011
    setup_commands:
      - "qni state set 1.000000000000000|1110011>"
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0010010>"
              amplitude: {real: 0.240000000000000, imaginary: 0.000000000000000}
            - basis: "|0010011>"
              amplitude: {real: 0.000000000000000, imaginary: 0.240000000000000}
            - basis: "|0010110>"
              amplitude: {real: 0.180000000000000, imaginary: 0.000000000000000}
            - basis: "|0011111>"
              amplitude: {real: 0.000000000000000, imaginary: 0.320000000000000}
            - basis: "|1010010>"
              amplitude: {real: -0.240000000000000, imaginary: 0.000000000000000}
            - basis: "|1010011>"
              amplitude: {real: 0.000000000000000, imaginary: 0.240000000000000}
            - basis: "|1010110>"
              amplitude: {real: -0.320000000000000, imaginary: 0.000000000000000}
            - basis: "|1011111>"
              amplitude: {real: 0.000000000000000, imaginary: 0.180000000000000}
            - basis: "|1110010>"
              amplitude: {real: 0.140000000000000, imaginary: 0.000000000000000}
            - basis: "|1110011>"
              amplitude: {real: 0.000000000000000, imaginary: 0.500000000000000}
            - basis: "|1111111>"
              amplitude: {real: 0.000000000000000, imaginary: -0.480000000000000}
---

# 二次元周期格子を伝わる二周期の波

7 量子ビットの ket を左から q0, q1, …, q6 とし、$|x,y,u\rangle$ と書く。$x$ は q0 から q2、$y$ は q3 から q5 に上位ビットから格納する 3 ビット整数であり、$u$ は q6 の 1 ビットである。入力部分空間は $(x,y,u)=(0,0,0),(0,0,1),(7,1,1)$ の 3 状態が張る空間とする。

両座標は 8 を法とする。$\omega=\exp(2\pi i/8)$ とし、周波数 $k,l\in\{0,\ldots,7\}$ に対して二行二列の行列 $M(k,l)$ を次で定める。成分の添字は 0, 1 の順に並べる。
$$
B=\frac{1}{5}\begin{pmatrix}3&-4\\4&3\end{pmatrix},\qquad
M_{vu}(k,l)=\frac{\omega^{(-1)^v l}}{\sqrt2}
\left(B_{v0}\omega^k+(-1)^u B_{v1}\omega^{-k}\right).
$$

入力 $|x,y,u\rangle$ に対する出力 $|X,Y,v\rangle$ の振幅を、次の二重フーリエ和とする。
$$
\frac{i^v}{64}\sum_{k,l=0}^{7}
\omega^{-k(X-x)-l(Y-y)}
\big[M(k,l)^2\big]_{vu},
\qquad 0\le X,Y<8,\quad v\in\{0,1\}.
$$
二乗は通常の行列積である。

指定した部分空間の任意の重ね合わせには、上の作用を線形に延長する。部分空間の外での作用は自由とする。出力で指定されていない計算基底の振幅はすべて 0 とする。全体位相も式の値に固定する。各指定入力について、全計算基底の振幅の実部と虚部を別々に比較し、それぞれの絶対誤差を 1e-8 以下とする。

使用できるゲートは `H(target)`、`X(target)`、`S(target)`、`CNOT(control, target)`、`Toffoli(control1, control2, target)`、`Ry(angle, target)`。指定の 7 本だけを使い、測定は行わない。制御は 1 で有効とし、一つのゲートに指定する線は互いに異なるものとする。

中立回路 JSON の `operations` に操作を実行順に並べる。使用できるゲートは上で指定したものとし、採点器で同じゲートに正規化される別名も使える。空の JSON キー名は使用できない。

角度はラジアン単位の文字列で指定する。変数のない実数式に、指数表記を使わない整数・有限小数、`pi` または `π`、`sqrt`、`asin`、`acos`、`atan`、括弧、四則演算、単項符号を使える。`pi_4` のような分母付き表記は `pi/4` と同じ。式には円周率またはいずれかの逆三角関数を含める。十進小数で指定する場合は、例えば `0.375+0*pi` と書ける。角度式の上限は4,096文字、構文木の256節点、深さ64。括弧と単項符号の入れ子も深さに含める。提出した式と、採点器が分母付き円周率を除算に展開し、括弧を補った後の式の両方にこの構文上限が適用される。数値の読み取り、途中の演算、上下限の判定はいずれも倍精度の浮動小数点で行う。数値リテラルと各部分式の絶対値は100万以下とし、部分式の値が丸め後に非零なら絶対値が `1e-9` 以上、最終角度の絶対値は `32*pi` 以下とする。

v2 で検算する回路は256ステップ以内で、`qni check state` に渡す各 ket 表記は4,096バイト以内とする。
