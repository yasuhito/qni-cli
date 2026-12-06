2線を左から `q0`、`q1` とします。任意の入力に対して、$|00\rangle$ と $|11\rangle$ は保ち、$|01\rangle$ と $|10\rangle$ が張る部分空間だけを次のように回転させてください。$c=\cos(\pi/8)$、$s=\sin(\pi/8)$ とします。

$$
|01\rangle\mapsto c|01\rangle+s|10\rangle,\qquad
|10\rangle\mapsto -s|01\rangle+c|10\rangle.
$$

補助量子ビットは使いません。使えるゲートは `CNOT`、`CRy` です。位相は厳密に指定どおりとし、回路全体に共通の位相も含めて比較します。
