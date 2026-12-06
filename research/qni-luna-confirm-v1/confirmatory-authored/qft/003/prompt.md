7線を左から `q0,…,q6` とする。`q0q1q2` は3桁の被演算数 `x`、`q3q4` は2桁の非負整数 `k` で、それぞれ左端が最上位桁。`q5=s` は方向、`q6` は初期値0の補助ビットである。

すべての基底入力に対し `|x>|k>|s>|0> → |(x+(-1)^s k) mod 8>|k>|s>|0>` を実現する。方向レジスタや加数が重ね合わせにある入力にも線形に作用させる。補助ビットは出力で厳密に0へ返し、位相も写像式通りにそろえる。

使用できるゲートは `H(target)`、`ControlledPhase(angle, control, target)`、`SWAP(target1, target2)`、`Toffoli(control1, control2, target)`。上限は256操作。提出はトップレベルに `operations` 配列だけを持つ JSON とし、各操作に `gate`、`targets`、必要に応じて `controls` と `angle` を指定する。角度は `pi/4` のようなラジアンの固定実数式を文字列で指定する。
