4線を左から `q0,q1,q2,q3` とし、`q0=m` を変換の方向とする。入力整数は `x=3a+b` と分ける。`a` は `q1` の1ビット、`b=0,1,2` は `q2q3` の二進表現 `00,01,10` とする。出力整数は `y=c+2d` と分け、同じ線に `c` と `d=0,1,2` を書き込む。

入力 `|m>|a>|b>` に対し、`|m>|c>|d>` の振幅を `exp((-1)^m 2πi(3a+b)(c+2d)/6)/√6` とする。許された入力の任意の重ね合わせへ線形に作用し、出力では `q2q3=11` の成分を0にする。`q2q3=11` の入力への作用は自由とする。補助ビットは使わず、それぞれの振幅は全体位相も含めて式に合わせる。

使用できるゲートは `H(target)`、`X(target)`、`CNOT(control, target)`、`CH(control, target)`、`CZ(control, target)`、`CRy(angle, control, target)`、`ControlledPhase(angle, control, target)`、`Toffoli(control1, control2, target)`。上限は256操作。提出はトップレベルに `operations` 配列だけを持つ JSON とし、各操作に `gate`、`targets`、必要に応じて `controls` と `angle` を指定する。角度は `pi/4` のようなラジアンの固定実数式を文字列で指定する。
