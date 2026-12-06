# 解答の導出

`q0` への Ry は \(|0\rangle\) と \(|1\rangle\) の係数を \(2/\sqrt5\) と \(1/\sqrt5\) にする。入力で 1 の `q1` に H を適用すると、\((|0\rangle-|1\rangle)/\sqrt2\) になる。両者の係数を掛け合わせ、最後に Toffoli で先頭が 11 の枝だけ右端の 1 を 0 に移す。

`single-control.json` は `q0` だけを制御にするため、\(|101\rangle\) も \(|100\rangle\) に移す。`wrong-sign-source.json` は H の直前に `q1` を 0 にするため、\(|011\rangle\) と \(|110\rangle\) の負号が消える。
