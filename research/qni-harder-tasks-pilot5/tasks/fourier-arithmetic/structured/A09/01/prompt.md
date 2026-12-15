# 三角数の等位線

7量子ビットの任意の入力に作用する回路を求めよ。番号は0始まりで、ket の左端が q0 である。入力を $|c,x,y\rangle$ と書く。$c=q_0$、$x=4q_1+2q_2+q_3$、$y=4q_4+2q_5+q_6$ とし、出力にも同じ重みを用いる。7本とも入出力線で、初期値を指定する補助線や返却用の借用線はない。

$[a]_8$ を $a$ の法8での最小非負剰余とする。$T(n)=n(n+1)/2$、$w=[y+T(x)]_8$、$b=(c+w)\bmod 2$、$\omega=\exp(2\pi i/8)$ とおく。各基底入力に対する目標出力は
$$
\sum_{t=0}^7 \omega^{w(x+2t)} B_b(t,x)
\,|c,t,[w-T(t)]_8\rangle,
\qquad
B_b(t,x)=
\begin{cases}
\delta_{t,x} & b=0,\\
\omega^{tx}/\sqrt 8 & b=1 .
\end{cases}
$$
$\delta_{t,x}$ は $t=x$ のとき1、それ以外で0である。任意の重ね合わせへの作用は線形に定める。128列すべての相対位相を保ち、行列全体に共通な位相因子を一つだけ許す。

許可ゲートは `CH(control, target)`、`CNOT(control, target)`、`Toffoli(control1, control2, target)`、`MCX(controls, target)`、`ControlledPhase(angle, control, target)`、`CSWAP(control, target1, target2)`。提出 JSON の `operations` の各要素を1操作と数える。
