# 異なる位相を持つ二量子ビット積状態

ゼロ状態から `(|00> + exp(iπ/4)|01> + i|10> + exp(3iπ/4)|11>)/2` を準備してください。

量子ビットは 2 本です。番号は 0 から始まり、ケットは左から q0、q1 の順です。補助量子ビットは使いません。全体位相も含め、指定された写像または状態に一致させてください。 測定を使わないでください。

使用できるゲートは `CH`、`CNOT`、`CRx`、`CRy`、`CRz`、`CSWAP`、`CZ`、`ControlledGlobalPhase`、`ControlledPhase`、`GlobalPhase`、`H`、`MCX`、`Phase`、`Rx`、`Ry`、`Rz`、`S`、`SWAP`、`T`、`Toffoli`、`X`、`Y`、`Z` です。回路をトップレベルに `operations` を持つ中立 JSON で提出してください。

---

出典 multi_qubit_systems__prepare_with_complex · [原文](https://github.com/microsoft/qsharp/blob/0e58afc2fbb3fb8db806412b045acc0c675f8ce3/katas/content/multi_qubit_systems/prepare_with_complex/index.md) · [MIT](../../../confirmatory-public-metadata/licenses/quantum-katas-current.txt) · Microsoft Corporation

改変版。 入出力の仕様を日本語で書き直し、SDK の関数と回路 API を規定の中立 JSON に移した。 量子ビットの表示順は qni の q0 左端に統一。全体位相は厳密比較。
