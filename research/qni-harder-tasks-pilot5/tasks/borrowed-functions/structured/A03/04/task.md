---
id: harder-pilot5/borrowed-functions/structured/A03/04
title: 区画の反射と一周の符号
qubits: 7
available_gates:
  - H(target)
  - CNOT(control, target)
  - Phase(angle, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: unitary
      up_to_global_phase: false
      reference_circuit:
        qubits: 7
        cols:
          - [1, 1, "•", 1, 1, "•", "P(pi)"]
          - [1, "•", 1, 1, 1, "P(pi)", 1]
          - [1, "•", "•", 1, 1, 1, "P(pi)"]
          - ["P(pi)", 1, 1, 1, 1, 1, 1]
          - ["•", 1, 1, 1, "P(pi)", 1, 1]
          - ["•", 1, "P(pi)", 1, 1, 1, 1]
          - ["•", 1, "•", 1, 1, 1, "P(pi)"]
          - ["•", 1, "•", 1, 1, "P(pi)", 1]
          - ["•", "P(pi)", 1, 1, 1, 1, 1]
          - ["•", "•", "P(pi)", 1, 1, 1, 1]
          - [1, 1, "•", 1, 1, "X", "•"]
          - [1, "•", 1, 1, 1, "X", 1]
          - ["•", 1, 1, 1, 1, "X", 1]
          - ["•", 1, "•", 1, 1, "X", 1]
          - [1, 1, "•", 1, 1, 1, "X"]
          - ["•", 1, 1, 1, 1, 1, "X"]
          - ["•", 1, 1, 1, "X", 1, 1]
---

# 区画の反射と一周の符号

円周を4区画に分け、区画番号を $0,1,2,3$ とする。7量子ビットの ket は左端の $q_0$ から右端の $q_6$ まで順に $(s,a_1,a_0,d,t,b_1,b_0)$ を表す。区画番号の二つのレジスタは $a=2a_1+a_0$、$b=2b_1+b_0$ と読む。$s,t$ はそれぞれ1ビットの向きのラベルである。

全ての基底入力 $|s,a,d,t,b\rangle$ に対し、整数 $j$ を $s=0$ のとき $a+b$、$s=1$ のとき $a-b-1$ とする。$j=4w+r$ を満たす整数 $w$ と $0\le r<4$ をとり、次の出力を同じビット配置で実現せよ。
$$
|s,a,d,t,b\rangle\longmapsto
 (-1)^{w+st}|s,a,d,s\mathbin{\oplus}t,r\rangle .
$$
ここで $st$ は整数の積、$\oplus$ は排他的論理和である。負の $j$ にも上の余りの範囲を用いる。

借用線 $q_3$ の入力 $d$ は任意の0または1であり、出力は元の値とする。追加の線は使えない。任意の重ね合わせにも線形に作用させる。全基底入力間の相対位相と行列全体の共通位相を上式に固定する。

許可ゲートは`H(target)`、`CNOT(control, target)`、`Phase(angle, target)`。提出形式は `operations` 配列を持つ回路 JSON とする。配列の各要素を1操作と数える。
