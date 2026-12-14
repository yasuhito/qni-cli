# 符号付き周波数表現での選択線の非可換回転

4量子ビットの回路を構成してください。番号は0始まりで、ket の左端が $q_0$ です。入力 $\lvert b,u\rangle$ では $b$ が $q_0$ に入り、$u$ は $q_1,q_2,q_3$ に重み $4,2,1$ で入ります。出力の同じ線にはそれぞれ $c$ と $(v+1)\bmod8$ を格納します。$b,c$ は $0,1$、$u,v$ は $0,\ldots,7$ を取ります。

$k=0,\ldots,7$ に対して $\theta_k=\pi(1+3k)/16,\ \phi_k=\pi(1+2k)/8$ とし、選択線に作用する行列を
$$
M_k=
\begin{pmatrix}
 e^{-i\phi_k/2} & 0\\
 0 & e^{i\phi_k/2}
\end{pmatrix}
\begin{pmatrix}
 \cos(\theta_k/2) & -\sin(\theta_k/2)\\
 \sin(\theta_k/2) & \cos(\theta_k/2)
\end{pmatrix}
$$
とします。行・列とも $0,1$ の順です。$\omega=e^{2\pi i/8}$ として、次の作用をすべての入力基底で実現してください。

$$
U\lvert b,u\rangle
= \frac18 \sum_{c=0}^{1}\sum_{v=0}^{7}
 \left[\sum_{k=0}^{7}
  \omega^{k\left((-1)^b u-(-1)^c v\right)}(M_k)_{cb}
 \right]\lvert c,(v+1)\bmod8\rangle .
$$

任意入力に線形に拡張し、行列全体に共通の全体位相を一つだけ許します。4線はすべて入出力線です。補助線に対する初期化・返却条件はありません。

使用できるゲートは X、H、ControlledPhase、CNOT、MCX、SWAP、Ry、Rz、CRy、CRz です。Ry と Rz は上の $M_k$ の右と左の因子に対応し、CRy と CRz はそれぞれの制御付きゲートです。ControlledPhase は制御線と対象線がともに $1$ の成分に、角度 $\vartheta$ に対して $e^{i\vartheta}$ を掛けます。制御ゲートは指定した制御線がすべて $1$ のときに有効です。
