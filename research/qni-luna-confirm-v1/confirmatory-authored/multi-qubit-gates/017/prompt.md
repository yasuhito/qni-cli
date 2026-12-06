量子ビットは左から `q0`、`q1`、`q2` の順です。`q0` は転送を選ぶ線、`q1` はデータの入力線、`q2` は $|0\rangle$ で始める転送先です。`q0` と `q1` には、もつれを含めて任意の状態を入力できます。

任意の1量子ビット状態 $|\psi\rangle$ に対し、次の写像を線形に適用してください。$|-\rangle=(|0\rangle-|1\rangle)/\sqrt{2}$ で、$H$ はアダマールゲートです。

$$
\begin{aligned}
|0\rangle|\psi\rangle|0\rangle &\longmapsto |0\rangle|\psi\rangle|0\rangle, \\
|1\rangle|\psi\rangle|0\rangle &\longmapsto |1\rangle|-\rangle(H|\psi\rangle).
\end{aligned}
$$

転送する枝では、データは `q2` に移り、空いた `q1` に $|-\rangle$ が残ります。使えるゲートは `CSWAP`、`CNOT`、`CH` です。追加の補助量子ビットは使いません。枝の間の相対位相と回路全体に共通の位相も含め、式のとおりに変換してください。
