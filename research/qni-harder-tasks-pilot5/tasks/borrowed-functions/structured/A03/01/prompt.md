# 二つの巡回区間の継ぎ目

5量子ビットの計算基底を、左から $q_0,q_1,q_2,q_3,q_4$ の順に $|d,x_3,x_2,x_1,x_0\rangle=|d,x\rangle$ と書く。$x=8x_3+4x_2+2x_1+x_0$ とする。

整数点 $0,\ldots,11$ と $12,\ldots,15$ は、それぞれ独立した巡回区間をなす。$f(x)$ は $x$ と同じ区間にある次の整数点とし、各区間の右端の次はその区間の左端とする。任意の $d,x$ に対して次の作用を実現せよ。

$$
|d,x\rangle\longmapsto \lambda(x)|d,f(x)\rangle,\qquad
\lambda(x)=
\begin{cases}
-i & x=11,\\
 i & x=15,\\
 1 & \text{それ以外}.
\end{cases}
$$

借用線 $q_0$ の初期値 $d$ は任意の0または1で、出力は元の $d$ とする。使える線はこの5本である。重ね合わせ上の作用は線形に定め、全行列の共通位相も上式に固定する。

許可ゲートは`X(target)`、`H(target)`、`CNOT(control, target)`、`Phase(angle, target)`、`ControlledPhase(angle, control, target)`。提出形式は `operations` 配列を持つ回路 JSON とする。配列の各要素を1操作と数える。
