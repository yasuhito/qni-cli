# 半格子の周波数区間をもつ波束基底

8量子ビットの計算基底を $|x\rangle$ とします。線番号は0始まり、ket の左端は $q_0$ で、入力整数 $x$ と出力整数 $y$ の重みはともに $q_0$ から順に $128,64,32,16,8,4,2,1$ です。入力 $x$ が属する区間の左端 $B$ と幅 $L$ を次の表で定めます。

| 入力 $x$ | $B$ | $L$ |
| --- | ---: | ---: |
| $0\le x<128$ | 0 | 128 |
| $128\le x<192$ | 128 | 64 |
| $192\le x<256$ | 192 | 64 |

$n=x-B$ とし、区間内の周波数 $k=0,\ldots,L-1$ に対し、$j_L(k)=k$（$2k<L$）、$j_L(k)=k-L$（$2k\ge L$）と定めます。求める全行列の行 $y$、列 $x$ の成分は

$$
U_{yx}=\frac1{\sqrt{256L}}\sum_{k=0}^{L-1}
  \exp\!\left(2\pi i\left[
       \frac{(n+\tfrac12)j_L(k)}{L}
       -\frac{(B+k)y}{256}
  \right]\right)
$$

です。各入力 $|x\rangle$ に対する出力は $\sum_{y=0}^{255}U_{yx}|y\rangle$ であり、重ね合わせには線形に作用します。全8線に任意の入力を許します。補助線はなく、初期化・返却する線もありません。行列全体に一つの共通位相を掛ける自由だけを認め、区間をまたぐ列同士の相対位相も比較します。

許可ゲートは `X(target)`、`H(target)`、`ControlledPhase(angle, control, target)`、`CNOT(control, target)`、`CH(control, target)`、`SWAP(target1, target2)`、`CSWAP(control, target1, target2)` です。提出 JSON の `operations` の各要素を1操作と数えます。
