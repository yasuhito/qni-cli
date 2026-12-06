$X R_y(\alpha) X=R_y(-\alpha)$ を利用し、4回転の間に制御が `q1,q0,q1,q0` の CNOT を挟みます。枝 $(a,b)$ では標的の反転パリティが各回転の直前に $0,b,a\oplus b,a$ と移り、最後に 0 へ戻ります。したがって角度は $\alpha_0+(-1)^b\alpha_1+(-1)^{a\oplus b}\alpha_2+(-1)^a\alpha_3$ です。表の4値から符号付き和を逆算し、$(\alpha_0,\alpha_1,\alpha_2,\alpha_3)=(\pi/8,\pi/12,-\pi/24,\pi/6)$ を得ます。採点回路は表の枝を直接選択して回転を与えます。

`wrong/swapped-selectors.json` は中間の符号を決める2線を入れ替え、`01` と `10` の角度が逆になります。
