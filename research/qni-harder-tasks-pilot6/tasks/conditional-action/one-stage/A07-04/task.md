---
id: harder-pilot6/conditional-action/one-stage/A07-04
title: 三つの励起源の損失記録
qubits: 7
available_gates:
  - S(target)
  - CRy(angle, control, target)
  - CNOT(control, target)
  - CZ(control, target)
  - Toffoli(control1, control2, target)
allowed_commands:
  - qni add
grading_cases:
  - id: source-011
    setup_commands:
      - 'qni state set "1.0000000000000000|0110000>"'
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000111>"
              amplitude: {real: -0.3086066999241838, imaginary: 0.0000000000000000}
            - basis: "|0010100>"
              amplitude: {real: -0.0000000000000000, imaginary: -0.5773502691896258}
            - basis: "|0100010>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.3563483225498992}
            - basis: "|0110000>"
              amplitude: {real: 0.6666666666666666, imaginary: 0.0000000000000000}
  - id: source-101
    setup_commands:
      - 'qni state set "1.0000000000000000|1010000>"'
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0001011>"
              amplitude: {real: -0.3651483716701107, imaginary: 0.0000000000000000}
            - basis: "|0011000>"
              amplitude: {real: -0.0000000000000000, imaginary: -0.6831300510639732}
            - basis: "|1000010>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.2981423969999720}
            - basis: "|1010000>"
              amplitude: {real: 0.5577733510227171, imaginary: 0.0000000000000000}
  - id: source-110
    setup_commands:
      - 'qni state set "1.0000000000000000|1100000>"'
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0001101>"
              amplitude: {real: -0.5070925528371100, imaginary: 0.0000000000000000}
            - basis: "|0101000>"
              amplitude: {real: -0.0000000000000000, imaginary: -0.5855400437691198}
            - basis: "|1000100>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.4140393356054126}
            - basis: "|1100000>"
              amplitude: {real: 0.4780914437337574, imaginary: 0.0000000000000000}
  - id: source-111
    setup_commands:
      - 'qni state set "1.0000000000000000|1110000>"'
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0001111>"
              amplitude: {real: -0.0000000000000000, imaginary: -0.2390457218668788}
            - basis: "|0011101>"
              amplitude: {real: -0.4472135954999580, imaginary: 0.0000000000000000}
            - basis: "|0101011>"
              amplitude: {real: 0.2760262237369416, imaginary: -0.0000000000000000}
            - basis: "|0111000>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.5163977794943222}
            - basis: "|1000111>"
              amplitude: {real: -0.1951800145897067, imaginary: 0.0000000000000000}
            - basis: "|1010100>"
              amplitude: {real: -0.0000000000000000, imaginary: -0.3651483716701108}
            - basis: "|1100010>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.2253744679276044}
            - basis: "|1110000>"
              amplitude: {real: 0.4216370213557839, imaginary: 0.0000000000000000}
---

# 三つの励起源の損失記録

入力は $x\in\{011,101,110,111\}$ に対する4状態 $|x\rangle|000\rangle|0\rangle$ の複素線形包です。先頭3本が励起源、q3 から q5 が各源の損失を記録する線、q6 が集計用の線です。記録用の4本はすべて0で初期化します。

源 $j=0,1,2$ の励起が残る確率をそれぞれ $t_0=2/5,\ t_1=4/7,\ t_2=7/9$ とします。損失のビット列 $\ell=(\ell_0,\ell_1,\ell_2)$ は各成分で $0\le\ell_j\le x_j$ を満たし、残った励起は $r_j=x_j-\ell_j$ です。$m=\ell_0+\ell_1+\ell_2$ とし、$[m\ge2]$ は条件が成立すれば1、それ以外は0を表します。入力 $|x\rangle|000\rangle|0\rangle$ の目標出力は次の状態です。

$$
\sum_{\ell\le x}
i^m(-1)^{\sum_{j<k}\ell_j r_k}
\sqrt{\prod_{j=0}^{2} t_j^{\,r_j}(1-t_j)^{\ell_j}}
\;|r_0 r_1 r_2\rangle\,|\ell_0\ell_1\ell_2\rangle\,|[m\ge2]\rangle .
$$

ket のビット順は左から q0, …, q6。この 7 本だけを用い、指定した部分空間上で目標写像を線形に実現する回路を提出してください。部分空間の外での作用は任意です。

位相は式のとおりに固定します。各入力について全計算基底の振幅を照合し、実部と虚部それぞれの絶対誤差を 1e-8 以下とします。式に現れない成分の振幅は 0 です。

許可ゲートは `S(target)`, `CRy(angle, control, target)`, `CNOT(control, target)`, `CZ(control, target)`, `Toffoli(control1, control2, target)` です。制御は 1 で有効です。一つのゲートに指定する線はすべて異なるものとします。測定は使えません。解答はトップレベルに `operations` 配列を持つ中立回路 JSON とし、実行順に各操作の `gate`、`targets` と、該当する場合の `controls`、`angle` を記入してください。

中立回路 JSON の `operations` に操作を実行順に並べる。使用できるゲートは上で指定したものとし、採点器で同じゲートに正規化される別名も使える。空の JSON キー名は使用できない。

角度はラジアン単位の文字列で指定する。変数のない実数式に、指数表記を使わない整数・有限小数、`pi` または `π`、`sqrt`、`asin`、`acos`、`atan`、括弧、四則演算、単項符号を使える。`pi_4` のような分母付き表記は `pi/4` と同じ。式には円周率またはいずれかの逆三角関数を含める。十進小数で指定する場合は、例えば `0.375+0*pi` と書ける。角度式の上限は4,096文字、構文木の256節点、深さ64。括弧と単項符号の入れ子も深さに含める。提出した式と、採点器が分母付き円周率を除算に展開し、括弧を補った後の式の両方にこの構文上限が適用される。数値の読み取り、途中の演算、上下限の判定はいずれも倍精度の浮動小数点で行う。数値リテラルと各部分式の絶対値は100万以下とし、部分式の値が丸め後に非零なら絶対値が `1e-9` 以上、最終角度の絶対値は `32*pi` 以下とする。

v2 で検算する回路は256ステップ以内で、`qni check state` に渡す各 ket 表記は4,096バイト以内とする。
