選択値 \(c=1\) の枝で順方向QFTを実行し、その出力を3ビットの線形符号に並べ替えるユニタリを合成してください。

番号は0始まりで、ket は左から \(q_0,q_1,q_2,q_3\) です。\(q_0\) を選択ビット \(c\) とし、整数レジスタの \((q_2,q_1,q_3)\) に順に重み \((4,2,1)\) を与えます。\(|c;x\rangle\) はこの配置で選択値 \(c\) と整数 \(x\) を表します。

\(y=4y_0+2y_1+y_2\) に対して、符号 \(L(y)\) の3桁を上位から \((y_1\oplus y_2,\ y_2,\ y_0\oplus y_1)\) と定めます。\(\oplus\) は排他的論理和です。全基底入力 \(0\le x<8\) 上の作用は次の通りです。

\[
\begin{aligned}
|0;x\rangle &\longmapsto |0;x\rangle,\\
|1;x\rangle &\longmapsto \frac{1}{\sqrt{8}}
\sum_{y=0}^{7}\exp\!\left(\frac{2\pi ixy}{8}\right)|1;L(y)\rangle .
\end{aligned}
\]

許可ゲートは CH、Phase、ControlledPhase、CNOT、Toffoli、CSWAP です。制御はすべて \(1\) で有効になり、Phase と ControlledPhase は有効時に標的が \(1\) の成分に \(e^{i\theta}\) を掛けます。指定の4量子ビット内のユニタリ回路を、中立回路 JSON の `operations` で提出してください。両方の枝を含む行列全体に共通の位相因子一つを許容します。
