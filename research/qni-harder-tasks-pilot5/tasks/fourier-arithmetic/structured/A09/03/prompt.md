# 法13の乗法軌道

7量子ビットの ket を $|x,y\rangle$ と書く。番号は0から始まり、左端が q0 である。入出力とも $x=8q_0+4q_1+2q_2+q_3$、$y=4q_4+2q_5+q_6$ とする。どの線の入力値も任意であり、初期化または返却を要する補助線はない。$[a]_m$ は $a$ の法 $m$ での最小非負剰余を表す。

$1\le x\le12$ では、$x,[3x]_{13},[9x]_{13}$ の最小値を $r$ とする。$z_t=[3^t r]_{13}$（$t=0,1,2$）とし、$x=z_j$ となる一意な $j\in\{0,1,2\}$ を用いる。求める出力は
$$
|x,y\rangle\ \longmapsto\ 
\frac{1}{\sqrt3}\sum_{t=0}^2
\exp\!\left(\frac{2\pi i}{3}(-1)^y jt\right)
|z_t,[y+z_t]_8\rangle .
$$
残る4値 $x\in\{0,13,14,15\}$ に対しては $|x,[y+x]_8\rangle$ が出力である。7量子ビット全域でこの線形変換を実装せよ。基底入力の間の相対位相も条件に含め、128列からなる行列に共通の全体位相だけを許す。

許可ゲートは `X(target)`、`CH(control, target)`、`CNOT(control, target)`、`Toffoli(control1, control2, target)`、`MCX(controls, target)`、`ControlledPhase(angle, control, target)`、`CRy(angle, control, target)`。提出 JSON の `operations` の各要素を1操作と数える。
