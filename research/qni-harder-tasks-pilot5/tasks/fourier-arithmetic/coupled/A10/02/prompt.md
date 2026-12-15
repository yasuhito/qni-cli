# 移動する半周期の二次位相核

2ビットの枝番号 $b=2q_0+q_1$ と6ビットの座標 $x=\sum_{j=2}^{7}2^{7-j}q_j$ を使います。入力 $|b,x\rangle$ の線番号は0始まりで、ket は左端の $q_0$ から $q_7$ までを順に並べます。出力 $|b,y\rangle$ の座標 $y$ も $x$ と同じ重みです。

枝 $b$ 上で入力 $x$ から出力 $y$ へ移る振幅を次のように指定します。$0\le k<64$ に対して、整数 $k+13+8b$ が長さ32の区間の境界を何回越えたかを指数に用います。

$$
K_b(y,x)=\frac1{64}\sum_{k=0}^{63}
  (-1)^{\lfloor(k+13+8b)/32\rfloor}
  \exp\!\left(\frac{2\pi i}{64}\bigl(5k^2+k(x-y)\bigr)\right).
$$

すべての $b,x$ に対し、目標出力は $\sum_{y=0}^{63}K_b(y,x)|b,y\rangle$ です。入力は全8量子ビット上の任意の状態を取り、基底以外では線形に作用します。補助線はなく、初期化・返却の条件はありません。行列全体に同じ位相を一つ掛ける自由だけを認めます。枝間および基底入力間の相対位相を含めて一致させてください。

許可ゲートは `X(target)`、`H(target)`、`Z(target)`、`Phase(angle, target)`、`ControlledPhase(angle, control, target)`、`CNOT(control, target)`、`Toffoli(control1, control2, target)`、`MCX(controls, target)`、`SWAP(target1, target2)` です。提出 JSON の `operations` の各要素を1操作と数えます。
