# 否定リテラルを含む内積を標識する

任意の基底入力 `|x₀…x4 y>` に対し、ビット列 10010 と一致する位置が奇数個である場合だけ標的 q5 を反転してください。検索線 q0〜q4 を保持し、重ね合わせでも同じ線形写像として作用させてください。

量子ビットは 6 本です。番号は 0 から始まり、ケットは左から q0、q1 の順です。補助量子ビットは使いません。全体位相も含め、指定された写像または状態に一致させてください。 測定を使わないでください。

使用できるゲートは `CNOT`、`MCX`、`SWAP`、`Toffoli`、`X` です。回路をトップレベルに `operations` を持つ中立 JSON で提出してください。

---

出典 marking_oracles__product_negation · [原文](https://github.com/microsoft/qsharp/blob/0e58afc2fbb3fb8db806412b045acc0c675f8ce3/katas/content/marking_oracles/product_negation/index.md) · [MIT](../../../confirmatory-public-metadata/licenses/quantum-katas-current.txt) · Microsoft Corporation

改変版。 入出力の仕様を日本語で書き直し、SDK の関数と回路 API を規定の中立 JSON に移した。 固定化した古典入力と幅は N=5、マスク 10010。 量子ビットの表示順は qni の q0 左端に統一。全体位相は厳密比較。
