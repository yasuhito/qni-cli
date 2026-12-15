# 二次置換の余弦・正弦行列

全7線の任意の基底入力を $|d,n\rangle$、基底出力を $|e,m\rangle$ と書く。量子ビット番号は0始まりで、ket の左端が q0。第1座標は q0 の1ビット、第2座標は q1 から q6 に重み $32,16,8,4,2,1$ を割り当てた整数であり、入出力に共通である。補助線も借用線もなく、初期化や返却を指定する線はない。

$p(n)$ を $n+2n^2$ の法64における最小非負剰余、$\theta_{m,n}=2\pi m p(n)/64$ とする。出力を行、入力を列としたとき、求める行列 $U$ の成分は
$$
\langle e,m|U|d,n\rangle=
\begin{cases}
\cos(\theta_{m,n})/8 & e=d,\\
i\sin(\theta_{m,n})/8 & e\ne d .
\end{cases}
$$
この行列で定まる作用を任意の重ね合わせ上で実装せよ。照合では行列全体に対する共通の位相因子を一つだけ許し、各列の間の相対位相も検査する。

許可ゲートは `X(target)`、`H(target)`、`CNOT(control, target)`、`Toffoli(control1, control2, target)`、`MCX(controls, target)`、`ControlledPhase(angle, control, target)`、`SWAP(target1, target2)`。提出 JSON の `operations` の各要素を1操作と数える。
