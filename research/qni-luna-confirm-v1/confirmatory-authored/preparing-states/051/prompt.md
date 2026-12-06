# 混合状態の平方根を二組の振幅にする

入力は `|0000>`。`q0,q1` を系、`q2,q3` を参照系とする。次の正規直交ベクトルを各組の計算基底で定める。

\[
\begin{aligned}
|u_0\rangle&=(|00\rangle+i|11\rangle)/\sqrt2,\\
|u_1\rangle&=(\sqrt3|01\rangle+i|10\rangle)/2,\\
|u_2\rangle&=(-|00\rangle+i|11\rangle)/\sqrt2,\\
|u_3\rangle&=(-|01\rangle+i\sqrt3|10\rangle)/2.
\end{aligned}
\]

系の混合状態の固有値を上の順で \((1,4,9,16)/30\) とする。固有値の正の平方根を係数にし、系の固有ベクトルと参照系でのその複素共役を組にした、以下の純粋状態を準備する。星印は計算基底での係数の複素共役を表す。

\[
|\psi\rangle=\frac{1}{\sqrt{30}}\sum_{j=0}^{3}(j+1)|u_j\rangle\otimes|u_j^*\rangle.
\]

ケットのビット順は左から `q0` 〜 `q3`。補助ビットは使わない。全体位相は任意で、各成分の相対位相は指定どおりにする。使用できるゲートは `Ry`、`CRy`、`CNOT`、`S`、`Phase`。
