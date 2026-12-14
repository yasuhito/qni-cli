# 独立導出

$F_8\lvert x\rangle=8^{-1/2}\sum_k\omega^{kx}\lvert k\rangle$ とする。$k=\ell$ と $k=\ell+4$ を入れ替える置換 $J_\ell$ は、この一対の反対称モード $\lvert a_\ell\rangle=(\lvert\ell\rangle-\lvert\ell+4\rangle)/\sqrt2$ を $-1$ 倍し、直交補空間を保つ。逆変換すると

$$
 \langle z\rvert F_8^\dagger\lvert a_\ell\rangle
 =\frac{\omega^{-\ell z}}4(1-(-1)^z)
 =\begin{cases}
 \frac12\omega^{-\ell z}&(z\text{ が奇数}),\\
 0&(z\text{ が偶数})
 \end{cases}
$$

なので、$F_8^\dagger J_\ell F_8=I_8-2\lvert v_\ell\rangle\langle v_\ell\rvert$ が成り立つ。$Y$ の $F_4$ は各 $\ell$ の係数 $e^{2\pi i y\ell/4}/2$ を生成する。

置換は、$k$ の下位2桁に $\ell$ を一時的に XOR して一致を2個のゼロとして検出し、その条件で $k$ の最上位桁を反転する。下位の2桁は元に戻す。$F_4$ の4操作、$F_8,F_8^\dagger$ の各7操作、置換の9操作で計27操作。正符号 $F_8,F_4$ は上位からの $H$ と距離 $d$ の制御位相 $\pi/2^d$、最後の線順反転で作り、逆変換はゲートの逆順と角度の反転で得る。

採点用回路は計算基底での反射を使う。初期ベクトル $\lvert001\rangle_X$ の上位2桁に $H$ を掛けると奇数4点の一様和になる。$z-1$ と $\ell$ の積に比例する位相を入れると $\omega^\ell\lvert v_\ell\rangle$ になり、その先頭の位相は射影で相殺される。この準備回路で $\lvert001\rangle_X$ の符号反転を共役すれば $R_\ell$ になる。

`compare-one-digit.json` は $k$ と $\ell$ の最下位桁のみを比較し、同じ偶奇を持つ周波数の2対を反転する。$(x,y)=(1,0)$、$(z,\ell)=(1,0)$ では、目標の振幅は $\frac12(1-2/4)=1/4$。誤答は互いに直交する2個の反対称モードを反転し、逆変換後には両モードがそれぞれ $z=1$ に大きさ $1/2$ の成分を持つため、振幅は $\frac12(1-2/4-2/4)=0$ になる。

固定採点器で模範解答の受理と誤答の拒否を確認した。本文の式から直接計算した 32×32 行列も模範解答の作用と照合した。
