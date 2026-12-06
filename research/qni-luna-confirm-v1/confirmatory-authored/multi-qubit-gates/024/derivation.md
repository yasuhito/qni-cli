CNOT $q0\to q1$ は $|01\rangle,|10\rangle$ を順に $|01\rangle,|11\rangle$ へ移します。この2つだけが `q1` が 1 の枝にあるので、`q1` を制御として `q0` に $R_y(\pi/4)$ を掛けます。最後の CNOT で元の部分空間に戻り、偶パリティ側では2つの CNOT が打ち消し合います。

`wrong/reversed-mixing.json` では回転角の符号が逆で、$|01\rangle$ から出る $|10\rangle$ 成分が $-s$ になります。
