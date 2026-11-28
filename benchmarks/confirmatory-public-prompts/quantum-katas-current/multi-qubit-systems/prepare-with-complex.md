# 異なる位相を持つ二量子ビット積状態

ゼロ状態から `(|00> + exp(iπ/4)|01> + i|10> + exp(3iπ/4)|11>)/2` を準備してください。

量子ビットは 2 本です。番号は 0 から始まり、ケットは左から q0、q1 の順です。補助量子ビットは使いません。回路全体に共通する位相は問いません。相対位相は指定どおりに保ってください。 測定を使わないでください。

使用できるゲートは `CH`、`CNOT`、`CRx`、`CRy`、`CRz`、`CSWAP`、`CZ`、`ControlledGlobalPhase`、`ControlledPhase`、`GlobalPhase`、`H`、`MCX`、`Phase`、`Rx`、`Ry`、`Rz`、`S`、`SWAP`、`T`、`Toffoli`、`X`、`Y`、`Z` です。回路をトップレベルに `operations` を持つ中立 JSON で提出してください。
