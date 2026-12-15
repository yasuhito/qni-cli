---
id: harder-pilot5/unitary-pattern/coupled/A02/01
title: 四元体の放物線から直線への変換
qubits: 6
available_gates:
  - Z(target)
  - S(target)
  - H(target)
  - CNOT(control, target)
  - CZ(control, target)
  - Toffoli(control1, control2, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: unitary
      up_to_global_phase: true
      reference_circuit:
        qubits: 6
        cols:
          - ["•", 1, "•", 1, "X", 1]
          - ["•", 1, 1, "•", "X", 1]
          - [1, "•", "•", 1, "X", 1]
          - ["•", 1, "•", 1, 1, "X"]
          - [1, "•", 1, "•", 1, "X"]
          - [1, 1, "•", 1, "X", 1]
          - [1, 1, "•", 1, 1, "X"]
          - [1, 1, 1, "•", 1, "X"]
          - ["•", 1, 1, 1, "Z", 1]
          - ["•", 1, 1, 1, 1, "Z"]
          - [1, "•", 1, 1, "Z", 1]
          - [1, 1, 1, "S", 1, 1]
          - [1, 1, "Z", 1, 1, 1]
          - [1, 1, "X", "•", 1, 1]
          - [1, 1, "•", "X", 1, 1]
          - [1, 1, "H", 1, 1, 1]
          - [1, 1, 1, "H", 1, 1]
          - [1, 1, "•", 1, "Z", 1]
          - [1, 1, "•", 1, 1, "Z"]
          - [1, 1, 1, "•", "Z", 1]
          - ["•", 1, "•", 1, "X", 1]
          - ["•", 1, 1, "•", "X", 1]
          - [1, "•", "•", 1, "X", 1]
          - ["•", 1, "•", 1, 1, "X"]
          - [1, "•", 1, "•", 1, "X"]
          - [1, 1, "•", 1, "X", 1]
          - [1, 1, 1, "•", 1, "X"]
          - ["•", 1, 1, 1, "X", 1]
          - ["•", 1, 1, 1, 1, "X"]
          - [1, "•", 1, 1, 1, "X"]
---

# 四元体の放物線から直線への変換

6量子ビットの計算基底を \(|a,x,y\rangle\) と書く。左端を \(q_0\) とし、順に \((q_0,q_1),(q_2,q_3),(q_4,q_5)\) を一組とする。各組のビット \((h,l)\) は体 \(F=\mathbb F_2[\alpha]/(\alpha^2+\alpha+1)\) の元 \(w=h\alpha+l\) を表す。同じビット列の整数値を \(\nu(w)=2h+l\) とする。体のトレースは \(\operatorname{Tr}(w)=w+w^2\in\{0,1\}\) である。

各入力について \(b=y+ax+x^2\) とおく。求める出力は
\[
 |a,x,y\rangle\ \longmapsto\
 \frac{i^{\nu(x)}}{2}\sum_{z\in F}
 (-1)^{\operatorname{Tr}((x+b)z+ab)}
 |a,z,\,b+(a+1)z+a^2\rangle .
\]
ket のラベルとトレースの中では \(F\) の加算・乗算を使う。

全64個の基底入力にこの式を適用し、任意の重ね合わせには線形に作用させる。6線すべてが入出力で、補助線の初期化・返却はない。全行列に共通の位相因子を一つだけ許す。

使用できるゲートは `Z(target)`、`S(target)`、`H(target)`、`CNOT(control, target)`、`CZ(control, target)`、`Toffoli(control1, control2, target)`。
操作数は提出 JSON の `operations` の各項目を1操作として数える。
