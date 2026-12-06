左から `q0`〜`q4` の5線を使います。データはペア $(q0,q1)$ と $(q2,q3)$ に分けます。各ペアの論理状態は $|0_L\rangle=|01\rangle$、$|1_L\rangle=|10\rangle$ です。`q4` は $|0\rangle$ で始め、最後に他の線との相関を解いて $|0\rangle$ に返します。

最初のペアが $|1_L\rangle$ の場合、2番目のペアの論理部分に $R_y(\pi/3)=e^{-i\pi Y/6}$ を適用してください。具体的には $|01\rangle\mapsto \frac{\sqrt3}{2}|01\rangle+\frac12|10\rangle$、$|10\rangle\mapsto-\frac12|01\rangle+\frac{\sqrt3}{2}|10\rangle$ です。2番目のペアの $|00\rangle$ と $|11\rangle$ はそのままにします。最初のペアは変えず、それが $|1_L\rangle$ 以外の基底状態の場合は2番目のペアも変えません。これらを4データ線の任意の入力に線形に適用します。

使えるゲートは `CNOT`、`Toffoli`、`MCX`、`CRy` です。位相は厳密に指定どおりとし、回路全体に共通の位相も含めて比較します。
