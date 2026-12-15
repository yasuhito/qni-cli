---
id: harder-pilot5/unitary-pattern/structured/A01/03
title: 八地点環の両隣ブロック
qubits: 4
available_gates:
  - X(target)
  - H(target)
  - Phase(angle, target)
  - Ry(angle, target)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: unitary
      up_to_global_phase: true
      reference_circuit:
        qubits: 4
        cols:
          - [1, 1, 1, "P(0.78539816339744828)"]
          - [1, "•", 1, "P(3.14159265358979312)"]
          - [1, 1, "•", "P(1.57079632679489656)"]
          - [1, 1, 1, "H"]
          - [1, 1, 1, "P(1.57079632679489656)"]
          - ["•", 1, 1, "P(3.14159265358979312)"]
          - [1, "•", 1, "P(1.57079632679489656)"]
          - [1, 1, "•", "P(0.78539816339744828)"]
          - ["X", "•", "•", 1]
          - [1, "X", "•", 1]
          - [1, 1, "X", 1]
          - [1, "X", 1, "•"]
          - ["X", "•", 1, "•"]
          - [1, 1, 1, "Ry(1.85459043600322460)"]
          - ["•", 1, 1, "Ry(0.49741997818704542)"]
          - [1, 1, 1, "P(0.78539816339744828)"]
          - ["•", 1, 1, "P(3.14159265358979312)"]
          - [1, "•", 1, "P(1.57079632679489656)"]
          - [1, 1, "•", "P(0.78539816339744828)"]
---

# 八地点環の両隣ブロック

8地点の環の各地点に2種類の基底がある。4量子ビットの ket を左端から $q_0,q_1,q_2,q_3$ と読み、入力を $|x,b\rangle$、出力を $|y,r\rangle$ と書く。地点番号は先頭3ビットを重み $4,2,1$ で読んだ整数、末尾のビットは種類 $0,1$ である。基底番号は入力側で $2x+b$、出力側で $2y+r$。任意の入力を対象とし、初期化・返却する補助線はない。

行 $|y,r\rangle$、列 $|x,b\rangle$ の成分は、$y=x+1-2j\pmod 8$ を満たす $j\in\{0,1\}$ があるときだけ非零である。地点 $y$ に応じて二つの正数を定める。
$$
(h_y,k_y)=
\begin{cases}
(3/5,4/5) & 0\le y\le3,\\
(5/13,12/13) & 4\le y\le7 .
\end{cases}
$$
$\omega=e^{i\pi/4}$ として、非零成分は
$$
U_{(y,r),(x,b)}
=\frac{(-1)^{j(b+1-r)}}{\sqrt2}\,
\omega^{(2x+1)b+(x+2)j+(y+1)r}
\begin{cases}
h_y & r=j,\\
k_y & r\ne j .
\end{cases}
$$
指定した全16列を持つユニタリを実現せよ。列間の相対位相も指定どおりとし、全行列に共通の位相因子を一つだけ許す。

許可ゲートは `X(target)`、`H(target)`、`Phase(angle, target)`、`Ry(angle, target)`、`CNOT(control, target)`、`Toffoli(control1, control2, target)`。提出は中立回路 JSON とし、`operations` の各項目を1操作と数える。
