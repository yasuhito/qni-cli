# 奇パリティ成分に載せる複素振幅

初期状態は `|00000>`。出力を次の式で定める。ここで `a,b,c` はそれぞれ 0 と 1 を取り、`⊕` は排他的論理和を表す。

\[
\sum_{a,b,c} A_a B_b C_c |abc\rangle\,|v_{a\oplus b\oplus c}\rangle\,|0\rangle,
\quad
A=(\sqrt 3,1)/2,\quad B=(1,1)/\sqrt 2,\quad C=(1,2)/\sqrt 5.
\]
\[
|v_0\rangle=|0\rangle,\qquad
|v_1\rangle=\frac{e^{i\pi/4}}{\sqrt 5}(|0\rangle+2i|1\rangle).
\]

`q3` に入るケット `v` をパリティで選び、奇パリティの枝全体にかかる \(e^{i\pi/4}\) も保持する。

ケットのビット順は左から `q0` 〜 `q4`。`q4` は補助ビットで、初期値と返却時の状態はともに `|0>`。全体位相は任意で、各成分の相対位相は指定どおりにする。使用できるゲートは `Ry`、`H`、`CNOT`、`CRy`、`S`、`T`。
