---
id: harder-pilot5/unitary-pattern/coupled/A02/04
title: 二次式で配置した四点間の複素振幅
qubits: 5
available_gates:
  - H(target)
  - Ry(angle, target)
  - Rz(angle, target)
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
        qubits: 5
        cols:
          - ["•", 1, "•", "X", 1]
          - [1, "•", "X", "•", 1]
          - [1, 1, "•", "•", "X"]
          - [1, "•", 1, "•", "X"]
          - ["•", 1, "•", 1, "X"]
          - [1, 1, 1, "H", 1]
          - [1, 1, "X", "•", 1]
          - [1, 1, 1, "H", 1]
          - [1, "•", "Z", 1, 1]
          - ["•", 1, "X", 1, 1]
          - [1, 1, "X", 1, "•"]
          - [1, 1, "Rz(-(atan(2)))", 1, 1]
          - [1, 1, "Ry(-(acos(3/sqrt(29))))", 1, 1]
          - [1, 1, "Rz(-2*atan(sqrt(29)))", 1, 1]
          - [1, 1, "Ry(acos(3/sqrt(29)))", 1, 1]
          - [1, 1, "Rz(atan(2))", 1, 1]
          - [1, 1, "X", 1, "•"]
          - ["•", 1, "X", 1, 1]
          - [1, "•", "Z", 1, 1]
          - [1, 1, 1, "H", 1]
          - [1, 1, "X", "•", 1]
          - [1, 1, 1, "H", 1]
          - ["•", 1, "•", 1, "X"]
          - [1, "•", 1, "•", "X"]
          - [1, 1, "•", "•", "X"]
          - [1, "•", "X", "•", 1]
          - ["•", 1, "•", "X", 1]
---

# 二次式で配置した四点間の複素振幅

5量子ビットの入出力に次のラベルを使う。\(a,b,u,v,t\) は各1ビットで、\(\oplus\) は2を法とする加算、積はビットの積とする。
\[
 \begin{aligned}
 x_0 &= u\oplus bv,\\
 x_1 &= v\oplus ax_0,\\
 x_2 &= t\oplus au\oplus bv\oplus uv,\\
 |a,b;u,v,t\rangle &:= |a\,b\,x_0\,x_1\,x_2\rangle .
 \end{aligned}
\]
等号右辺の左端が \(q_0\)、右端が \(q_4\) である。物理ビット列を整数で読むときの重みは左から \(16,8,4,2,1\) とする。

\(a,b,t\) を固定した式の中で \(B_{jk}=|a,b;u\oplus j,v\oplus k,t\rangle\) と略記する。任意の \(a,b,u,v,t\) に対し、入力 \(B_{00}\) の出力を
\[
 \frac{B_{00}
       +2i(-1)^b B_{10}
       +3i(-1)^{u+a+t} B_{01}
       -4(-1)^{u+a+b+t} B_{11}}{\sqrt{30}}
\]
とせよ。符号の指数に現れる \(u\) は入力の値である。

5線の初期値は任意で、初期化・返却する補助線はない。上の32通りの作用を線形に拡張し、全行列に共通の位相因子を一つだけ許す。

使用できるゲートは `H(target)`、`Ry(angle, target)`、`Rz(angle, target)`、`CNOT(control, target)`、`CZ(control, target)`、`Toffoli(control1, control2, target)`。
操作数は提出 JSON の `operations` の各項目を1操作として数える。
