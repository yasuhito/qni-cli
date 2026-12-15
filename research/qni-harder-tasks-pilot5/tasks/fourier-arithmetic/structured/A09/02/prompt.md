# 周期の切り替わる干渉和

入力も出力も7量子ビットで、番号は0始まり、ket の左端は q0 である。$|c,x,y\rangle$ の各座標を $c=q_0$、$x=4q_1+2q_2+q_3$、$y=4q_4+2q_5+q_6$ と読む。全線が任意入力を受け取る。補助線はなく、初期化・返却の条件はない。

入力座標 $c$ に対して $N=4\cdot 2^c$ とし、$x=eN+j$ と一意に書く（$0\le j<N$）。入力 $|c,eN+j,y\rangle$ から出力 $|c,eN+t,v\rangle$（$0\le t<N$、$0\le v<8$）への振幅を次の数にせよ。
$$
\frac{1}{N}
\sum_{\substack{0\le k<N\\ v\equiv(1+2k)y+2k\pmod 8}}
\exp\!\left(2\pi i\left[\frac{k^2}{16}+\frac{(j-t)k}{N}\right]\right).
$$
和に該当する整数がなければ振幅は0である。$c$ または商 $e$ が変わる出力の振幅も0とする。これを全計算基底に対して同時に満たし、任意の入力に線形に作用する回路を求めよ。ユニタリ行列全体を一つの共通位相因子まで照合する。

許可ゲートは `H(target)`、`CH(control, target)`、`CNOT(control, target)`、`Toffoli(control1, control2, target)`、`MCX(controls, target)`、`Phase(angle, target)`、`ControlledPhase(angle, control, target)`、`SWAP(target1, target2)`、`CSWAP(control, target1, target2)`。提出 JSON の `operations` の各要素を1操作と数える。
