5線を左から `q0,…,q4` とする。`q0=m` はモード、`q1q2q3` は `q1` を最上位とする信号、`q4` は初期値0の作業ビットである。モードと信号の入力は任意で、互いにエンタングルしていてもよい。

モード0では信号を保ち、モード1では `|x> → (1/√8)Σ_{y=0}^7 exp(−2πi x y/8)|y>` を信号に実行する。両枝を同じ回路で実現し、モードを保存しながら作業ビットを厳密に `|0>` へ戻す。2枝の相対位相と回路全体の位相を式通りに固定する。

使用できるゲートは `CH(control, target)`、`CSWAP(control, target1, target2)`、`ControlledPhase(angle, control, target)`、`Toffoli(control1, control2, target)`。上限は256操作。提出はトップレベルに `operations` 配列だけを持つ JSON とし、各操作に `gate`、`targets`、必要に応じて `controls` と `angle` を指定する。角度は `pi/4` のようなラジアンの固定実数式を文字列で指定する。
