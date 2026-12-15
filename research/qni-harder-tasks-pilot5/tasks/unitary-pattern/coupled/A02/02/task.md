---
id: harder-pilot5/unitary-pattern/coupled/A02/02
title: 移動する三角形に関する反射
qubits: 5
available_gates:
  - X(target)
  - H(target)
  - Ry(angle, target)
  - Phase(angle, target)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
  - ControlledPhase(angle, control, target)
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
          - ["•", "•", 1, 1, "X"]
          - [1, "•", 1, "X", 1]
          - ["•", 1, 1, "X", 1]
          - [1, "•", "X", 1, 1]
          - [1, "•", 1, 1, "P(-(-pi/2))"]
          - ["•", 1, 1, 1, "P(-(pi))"]
          - ["•", 1, 1, "P(-(pi))", 1]
          - [1, 1, 1, "P(-(pi/2))", 1]
          - [1, 1, "X", 1, 1]
          - [1, 1, "•", "X", 1]
          - [1, 1, 1, "•", "X"]
          - [1, 1, "•", "X", 1]
          - [1, 1, 1, "Ry(-(-atan(3/2)))", 1]
          - [1, 1, "•", "X", 1]
          - [1, 1, 1, "Ry(-(atan(3/2)))", 1]
          - [1, 1, "Ry(-(2*acos(1/sqrt(14))))", 1, 1]
          - [1, 1, "X", 1, 1]
          - [1, 1, 1, "X", 1]
          - [1, 1, 1, 1, "X"]
          - [1, 1, 1, 1, "H"]
          - [1, 1, "•", "•", "X"]
          - [1, 1, 1, 1, "H"]
          - [1, 1, 1, 1, "X"]
          - [1, 1, 1, "X", 1]
          - [1, 1, "X", 1, 1]
          - [1, 1, "Ry(2*acos(1/sqrt(14)))", 1, 1]
          - [1, 1, 1, "Ry(atan(3/2))", 1]
          - [1, 1, "•", "X", 1]
          - [1, 1, 1, "Ry(-atan(3/2))", 1]
          - [1, 1, "•", "X", 1]
          - [1, 1, 1, "•", "X"]
          - [1, 1, "•", "X", 1]
          - [1, 1, "X", 1, 1]
          - [1, 1, 1, "P(pi/2)", 1]
          - ["•", 1, 1, "P(pi)", 1]
          - ["•", 1, 1, 1, "P(pi)"]
          - [1, "•", 1, 1, "P(-pi/2)"]
          - [1, "•", "X", 1, 1]
          - ["•", 1, 1, "X", 1]
          - [1, "•", 1, "X", 1]
          - ["•", "•", 1, 1, "X"]
---

# 移動する三角形に関する反射

5線の入出力を左から \(|a,b,x\rangle\) と書く。\(a=q_0,\ b=q_1\) は各1ビット、\(x=q_2q_3q_4\) は左から重み \(4,2,1\) の3ビット列である。\(\oplus\) はビットごとの排他的論理和を表す。

各 \(a,b\) に対し、3ビット列 \(m=(b,a\oplus b,ab)\) を定める。振幅関数 \(v_{ab}(y)\) は次の3点で表の値をとり、それ以外の点ではゼロとする。

| \(y\) | \(\sqrt{14}\,v_{ab}(y)\) |
|---|---|
| \(m\oplus 100\) | \(1\) |
| \(m\oplus 010\) | \(2i(-1)^a\) |
| \(m\oplus 001\) | \(3(-1)^{a+b}i^b\) |

32個の計算基底入力のそれぞれに対し、次の出力を実現せよ。上線は複素共役を表す。
\[
 |a,b,x\rangle\ \longmapsto\
 \sum_{y=0}^7\left(\delta_{yx}-2v_{ab}(y)\overline{v_{ab}(x)}\right)|a,b,y\rangle .
\]
ここで \(y\) は3ビット表現を用い、\(\delta_{yx}\) は \(y=x\) のとき1、それ以外で0である。

任意の入力の重ね合わせに線形に作用すること。補助線はなく、5線に初期値の指定はない。全行列に共通の位相因子を一つだけ許す。

使用できるゲートは `X(target)`、`H(target)`、`Ry(angle, target)`、`Phase(angle, target)`、`CNOT(control, target)`、`Toffoli(control1, control2, target)`、`ControlledPhase(angle, control, target)`。
操作数は提出 JSON の `operations` の各項目を1操作として数える。
