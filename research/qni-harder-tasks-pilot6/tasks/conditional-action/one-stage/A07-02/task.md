---
id: harder-pilot6/conditional-action/one-stage/A07-02
title: 単一励起空間の複素鏡映
qubits: 7
available_gates:
  - S(target)
  - Z(target)
  - CRy(angle, control, target)
  - CNOT(control, target)
allowed_commands:
  - qni add
grading_cases:
  - id: mode-0
    setup_commands:
      - 'qni state set "1.0000000000000000|1000000>"'
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000001>"
              amplitude: {real: 0.1000000000000000, imaginary: -0.0000000000000000}
            - basis: "|0000010>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.0857142857142857}
            - basis: "|0000100>"
              amplitude: {real: -0.0714285714285714, imaginary: -0.0000000000000000}
            - basis: "|0001000>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.0571428571428571}
            - basis: "|0010000>"
              amplitude: {real: 0.0428571428571429, imaginary: -0.0000000000000000}
            - basis: "|0100000>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.0285714285714286}
            - basis: "|1000000>"
              amplitude: {real: 0.9857142857142858, imaginary: -0.0000000000000000}
  - id: mode-1
    setup_commands:
      - 'qni state set "1.0000000000000000|0100000>"'
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000001>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.2000000000000000}
            - basis: "|0000010>"
              amplitude: {real: -0.1714285714285714, imaginary: -0.0000000000000000}
            - basis: "|0000100>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.1428571428571428}
            - basis: "|0001000>"
              amplitude: {real: 0.1142857142857143, imaginary: -0.0000000000000000}
            - basis: "|0010000>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.0857142857142857}
            - basis: "|0100000>"
              amplitude: {real: 0.9428571428571428, imaginary: -0.0000000000000000}
            - basis: "|1000000>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.0285714285714286}
  - id: mode-2
    setup_commands:
      - 'qni state set "1.0000000000000000|0010000>"'
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000001>"
              amplitude: {real: -0.3000000000000000, imaginary: -0.0000000000000000}
            - basis: "|0000010>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.2571428571428571}
            - basis: "|0000100>"
              amplitude: {real: 0.2142857142857143, imaginary: -0.0000000000000000}
            - basis: "|0001000>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.1714285714285714}
            - basis: "|0010000>"
              amplitude: {real: 0.8714285714285714, imaginary: -0.0000000000000000}
            - basis: "|0100000>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.0857142857142857}
            - basis: "|1000000>"
              amplitude: {real: 0.0428571428571429, imaginary: -0.0000000000000000}
  - id: mode-3
    setup_commands:
      - 'qni state set "1.0000000000000000|0001000>"'
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000001>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.4000000000000000}
            - basis: "|0000010>"
              amplitude: {real: 0.3428571428571429, imaginary: -0.0000000000000000}
            - basis: "|0000100>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.2857142857142857}
            - basis: "|0001000>"
              amplitude: {real: 0.7714285714285715, imaginary: -0.0000000000000000}
            - basis: "|0010000>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.1714285714285714}
            - basis: "|0100000>"
              amplitude: {real: 0.1142857142857143, imaginary: -0.0000000000000000}
            - basis: "|1000000>"
              amplitude: {real: 0.0000000000000000, imaginary: -0.0571428571428571}
---

# 単一励起空間の複素鏡映

$q_j$ だけが1の7ビット計算基底状態を $|e_j\rangle$ と書きます。入力は $|e_0\rangle,|e_1\rangle,|e_2\rangle,|e_3\rangle$ が張る複素部分空間の状態に限ります。補助線 q4, q5, q6 の初期値は $|000\rangle$ です。

次の単位ベクトル $|v\rangle$ を法線とする鏡映を、この入力空間上で実現してください。

$$
|v\rangle=\frac{1}{\sqrt{140}}\sum_{k=0}^{6}(k+1)i^k|e_k\rangle,\qquad
V|e_j\rangle=|e_j\rangle-2\langle v|e_j\rangle\,|v\rangle
\quad(0\le j\le3).
$$

出力は補助線を含む7本全体の単一励起状態です。内積は第1引数につき複素共役をとります。

ket のビット順は左から q0, …, q6。この 7 本だけを用い、指定した部分空間上で目標写像を線形に実現する回路を提出してください。部分空間の外での作用は任意です。

位相は式のとおりに固定します。各入力について全計算基底の振幅を照合し、実部と虚部それぞれの絶対誤差を 1e-8 以下とします。式に現れない成分の振幅は 0 です。

許可ゲートは `S(target)`, `Z(target)`, `CRy(angle, control, target)`, `CNOT(control, target)` です。制御は 1 で有効です。一つのゲートに指定する線はすべて異なるものとします。測定は使えません。解答はトップレベルに `operations` 配列を持つ中立回路 JSON とし、実行順に各操作の `gate`、`targets` と、該当する場合の `controls`、`angle` を記入してください。

中立回路 JSON の `operations` に操作を実行順に並べる。使用できるゲートは上で指定したものとし、採点器で同じゲートに正規化される別名も使える。空の JSON キー名は使用できない。

角度はラジアン単位の文字列で指定する。変数のない実数式に、指数表記を使わない整数・有限小数、`pi` または `π`、`sqrt`、`asin`、`acos`、`atan`、括弧、四則演算、単項符号を使える。`pi_4` のような分母付き表記は `pi/4` と同じ。式には円周率またはいずれかの逆三角関数を含める。十進小数で指定する場合は、例えば `0.375+0*pi` と書ける。角度式の上限は4,096文字、構文木の256節点、深さ64。括弧と単項符号の入れ子も深さに含める。提出した式と、採点器が分母付き円周率を除算に展開し、括弧を補った後の式の両方にこの構文上限が適用される。数値の読み取り、途中の演算、上下限の判定はいずれも倍精度の浮動小数点で行う。数値リテラルと各部分式の絶対値は100万以下とし、部分式の値が丸め後に非零なら絶対値が `1e-9` 以上、最終角度の絶対値は `32*pi` 以下とする。

v2 で検算する回路は256ステップ以内で、`qni check state` に渡す各 ket 表記は4,096バイト以内とする。
