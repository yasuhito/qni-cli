---
id: harder-pilot6/sparse-state/one-stage/A01-04
title: 五つの位置における和と差の振幅
qubits: 7
available_gates:
  - X(target)
  - H(target)
  - S(target)
  - CRy(angle, control, target)
  - CNOT(control, target)
allowed_commands:
  - qni add
grading_cases:
  - id: zero-input
    setup_commands:
      - "qni state set 1.0000000000000000|0000000>"
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000100>"
              amplitude: {real: 0.7462025072446364, imaginary: 0}
            - basis: "|0000111>"
              amplitude: {real: 0, imaginary: -0.1599005372667078}
            - basis: "|0001001>"
              amplitude: {real: 0.5063517013445747, imaginary: 0}
            - basis: "|0001010>"
              amplitude: {real: 0, imaginary: -0.0266500895444513}
            - basis: "|0010000>"
              amplitude: {real: 0.3198010745334157, imaginary: 0}
            - basis: "|0010011>"
              amplitude: {real: 0, imaginary: 0.0533001790889026}
            - basis: "|0100001>"
              amplitude: {real: 0.1865506268111591, imaginary: 0}
            - basis: "|0100010>"
              amplitude: {real: 0, imaginary: 0.0799502686333539}
            - basis: "|1000000>"
              amplitude: {real: 0.1066003581778052, imaginary: 0}
            - basis: "|1000011>"
              amplitude: {real: 0, imaginary: 0.0533001790889026}
---

# 五つの位置における和と差の振幅

7 量子ビットの回路を合成せよ。ket のビット列は左端を q0、右端を q6 とし、添字の昇順に読む。指定する入力は係数が +1 の `|0000000>` だけである。

$j=0,1,2,3,4$ に対し、$e_j$ は q0 から q4 のうち $q_j$ だけが 1 の 5 ビット列を表す。位置 $j$ での二つの値を $f(j)=2j+3$、$g(j)=j^2+1$ とする。q5 の値 $t\in\{0,1\}$ が 0 のときはその和を、1 のときはその差を使う。q6 の値は $j+t$ を 2 で割った余りである。

$i$ を虚数単位とし、出力を次の状態にせよ。

$$
\frac{1}{\sqrt{1408}}\sum_{j=0}^{4}\sum_{t=0}^{1}
i^t\bigl(f(j)+(-1)^t g(j)\bigr)
\,\big|e_j\,t\,[(j+t)\bmod 2]\big\rangle .
$$

これら 10 個以外の基底の振幅はゼロとする。

上式で指定した全体位相まで一致させること。全 128 個の計算基底について、実部の絶対誤差と虚部の絶対誤差がそれぞれ `1e-8` 以下なら合格とする。

使用できるゲートは `X(target)`、`H(target)`、`S(target)`、`CRy(angle, control, target)`、`CNOT(control, target)`。制御は 1 を条件とし、各操作内の線番号はすべて異なるものとする。回路は指定した 7 本の線だけを使い、測定は行わない。

中立回路 JSON の `operations` に操作を実行順に並べる。使用できるゲートは上で指定したものとし、採点器で同じゲートに正規化される別名も使える。空の JSON キー名は使用できない。

角度はラジアン単位の文字列で指定する。変数のない実数式に、指数表記を使わない整数・有限小数、`pi` または `π`、`sqrt`、`asin`、`acos`、`atan`、括弧、四則演算、単項符号を使える。`pi_4` のような分母付き表記は `pi/4` と同じ。式には円周率またはいずれかの逆三角関数を含める。十進小数で指定する場合は、例えば `0.375+0*pi` と書ける。角度式の上限は4,096文字、構文木の256節点、深さ64。括弧と単項符号の入れ子も深さに含める。提出した式と、採点器が分母付き円周率を除算に展開し、括弧を補った後の式の両方にこの構文上限が適用される。数値の読み取り、途中の演算、上下限の判定はいずれも倍精度の浮動小数点で行う。数値リテラルと各部分式の絶対値は100万以下とし、部分式の値が丸め後に非零なら絶対値が `1e-9` 以上、最終角度の絶対値は `32*pi` 以下とする。

v2 で検算する回路は256ステップ以内で、`qni check state` に渡す各 ket 表記は4,096バイト以内とする。
