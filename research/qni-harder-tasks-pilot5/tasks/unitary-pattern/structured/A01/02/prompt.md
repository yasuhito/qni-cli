# 巡回番号を持つ三点鏡映

4量子ビットの任意入力に作用するユニタリを求めよ。ket の左端から $q_0,q_1,q_2,q_3$ の順に並べ、基底を $|k,z\rangle$ と書く。$k=2q_0+q_1$、$z=2q_2+q_3$ で、全体の基底番号は $4k+z$ とする。入出力ともこの4本を使い、初期化・返却する補助線はない。

列 $|k,z\rangle$ の出力は、同じ $k$ を持つ行に限る。列の局所番号を $t=(z-k)\bmod 4$、行 $|k,z'\rangle$ の局所番号を $s=(z'-k)\bmod 4$ とする。剰余は $0,1,2,3$ で表す。$\omega=e^{i\pi/4}$ とおき、番号 $0,1,2$ に順に複素数
$$
(w_0,w_1,w_2)=\tfrac12\bigl(1,\ i^{1+k},\ \sqrt 2\,\omega^{3-2k}\bigr)
$$
を割り当てる。行 $s$、列 $t$ の成分は
$$
B^{(k)}_{st}=
\begin{cases}
\delta_{st}-2w_s\overline{w_t} & s,t\in\{0,1,2\},\\
-i & s=t=3,\\
0 & \text{その他}
\end{cases}
$$
とする。$\delta_{st}$ はクロネッカーのデルタ、上線は複素共役である。異なる $k$ を結ぶ成分はすべて0とし、全16列の間の相対位相も含めて実現すること。行列全体に共通する一つの位相を許す。

許可ゲートは `X(target)`、`Phase(angle, target)`、`Ry(angle, target)`、`CNOT(control, target)`、`Toffoli(control1, control2, target)`。提出は中立回路 JSON とし、`operations` の各項目を1操作と数える。
