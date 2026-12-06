# 解答の導出

最初の 2 本を \((\sqrt3|00\rangle+|11\rangle)/2\)、後ろの 2 本を \((|00\rangle+i|11\rangle)/\sqrt2\) にする。分析前の各基底ケットの形は \(|x,x,y,y\rangle\)。中央の CNOT によって 3 番目のビットを \(b=x\oplus y\) に変え、H によって 2 番目のビットを振幅 \((-1)^{ax}/\sqrt2\) で値 \(a\) に展開する。よって右端は \(x\oplus b\) であり、位相 \(i^{x\oplus b}\) を持つ。CZ がさらに \((-1)^{ab}\) を掛ける。

`wrong-analysis-order.json` は中央の H を CNOT より前に行うので、記録の 1 ビット目が \(x\) から \(a\) に変わった後に排他的論理和を取ってしまう。`unphased-record.json` は \(a=b=1\) の枝全体にかかる負号を省く。
