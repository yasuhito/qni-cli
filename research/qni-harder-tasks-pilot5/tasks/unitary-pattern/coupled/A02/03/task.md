---
id: harder-pilot5/unitary-pattern/coupled/A02/03
title: 境界に符号を持つ八点環
qubits: 5
available_gates:
  - H(target)
  - Phase(angle, target)
  - CNOT(control, target)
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
          - [1, "•", "P(pi/2)", 1, 1]
          - [1, "•", 1, "P(pi/4)", 1]
          - [1, "•", 1, 1, "P(pi/8)"]
          - [1, 1, "H", 1, 1]
          - [1, 1, "P(pi/2)", "•", 1]
          - [1, 1, "P(pi/4)", 1, "•"]
          - [1, 1, 1, "H", 1]
          - [1, 1, 1, "P(pi/2)", "•"]
          - [1, 1, 1, 1, "H"]
          - [1, 1, "P(pi/3)", 1, 1]
          - ["•", 1, "P(2*pi/3)", 1, 1]
          - [1, 1, 1, "P(pi/4)", 1]
          - [1, 1, "•", "P(pi/2)", 1]
          - ["X", "•", 1, 1, 1]
          - ["•", 1, "P(pi/4)", 1, 1]
          - ["•", 1, 1, "P(pi/2)", 1]
          - ["•", 1, 1, 1, "P(pi)"]
          - ["•", "P(pi/8)", 1, 1, 1]
          - ["X", "•", 1, 1, 1]
          - [1, 1, 1, 1, "H"]
          - [1, 1, 1, "P(-(pi/2))", "•"]
          - [1, 1, 1, "H", 1]
          - [1, 1, "P(-(pi/4))", 1, "•"]
          - [1, 1, "P(-(pi/2))", "•", 1]
          - [1, 1, "H", 1, 1]
          - [1, "•", 1, 1, "P(-(pi/8))"]
          - [1, "•", 1, "P(-(pi/4))", 1]
          - [1, "•", "P(-(pi/2))", 1, 1]
---

# 境界に符号を持つ八点環

入出力の計算基底を \(|a,b,x\rangle\) とする。左端が \(q_0\) で \(a=q_0,\ b=q_1\) はそれぞれ1ビット、環上の位置は \(x=4q_2+2q_3+q_4\) である。\(s=a\oplus b\) を0または1の整数とする。

\(E(r)=\exp(i\pi r)\) と書く。アドレス \(a\) ごとに4個の複素数を
\[
 (L_a(0),L_a(1),L_a(2),L_a(3))
 =\bigl(1,\ E((1+2a)/3),\ E(1/4),\ E((13+8a)/12)\bigr)
\]
で定める。各 \(d=0,1,2,3\) の係数は
\[
 c_d(a,b)=\frac14\sum_{h=0}^3 L_a(h)\,E\bigl(-(2h+b)d/4\bigr)
\]
である。任意の基底入力に対し、\(n_d=x+2d+s\) とおき、次の出力を実現せよ。
\[
 |a,b,x\rangle\ \longmapsto\
 \sum_{d=0}^3 c_d(a,b)\,(-1)^{b\lfloor n_d/8\rfloor}\,
 |a,b,\, n_d\bmod 8\rangle .
\]
剰余は \(0\) から \(7\) の代表元を使う。

5線はすべて入力と出力を兼ねる。初期化・返却する補助線はない。全32列とその線形結合に対し、行列全体に共通の位相因子を一つだけ許す。

使用できるゲートは `H(target)`、`Phase(angle, target)`、`CNOT(control, target)`、`ControlledPhase(angle, control, target)`。
操作数は提出 JSON の `operations` の各項目を1操作として数える。
