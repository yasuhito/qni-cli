# 独立導出

$\zeta=e^{2\pi i/3}$ とし、3点のうち $\lvert1\rangle,\lvert2\rangle$ を対称モード $\lvert+\rangle=(\lvert1\rangle+\lvert2\rangle)/\sqrt2$ と反対称モード $\lvert-\rangle=(\lvert1\rangle-\lvert2\rangle)/\sqrt2$ に取り替える。$\zeta+\zeta^2=-1$、$\zeta-\zeta^2=i\sqrt3$ により、$F_3$ の $\lvert0\rangle,\lvert+\rangle$ ブロックと $\lvert-\rangle$ の固有値は

$$
 K=\begin{pmatrix}1/\sqrt3 &\sqrt{2/3}\\
                    \sqrt{2/3} &-1/\sqrt3\end{pmatrix},
 \qquad F_3\lvert-\rangle=i\lvert-\rangle .
$$

$\lvert1\rangle\mapsto\lvert+\rangle$、$\lvert2\rangle\mapsto\lvert-\rangle$ の基底変換 $B$ は、上位桁から下位桁への CNOT で $01,10$ を $01,11$ に移し、下位桁を制御として上位桁に $H$ を掛け、CNOT で元のラベルへ戻して作る。よって埋め込んだ3点変換は $B(K\oplus i\oplus 1)B^\dagger$。最後の1がラベル3を固定する。

$K=R_y(\theta)Z R_y(-\theta)$ で $\theta=\arccos(1/\sqrt3)$。同じ式の $\theta=\pi/4$ は $H$ になる。モードと対象レジスタの片方の桁で制御する場合、回転は無条件に行い、中央の $Z$ だけを二重制御にする。二重制御 $Z$ は対象への $H$ で Toffoli を挟んで作る。$K$ は下位桁を対象にして上位桁が0のとき、$B$ 内の $H$ は上位桁を対象にして下位桁が1のときに働く。モードの反転で両者を $m=0$ に限る。固有値 $i$ はこの座標の $\lvert2\rangle$ だけに角度 $\pi/2$ を掛ける。3ビットの積位相は $2pqr=pr+qr-(p\oplus q)r$ から、3回の半角の制御位相とパリティを往復する2回の CNOT に分解できる。

$m=1$ では $F_4$ に必要な二つの $H$、角度 $\pi/2$ の桁間位相、最後の桁交換をモードで制御する。最後に $d=1$ のとき、周波数 $k$ に $e^{2\pi i k/N}$ を掛ける。下位桁、上位桁の基本角は4点用の $\pi/2,\pi$ で、3点分岐ではそれぞれ $\pi/6,\pi/3$ を加える。模範解答は3点変換の直後にその補正を適用する。ラベル3の3点分岐での和は $2\pi$ なので、指定の $+1$ が保たれる。各ブロックを合わせて50操作。

`conjugate-three-point-kernel.json` は反対称モードの固有値を $-i$ にするため、3点変換だけが複素共役になる。$m=0,d=0,y=1,k=1$ の振幅は目標の $\zeta/\sqrt3$ から $\zeta^2/\sqrt3$ に変わる。4点分岐と未使用ラベルの成分は一致する。確率は各基底入力で一致する。

固定採点器で模範解答の受理と誤答の拒否を確認した。本文の式から直接計算した 16×16 行列も模範解答の作用と照合した。
