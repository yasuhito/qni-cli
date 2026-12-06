# Luna 確認評価の課題監査と凍結台帳

主360件（書き足し272件、公開移植88件）と副192件の課題集合を2026年11月29日に凍結した。主・副とも最終版について Claude Opus と Astra の通過判定が一致した。機械検査では模範解答の合格と誤答例の不合格を確認した。監査では全体位相、線の順序、回路の制約と採点条件の整合、出典と改変の妥当性を調べた。修正後の重複照合では残る衝突は0組だった。

- [decisions.jsonl](decisions.jsonl) は552件の最終判定、課題文・採点・参照解の SHA-256、旧計画の48件の抽出対象であったかを記録する。
- [files.jsonl](files.jsonl) は各課題のファイル論理名、バイト数、SHA-256、課題別 SHA-256 を記録する。書き足し課題の論理名は [../confirmatory-authored/](../confirmatory-authored/) 内の課題ディレクトリからの相対パス。公開課題の論理名は移植台帳にある本文、採点、参照解、誤答、出典記録、許諾文の役割を表す。 [公開移植台帳](https://github.com/yasuhito/qni-cli/blob/f485baea/benchmarks/confirmatory-public-metadata/README.md)
- [primary.jsonl](primary.jsonl)、[secondary.jsonl](secondary.jsonl)、[all.jsonl](all.jsonl) に、凍結時の課題 ID と課題別 SHA-256 を保存した。[digests.json](digests.json) にそれぞれの全体 SHA-256 がある。[supporting-inputs.jsonl](supporting-inputs.jsonl) は副評価の抽出・母集団と旧計画の抽出資料のハッシュを記録する。副評価の課題ファイルは凍結時の台帳で識別できる。
- 課題別 SHA-256 は `files` の各要素を論理名順の UTF-8 JSON Lines として連結したバイト列から計算する。JSON のキーは昇順、項目間の空白は省き、各行は LF で終える。各課題の値を課題 ID 順の台帳に並べ、そのまま SHA-256 にかけると集合の値になる。 [事前登録](../../../docs/plans/qni-luna-confirmatory-preregistration.md)
