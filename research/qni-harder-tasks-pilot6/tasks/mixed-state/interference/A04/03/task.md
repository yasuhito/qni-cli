---
id: harder-pilot6/mixed-state/interference/A04/03
title: 重み一で消える対称状態
qubits: 8
available_gates:
  - X(target)
  - CNOT(control, target)
  - CRy(angle, control, target)
  - Ry(angle, target)
  - Phase(angle, target)
allowed_commands:
  - qni add
grading_cases:
  - id: fixed-input
    setup_commands:
      - 'qni state set "|00000000>"'
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00000000>"
              amplitude: {real: -0.6400000000000000, imaginary: 0.0000000000000000}
            - basis: "|00011001>"
              amplitude: {real: -0.0448000000000000, imaginary: 0.1536000000000000}
            - basis: "|00101100>"
              amplitude: {real: -0.0448000000000000, imaginary: 0.1536000000000000}
            - basis: "|00110101>"
              amplitude: {real: -0.0448000000000000, imaginary: 0.1536000000000000}
            - basis: "|00111110>"
              amplitude: {real: -0.1497600000000000, imaginary: 0.0563200000000000}
            - basis: "|01001111>"
              amplitude: {real: -0.0448000000000000, imaginary: 0.1536000000000000}
            - basis: "|01010110>"
              amplitude: {real: -0.0448000000000000, imaginary: 0.1536000000000000}
            - basis: "|01011101>"
              amplitude: {real: -0.1497600000000000, imaginary: 0.0563200000000000}
            - basis: "|01100011>"
              amplitude: {real: -0.0448000000000000, imaginary: 0.1536000000000000}
            - basis: "|01101000>"
              amplitude: {real: -0.1497600000000000, imaginary: 0.0563200000000000}
            - basis: "|01110001>"
              amplitude: {real: -0.1497600000000000, imaginary: 0.0563200000000000}
            - basis: "|01111010>"
              amplitude: {real: -0.1011840000000000, imaginary: -0.0645120000000000}
            - basis: "|10001110>"
              amplitude: {real: -0.0448000000000000, imaginary: 0.1536000000000000}
            - basis: "|10010111>"
              amplitude: {real: -0.0448000000000000, imaginary: 0.1536000000000000}
            - basis: "|10011100>"
              amplitude: {real: -0.1497600000000000, imaginary: 0.0563200000000000}
            - basis: "|10100010>"
              amplitude: {real: -0.0448000000000000, imaginary: 0.1536000000000000}
            - basis: "|10101001>"
              amplitude: {real: -0.1497600000000000, imaginary: 0.0563200000000000}
            - basis: "|10110000>"
              amplitude: {real: -0.1497600000000000, imaginary: 0.0563200000000000}
            - basis: "|10111011>"
              amplitude: {real: -0.1011840000000000, imaginary: -0.0645120000000000}
            - basis: "|11000001>"
              amplitude: {real: -0.0448000000000000, imaginary: 0.1536000000000000}
            - basis: "|11001010>"
              amplitude: {real: -0.1497600000000000, imaginary: 0.0563200000000000}
            - basis: "|11010011>"
              amplitude: {real: -0.1497600000000000, imaginary: 0.0563200000000000}
            - basis: "|11011000>"
              amplitude: {real: -0.1011840000000000, imaginary: -0.0645120000000000}
            - basis: "|11100110>"
              amplitude: {real: -0.1497600000000000, imaginary: 0.0563200000000000}
            - basis: "|11101101>"
              amplitude: {real: -0.1011840000000000, imaginary: -0.0645120000000000}
            - basis: "|11110100>"
              amplitude: {real: -0.1011840000000000, imaginary: -0.0645120000000000}
            - basis: "|11111111>"
              amplitude: {real: -0.0060672000000000, imaginary: -0.0797696000000000}
---

# 重み一で消える対称状態

8 量子ビットの回路を合成せよ。入力は計算基底状態 $|00000000\rangle$ に固定する。ket のビット順は左から q0, …, q7 とする。この 8 本だけを使う。

先頭の 5 ビットを $x_0,x_1,x_2,x_3,x_4$ とし、そのうち 1 であるビットの個数を $k$ とする。末尾の 3 ビットが順に
$$
x_0\oplus x_1\oplus x_2,\qquad
x_2\oplus x_3\oplus x_4,\qquad
x_0\oplus x_2\oplus x_4
$$
であるとき、その ket の振幅を
$$
\frac{(k-1)2^{4-k}}{25}\left(\frac{3+4i}{5}\right)^k
$$
とする。ここで $\oplus$ は排他的論理和である。末尾の条件を満たさない ket の振幅はゼロとする。

位相は式のとおりに固定する。すべての計算基底について、出力振幅の実部と虚部をそれぞれ目標値と比較し、両方の絶対誤差が `1e-8` 以下ならその成分は合格とする。全成分が合格すること。

使用できるゲートは `X(target)`、`CNOT(control, target)`、`CRy(angle, control, target)`、`Ry(angle, target)`、`Phase(angle, target)`。制御はすべて正制御とし、各操作の対象と制御には互いに異なる線を指定する。測定は使用できない。Ry$(\theta)=e^{-i\theta Y/2}$ とし、CRy では同じ回転に正制御を付ける。Phase$(\theta)=\operatorname{diag}(1,e^{i\theta})$ とする。

中立回路 JSON の `operations` に操作を実行順に並べる。使用できるゲートは上で指定したものとし、採点器で同じゲートに正規化される別名も使える。空の JSON キー名は使用できない。

角度はラジアン単位の文字列で指定する。変数のない実数式に、指数表記を使わない整数・有限小数、`pi` または `π`、`sqrt`、`asin`、`acos`、`atan`、括弧、四則演算、単項符号を使える。`pi_4` のような分母付き表記は `pi/4` と同じ。式には円周率またはいずれかの逆三角関数を含める。十進小数で指定する場合は、例えば `0.375+0*pi` と書ける。角度式の上限は4,096文字、構文木の256節点、深さ64。括弧と単項符号の入れ子も深さに含める。提出した式と、採点器が分母付き円周率を除算に展開し、括弧を補った後の式の両方にこの構文上限が適用される。数値の読み取り、途中の演算、上下限の判定はいずれも倍精度の浮動小数点で行う。数値リテラルと各部分式の絶対値は100万以下とし、部分式の値が丸め後に非零なら絶対値が `1e-9` 以上、最終角度の絶対値は `32*pi` 以下とする。

v2 で検算する回路は256ステップ以内で、`qni check state` に渡す各 ket 表記は4,096バイト以内とする。
