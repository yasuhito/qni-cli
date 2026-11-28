# 四つの符号化状態を準備する

ゼロ状態から、q0 は計算基底の 1、q1 は計算基底の 0、q2 は X 基底のプラス状態、q3 は X 基底のマイナス状態としてください。

量子ビットは 4 本です。番号は 0 から始まり、ケットは左から q0、q1、q2、q3 の順です。補助量子ビットは使いません。回路全体に共通する位相は問いません。相対位相は指定どおりに保ってください。 測定を使わないでください。

使用できるゲートは `CH`、`CNOT`、`CRx`、`CRy`、`CRz`、`CSWAP`、`CZ`、`ControlledGlobalPhase`、`ControlledPhase`、`GlobalPhase`、`H`、`MCX`、`Phase`、`Rx`、`Ry`、`Rz`、`S`、`SWAP`、`T`、`Toffoli`、`X`、`Y`、`Z` です。回路をトップレベルに `operations` を持つ中立 JSON で提出してください。
