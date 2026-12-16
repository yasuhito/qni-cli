---
id: harder-pilot6/conditional-action/interference/A08-03
title: 重み付き区間の和と差を読む変換
qubits: 7
available_gates:
  - CNOT(control, target)
  - CRy(angle, control, target)
  - S(target)
  - Toffoli(control1, control2, target)
  - X(target)
  - Z(target)
allowed_commands:
  - qni add
grading_cases:
  - id: leaf-0
    setup_commands:
      - "qni state set 1.0000000000000000|0000000>"
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000000>"
              amplitude: {real: 0.2041241452319315, imaginary: 0.0000000000000000}
            - basis: "|0010111>"
              amplitude: {real: -0.0000000000000000, imaginary: -0.8164965809277260}
            - basis: "|0101101>"
              amplitude: {real: -0.0000000000000000, imaginary: -0.4923659639173310}
            - basis: "|1001011>"
              amplitude: {real: -0.0000000000000000, imaginary: -0.2219063411496486}
  - id: leaf-1
    setup_commands:
      - "qni state set 1.0000000000000000|0010000>"
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000000>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.2886751345948129}
            - basis: "|0010111>"
              amplitude: {real: -0.5773502691896257, imaginary: 0.0000000000000000}
            - basis: "|0101101>"
              amplitude: {real: 0.6963106238227914, imaginary: -0.0000000000000000}
            - basis: "|1001011>"
              amplitude: {real: 0.3138229572304239, imaginary: -0.0000000000000000}
  - id: leaf-2
    setup_commands:
      - "qni state set 1.0000000000000000|0100000>"
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000000>"
              amplitude: {real: -0.3535533905932738, imaginary: 0.0000000000000000}
            - basis: "|0101101>"
              amplitude: {real: -0.0000000000000000, imaginary: -0.3198010745334157}
            - basis: "|0111010>"
              amplitude: {real: -0.7905694150420949, imaginary: -0.0000000000000000}
            - basis: "|1001011>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.3843530573929037}
  - id: leaf-3
    setup_commands:
      - "qni state set 1.0000000000000000|0110000>"
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000000>"
              amplitude: {real: -0.0000000000000000, imaginary: -0.4564354645876385}
            - basis: "|0101101>"
              amplitude: {real: 0.4128614119223852, imaginary: 0.0000000000000000}
            - basis: "|0111010>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.6123724356957945}
            - basis: "|1001011>"
              amplitude: {real: -0.4961976634488732, imaginary: -0.0000000000000000}
  - id: leaf-4
    setup_commands:
      - "qni state set 1.0000000000000000|1000000>"
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000000>"
              amplitude: {real: 0.4082482904638630, imaginary: 0.0000000000000000}
            - basis: "|1001011>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.3755338080994054}
            - basis: "|1011100>"
              amplitude: {real: 0.4472135954999579, imaginary: -0.0000000000000000}
            - basis: "|1100110>"
              amplitude: {real: 0.7016464154456233, imaginary: -0.0000000000000000}
  - id: leaf-5
    setup_commands:
      - "qni state set 1.0000000000000000|1010000>"
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000000>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.2041241452319315}
            - basis: "|1001011>"
              amplitude: {real: -0.1877669040497027, imaginary: 0.0000000000000000}
            - basis: "|1011100>"
              amplitude: {real: -0.0000000000000000, imaginary: -0.8944271909999159}
            - basis: "|1100110>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.3508232077228117}
  - id: leaf-6
    setup_commands:
      - "qni state set 1.0000000000000000|1100000>"
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000000>"
              amplitude: {real: -0.2886751345948129, imaginary: 0.0000000000000000}
            - basis: "|1001011>"
              amplitude: {real: -0.0000000000000000, imaginary: -0.2655425022718972}
            - basis: "|1100110>"
              amplitude: {real: 0.3100868364730212, imaginary: 0.0000000000000000}
            - basis: "|1110001>"
              amplitude: {real: -0.0000000000000000, imaginary: -0.8660254037844386}
  - id: leaf-7
    setup_commands:
      - "qni state set 1.0000000000000000|1110000>"
    checks:
      tolerance: 1e-8
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000000>"
              amplitude: {real: -0.0000000000000000, imaginary: -0.5000000000000000}
            - basis: "|1001011>"
              amplitude: {real: 0.4599331055038999, imaginary: 0.0000000000000000}
            - basis: "|1100110>"
              amplitude: {real: 0.0000000000000000, imaginary: 0.5370861555295746}
            - basis: "|1110001>"
              amplitude: {real: -0.5000000000000000, imaginary: 0.0000000000000000}
