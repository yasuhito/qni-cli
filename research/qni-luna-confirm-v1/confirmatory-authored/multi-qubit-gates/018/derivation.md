最初の CNOT で `q1` に $a\oplus b$ を格納します。このパリティが 1 の枝で $R_z(2\pi/3)$ は標的の 0 と 1 にそれぞれ $e^{-i\pi/3}$ と $e^{i\pi/3}$ を掛けます。同じ枝に Phase$(\pi/3)$ で $e^{i\pi/3}$ を掛けると、標的が 0 の位相が 1 に戻り、1 の位相が $e^{2\pi i/3}$ になります。最後の CNOT で `q1` を元に戻します。採点回路ではこの位相操作を直接 ControlledPhase で指定します。

`wrong/uncompensated-rz.json` では入力 $|010\rangle$ にも $e^{-i\pi/3}$ が付きます。
