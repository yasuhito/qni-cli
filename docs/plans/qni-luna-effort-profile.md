# Luna の全思考量で正解率を並べるための測定

以前の確認評価で得た `off`・`low`・`medium` と、追加で測る `high`・`xhigh`・`max` の正解率を図にする。すべて主360課題を対象とし、追加分は各2反復（rep0、rep1）、両条件で4,320評価単位。前回の各4反復とは実行時期と反復数が違うため、図は記述的な比較とする。高思考量の確認評価の案は今回の実行に適用しない。 [以前の確認評価](qni-luna-results.md) [検討時の案](qni-luna-high-confirmatory-preregistration.md)

## 条件と記録

- モデルは `openai-codex/gpt-6-luna`。前回と同じ `baseline/no-tools` と `7a90879b` の `two-stage-check-required-v2` を使う。v2 の両段で共有する300秒・64モデル要求・128ツール試行、回収を含む外側330秒、対照の1要求は前回と同じ。第2段で有効な提出を得られなければ、第1段の有効な提出を採点する。
- ローカル並列2。1分・15分の load average が32以下かつ CPU pressure の `some avg60` が10未満になるまで次の起動を待つ。課題・思考量ごとに両条件の先行を2反復で均衡させ、組内は連続実行する。専用の固定種 `qni-luna-high-effort-local-v1` で並び順を作る。
- 保存先は `~/.local/share/qni-evidence/luna-high-effort-local-v1/`。起動と終了の記録を永続化し、再開時は開始済みの評価を再送しない。認証・利用枠のエラーまたは3件連続のインフラ障害で停止して照会する。途中の監視は進捗、障害、見込み時間に限る。完了後の集計で、対応する両条件が有効な反復だけを使う。事前に定められた提出選択、欠測、誤答の扱いを引き継ぐ。 [前回の欠測・回収規則](qni-luna-confirmatory-preregistration.md)

前回のタグは `qni-luna-confirm-prereg-v1`（`be6067de`）。元の実行一式を複製し、前回の測定後に生成された Python キャッシュ1ファイルを複製先で外して、元の記録済みハッシュと照合した。前回の保存先に書き込みは行っていない。今回の実行コードのコミットは新しい保存先の `registration.json` に、実行一式のハッシュは `seal.json` に記録する。この試行の新規タグは設けない。

| 対象                         | SHA-256                                                            |
| ---------------------------- | ------------------------------------------------------------------ |
| 主360課題の台帳              | `f9636bfe626e5f4b4c99517949b8d4bc4102b3d470ff8bb1559475560980418e` |
| 実行一式                     | `c0db1f844890dd6ae386599c1c6d83f0df69b1785ff1f26c2a9f041eb3bc9bc0` |
| Node 26.12.1                 | `08f12d42fb304468e8ee86247fe686aae5b225836ea65e9d6566c11ae6ba2e8e` |
| ドライバ                     | `1cef675651c3393c4e14d350d0b3a22904814c7cd0a3147847d1cd7e71beb536` |
| ランナー                     | `41a212b3a2ccda133fad5e49df295c77cbf221f10ae2e67ffef28c6f150d2399` |
| スクリプト一式               | `232f734301170169b1a28911f9dc13f62f419a400598397ea8dea35c4560f1be` |
| `dist`                       | `07b559f8a7d948f9579346d5f14dc31828efeead6af81dddbbe91b51c04b51ca` |
| 採点器・変換器のディレクトリ | `51b3242dc8fe7824bb83f1c44df9183575a07b916b039d983bb9ce6823733e01` |
| `dist-check`                 | `698a3c4382b04766cb3942ddf1307b7d176f00f95b69891fa02e661fb1fafa23` |
| `dist-check-v2`              | `a5e4a78b06ee49c643aa1d51ace451d08f9caaff7095ca387283e8e397f720d5` |
| 配信計画                     | `d2360aced489b94a76185005b20cebe59ebc665a47d414bba0f77c5a41980ffe` |
| 今回の予定順                 | `d0d6ff4b8ec447c59156a1ddcc1ff3ad862ac4a13bf7aaf1bb45ff72d3491087` |
| 解析環境のディレクトリ       | `97c9723008f11c04d0c9a83fcca70df3d4592664e27ddd4213491b0d25aa53ad` |

## 監視と図

ユーザーサービス `qni-luna-high-effort-local.service` が未起動分を処理し、ユーザータイマー `qni-luna-high-effort-local-monitor.timer` が5分ごとに記録を確認する。24時間ごとに `bot:ちさすみ` に進捗だけを送り、4,320件が終わったら同じ担当に作図を依頼する。サービスとタイマーを止めるには以下を実行する。既に起動済みの枠は再開時に再送されない。

```sh
systemctl --user stop qni-luna-high-effort-local-monitor.timer qni-luna-high-effort-local.service
```

両試行が完了してから、思考量ごとに共通の有効組が1組以上ある課題を残す。有効な反復の正誤を条件ごとに課題内で平均し、課題を等重みで平均する。両条件を同じ課題単位で10万回再抽出し、百分位法の95%区間を付ける。前回の主判定で使った3思考量共通の有効課題条件と、今回の図の思考量ごとの条件は異なる。正答率2系列、両条件のポイント差、同率を含む最高値、有効課題数、欠測と記録された時間切れを示す。図の PNG・SVG と数値表は実行保存先と `research/plots/` に残す。