---

# 重み付き区間の和と差を読む変換

回路は 7 量子ビットからなる。ケットのビット順は左から q0, …, q6 とする。以下で $i$ は虚数単位、$\oplus$ はビットごとの排他的論理和を表す。

$0\le j<8$ の 3 桁の二進表示を $abc$（$a$ が最上位）とする。入力部分空間の基底は $|I_j\rangle=|abc0000\rangle$ である。出力ラベル $r$ の 3 桁の二進表示を $u v t$ とし、
$$|O_r\rangle=|u, v, t, u\oplus v, v\oplus t, u\oplus t, u\oplus v\oplus t\rangle$$
と定める。コンマはビットの区切りである。

重みを添字順に $(w_0,\ldots,w_7)=(1,2,3,5,4,1,2,6)$ とする。次の表は、隣り合う二つの区間の差に対応する出力ラベルを指定する。各区間は両端を含む。

| $r$ | 左区間 $L_r$ | 右区間 $R_r$ |
|---|---|---|
| 1 | 0 | 1 |
| 2 | 0,1 | 2,3 |
| 3 | 2 | 3 |
| 4 | 0,…,3 | 4,…,7 |
| 5 | 4 | 5 |
| 6 | 4,5 | 6,7 |
| 7 | 6 | 7 |

$W(A)=\sum_{k\in A}w_k$ とする。$h_{0j}=\sqrt{w_j/W(\{0,\ldots,7\})}$ とし、$r>0$ については $A=W(L_r),\ B=W(R_r)$ を使って
$$h_{rj}=\begin{cases}
-\sqrt{w_j B/[A(A+B)]} & j\in L_r,\\
\sqrt{w_j A/[B(A+B)]} & j\in R_r,\\
0 & \text{それ以外}
\end{cases}$$
と定める。$s(r)$ を $r$ の二進表示に含まれる 1 の数とする。達成すべき作用は
$$|I_j\rangle\longmapsto\sum_{r=0}^7 i^{j+s(r)}h_{rj}|O_r\rangle
\qquad(0\le j<8)$$
である。

指定した正規直交基底の任意の重ね合わせに、同じ回路で上の写像を複素線形に作用させること。式に現れない出力ケットの振幅は 0 とする。部分空間の外での作用は自由とする。位相は式のとおりに固定する。採点では各基底入力について全出力振幅を調べ、各振幅の実部と虚部それぞれの絶対誤差がともに `1e-8` 以下であることを求める。

使用できるゲートは `CNOT`、`CRy`、`S`、`Toffoli`、`X`、`Z`。制御はすべて正制御とし、一つの操作に指定する線は互いに異なるものとする。測定および追加の量子ビットは使用しない。提出形式は中立回路 JSON で、トップレベルの `operations` に操作を実行順に並べる。

中立回路 JSON の `operations` に操作を実行順に並べる。使用できるゲートは上で指定したものとし、採点器で同じゲートに正規化される別名も使える。空の JSON キー名は使用できない。

角度はラジアン単位の文字列で指定する。変数のない実数式に、指数表記を使わない整数・有限小数、`pi` または `π`、`sqrt`、`asin`、`acos`、`atan`、括弧、四則演算、単項符号を使える。`pi_4` のような分母付き表記は `pi/4` と同じ。式には円周率またはいずれかの逆三角関数を含める。十進小数で指定する場合は、例えば `0.375+0*pi` と書ける。角度式の上限は4,096文字、構文木の256節点、深さ64。括弧と単項符号の入れ子も深さに含める。提出した式と、採点器が分母付き円周率を除算に展開し、括弧を補った後の式の両方にこの構文上限が適用される。数値の読み取り、途中の演算、上下限の判定はいずれも倍精度の浮動小数点で行う。数値リテラルと各部分式の絶対値は100万以下とし、部分式の値が丸め後に非零なら絶対値が `1e-9` 以上、最終角度の絶対値は `32*pi` 以下とする。

v2 で検算する回路は256ステップ以内で、`qni check state` に渡す各 ket 表記は4,096バイト以内とする。
