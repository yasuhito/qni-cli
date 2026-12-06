# 解答の導出

`q0` の H と `q1` の角度 \(\pi/3\) の Ry で、位相を除いたデータの振幅を作る。`q2` は H で \(|+\rangle\) にする。データが \(|ab\rangle\) の枝では、CNOT の後の `q1` が \(a\oplus b\) になる。この値を制御ビットにして \(R_x(-2\pi/3)\) を \(|+\rangle\) に施す。\(|+\rangle\) の X 固有値は \(+1\) なので、回転が有効な枝にだけ \(e^{i\pi/3}\) が掛かり、補助ビットは \(|+\rangle\) のまま分離している。CNOT でもとの \(|ab\rangle\) に戻し、H で補助ビットを \(|0\rangle\) に返す。

`opposite-eigenphase.json` は CRx の角度の符号を誤り、奇パリティ枝を \(e^{-i\pi/3}\) 倍する。`unrestored-data-parity.json` は 2 回目の CNOT を省き、たとえば \(|10\rangle\) に現れるべき係数を \(|11\rangle\) に移してしまう。
