# 欠落周波数を持つ逆フーリエ波束

4量子ビットを \(|0000\rangle\) から始める。番号は0始まりで、ket の左から \(q_0,q_1,q_2,q_3\) とする。入出力の整数ラベルは左から重み \(8,4,2,1\) の二進表記で表す。4線すべてを出力に使い、補助線はない。

整数 \(j=8a+4b+2c+d\) のビットを \(a,b,c,d\) とし、\(i^2=-1\)、\(\omega=e^{i\pi/4}\) とする。長さ2の配列 \(u,v,w,z\) を添字0、1の順に次で定める。

\[
u=(\sqrt3,i)/2,\qquad v=(1,i)/\sqrt2,\qquad
w=(2,1)/\sqrt5,\qquad z=(1,\sqrt2\,\omega)/\sqrt3.
\]

\[
f_j=(-1)^{cd}u_a v_b w_c z_d,\qquad
g_k=\frac14\sum_{j=0}^{15} e^{-2\pi i jk/16} f_j.
\]

出力を \(\sum_{k=0}^{15}g_k|k\rangle\) にせよ。この式で零になる周波数成分も含め、すべての振幅を指定どおりにする。全体位相を一つ許容する。

許可ゲートは H、Ry、Phase、CZ、ControlledPhase、SWAP。\(R_y(\theta)=e^{-i\theta Y/2}\) とし、Phase は \(|1\rangle\) に \(e^{i\theta}\) を掛ける。ControlledPhase は制御と対象がともに1の成分だけに同じ位相を掛ける。測定やリセットを使わず、中立回路 JSON で提出する。
