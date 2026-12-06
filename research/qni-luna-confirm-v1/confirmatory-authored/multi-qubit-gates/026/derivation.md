`q0` への $R_y(\pi/3)$ に続けて CNOT $q0\to q1$ を掛ける変換を $V$ とすると、$V|00\rangle=|v\rangle$ です。最初に $V^\dagger$ で $|v\rangle$ を $|00\rangle$ に戻します。両線の X で CZ を挟むと $|00\rangle$ 成分にだけマイナスが付き、最後に $V$ で元の基底に戻すと反射が得られます。

`wrong/mark-wrong-vector.json` は CZ をそのまま使うので、$|v\rangle$ を保持したまま、別の方向 $V|11\rangle$ の符号を反転します。
