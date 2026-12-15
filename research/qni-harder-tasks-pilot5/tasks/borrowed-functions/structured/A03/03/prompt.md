# 重み付きの向きをもつ補集合

4個の位置を $0,1,2,3$ とし、$x_j=1$ の位置の集合を $S$ と書く。5量子ビットの ket は左端が $q_0$、右端が $q_4$ で、番号順の内容は $(x_0,x_1,d,x_2,x_3)$ である。集合の整数マスクは $8x_0+4x_1+2x_2+x_3$ とする。$|S;d\rangle$ はこの配置の ket を表す。

任意の $S,d$ を入力とする。$|S|\ne 2$ なら、出力は位相も含めて $|S;d\rangle$ とする。$|S|=2$ なら $T=\{0,1,2,3\}\setminus S$ と置き、
$$
I(S,T)=\bigl|\{(j,k)\in S\times T:j>k\}\bigr|,\qquad
E(R)=[\{0,2\}\subseteq R]+2[\{2,3\}\subseteq R]
$$
を用いて
$$
|S;d\rangle\longmapsto
 (-1)^{I(S,T)}\exp\!\left(\frac{i\pi}{4}(E(T)-E(S))\right)|T;d\rangle
$$
とせよ。角括弧は条件の指示関数である。

借用線 $q_2$ は初期値 $d=0,1$ のどちらも許し、その値を出力に返す。他の補助線は使わない。全ての基底への作用を線形に拡張し、行列全体の位相まで指定どおりに実現すること。

許可ゲートは`X(target)`、`H(target)`、`CNOT(control, target)`、`ControlledPhase(angle, control, target)`。提出形式は `operations` 配列を持つ回路 JSON とする。配列の各要素を1操作と数える。
