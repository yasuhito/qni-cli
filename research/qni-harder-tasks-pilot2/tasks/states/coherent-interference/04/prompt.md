# 一点位相欠陥を往復する量子ウォーク

5量子ビットを \(|00000\rangle\) から始める。番号は0始まりで、ket の左から \(q_0,q_1,q_2,q_3,q_4\) とする。\(q_0\) はコイン \(c\)、\(q_1,q_2,q_3\) は巡回位置 \(x\in\{0,\ldots,7\}\) を左から重み \(4,2,1\) で表す。最後の \(q_4\) は \(|0\rangle\) から始まる補助線で、出力で \(|0\rangle\) に返す。

コインの行列 \(C\) は行と列を \(0,1\) の順に並べる。\(i\) は虚数単位とする。1歩の演算子 \(W\) と、位置に依存する対角演算子 \(D\) を次で定める。

\[
C=\frac12\begin{pmatrix}\sqrt3&i\\i&\sqrt3\end{pmatrix},\qquad
W|c\rangle|x\rangle=\sum_{d=0}^1 C_{dc}|d\rangle|x+1-2d\bmod 8\rangle,
\]
\[
D|c\rangle|x\rangle=
\begin{cases}
i|c\rangle|x\rangle & x=0,\\
|c\rangle|x\rangle & x\ne 0.
\end{cases}
\]

出力のコインと位置を \((W^\dagger)^2 D W^2 |0\rangle|0\rangle\) にせよ。演算子の積は右から作用する。相対位相と零振幅を保ち、5線全体の全体位相を一つ許容する。

許可ゲートは X、Rx、Phase、CNOT、Toffoli、MCX。\(R_x(\theta)=e^{-i\theta X/2}\) とし、Phase は \(|1\rangle\) に \(e^{i\theta}\) を掛ける。制御付きゲートは全制御ビットが1で作用する。測定やリセットを使わず、中立回路 JSON で提出する。
