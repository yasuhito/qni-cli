# 公開由来の確認評価課題

配信用本文は `benchmarks/confirmatory-public-prompts/`、採点用 Markdown は `benchmarks/confirmatory-public/` にあります。模範解答と誤答の中立 JSON は、それぞれ `benchmarks/solutions/confirmatory-public/` と `benchmarks/incorrect/confirmatory-public/` にあります。4 つのファイルの相対パスは、出典別ディレクトリと課題 ID で対応します。

このディレクトリの課題別 JSON に、原文の固定 URL、著作権表示、許諾文へのパス、改変内容、模範解答の導出、誤答の意図、採点器のコミット、入力ファイルの SHA-256、採点結果を記録しました。機械検査では `convertNeutralCircuitJsonToQniSubmission` から得た一時提出を同じコミットの `qni benchmark run --json` に渡し、模範解答が終了コード 0、誤答が終了コード 1 になることを確認しています。いずれもモデルは使いません。

対象外にした課題は `unported/` に記録します。独立確認とオーナーの採否判断は、機械検査とは別に行う前提です。
