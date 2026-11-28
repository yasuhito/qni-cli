# 指定の一線を除く OR 位相オラクル

任意の入力の各計算基底成分について、q2 を除く q0、q1、q3、q4 のいずれかが 1 である場合だけ係数に −1 を掛けてください。基底ラベルは保持します。

量子ビットは 5 本です。番号は 0 から始まり、ケットは左から q0、q1、q2、q3、q4 の順です。補助量子ビットは使いません。全体位相も含め、指定された写像または状態に一致させてください。 測定を使わないでください。

使用できるゲートは `CH`、`CNOT`、`CRx`、`CRy`、`CRz`、`CSWAP`、`CZ`、`ControlledGlobalPhase`、`ControlledPhase`、`GlobalPhase`、`H`、`MCX`、`Phase`、`Rx`、`Ry`、`Rz`、`S`、`SWAP`、`T`、`Toffoli`、`X`、`Y`、`Z` です。回路をトップレベルに `operations` を持つ中立 JSON で提出してください。
