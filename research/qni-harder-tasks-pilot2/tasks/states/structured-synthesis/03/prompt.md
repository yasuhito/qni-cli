# 複素方向の成分だけを反転する状態

5線を $|00000\rangle$ から始める。番号は0始まり、ket の左端は $q_0$ とする。$q_0$ から $q_3$ がデータ線で、データ ket の重みは左から $8,4,2,1$。右端の補助線 $q_4$ は $|0\rangle$ で始め、データから分離した $|0\rangle$ に戻す。

データの4線で考える。最初の3ビットを $x,y,z$ とし、

$$
|w\rangle=\frac1{\sqrt{50}}\sum_{x,y,z\in\{0,1\}}
(2-x)i^y(1+z)\,|x\,y\,z\,(x\oplus y\oplus z)\rangle,\qquad
|v\rangle=\frac{2|0000\rangle+i|1010\rangle}{\sqrt5}
$$

とする。$P=|w\rangle\langle w|$ とするとき、出力データの規格化状態 $|\psi\rangle$ は次を満たさなければならない。

$$
(I-P)|\psi\rangle=(I-P)|v\rangle,\qquad
\langle w|\psi\rangle=-\langle w|v\rangle.
$$

これらの等式は共通の位相も固定する。求める5線の出力は $|\psi\rangle\otimes|0\rangle$ である。

許可ゲートは $X$、$H$、$Z$、$Ry(\theta)$、Phase$(\theta)$、CNOT、MCX。$Ry(\theta)=e^{-i\theta Y/2}$ であり、Phase は対象が1の成分に $e^{i\theta}$ を掛ける。MCX は指定した全制御が1のときに対象を反転する。中立回路 JSON で提出せよ。
