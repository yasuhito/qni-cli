# 解答の導出

`q0` を \((|0\rangle+\sqrt2 e^{i\pi/3}|1\rangle)/\sqrt3\) にする。二つの CNOT により、初めの二成分をそれぞれ \(|000\rangle,|111\rangle\) に写す。3 本すべてに H を適用すると 0 は +、1 は − に移るので、論理振幅を保ったまま符号化できる。計算基底の \(|abc\rangle\) における二成分の符号比は \((-1)^{a+b+c}\) になる。

`mixed-basis.json` は `q2` を計算基底に残す。`real-logical-coefficient.json` は論理 1 の相対位相を 0 にする。
