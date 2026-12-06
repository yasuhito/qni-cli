# 解答の導出

`q0` に半角の正接が \(3/2\) となる Ry を適用すると、\(|010\rangle\) と \(|110\rangle\) の振幅が 2 対 3 になる。\(q0=1\) のときだけ `q1,q2` を交換すると、後者が \(|101\rangle\) になる。最後に `q2` へ Phase を適用し、右端に移った成分に \(e^{-i\pi/3}\) を掛ける。

`phase-before-transfer.json` は右端に 1 が来る前に Phase を適用するため、相対位相を付けられない。`same-position-in-both-branches.json` は 1 を右端へ移さず、\(|110\rangle\) が残る。
