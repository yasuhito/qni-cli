出力の符号は入力時点の $ab$ で決まるので、まず CZ を掛けます。`q1` から `q0` への CNOT で $a$ が $a\oplus b$ になり、SWAP で $b$ が左に出ます。

`wrong/phase-after-routing.json` では出力値の積に基づいて CZ が掛かるため、$|01\rangle$ が $-|11\rangle$ になります。
