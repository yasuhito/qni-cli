2線の任意の入力を扱います。左から `q0`、`q1` の順で $|ab\rangle$ と書くと、目標は $|ab\rangle\mapsto(-1)^{ab}|b, a\oplus b\rangle$ です。$\oplus$ は XOR です。たとえば $|11\rangle$ は $-|10\rangle$ になり、$|01\rangle$ は正の符号のまま $|11\rangle$ になります。

補助量子ビットは使いません。使えるゲートは `CZ`、`CNOT`、`SWAP` です。位相は厳密に指定どおりとし、回路全体に共通の位相も含めて比較します。
