# qni の開発評価の準備

## 目的と範囲

弱いモデルが qni の使い方で失敗する問題について、一度に一つの変更を測定するための準備を行う。第1段階はモデルを実行しない。固定済みの正式評価用ファイルと証跡は変更しない。引数だけの再検証ではモデルの反応は観測できず、正答率への効果は一切証明できない。

## 課題の固定分割

63件の課題を JSON に収録した。分野は最初の `/` より前の文字列とする。種文字列は `qni-dev-loop-split-20261123-v1`。種、改行、課題識別子を連結した SHA256 の昇順で並べる。各分野の件数の3分の2を四捨五入して開発用にする。同値なら課題識別子順とする。合計42件と異なる場合は分野名の昇順で1件ずつ補正し、不足時は開発用へ加える。今回は補正不要。

| 分野               | 開発用 | 最終確認用 |
| ------------------ | -----: | ---------: |
| basic-gates        |     10 |          5 |
| multi-qubit-gates  |      3 |          1 |
| preparing-states   |     11 |          6 |
| qft                |      8 |          4 |
| single-qubit-gates |      5 |          3 |
| superposition      |      5 |          2 |

開発中は開発用42件だけを使う。最終確認用21件は最後の候補に対して最後に一度だけ実行する。この段階の記録再検証は過去の引数の互換性検査であり、新たな課題実行ではない。

## 検証器と文言の変更

`qni_dev_tool.js` は元の引数検証と補助関数を複製し、実行機能は持たない。`makeValidator()` は baseline または messages-v1 を返す。後者は元の検証を先に行い、安全拒否を変更しない。許可済み入力の戻り値も維持する。例外は `help` 単独、および既知コマンドへの `help COMMAND` という表記だけで、既存のヘルプ引数として再検証する。`--help` 単独は元から許可される。

文言表は不明なコマンド、clear の余分な引数、未対応のゲート、未対応または重複した選択肢、state の誤用、ヘルプの位置を対象とする。各説明に正しい JSON 引数例を入れる。制御指定は実際の add のヘルプにある `--control` を使い、CNOT は X の制御指定で表す。全例が元の検証器で許可されることを試験する。その他の拒否文言は変更しない。

仕様の日本語シナリオは `features/qni_dev_loop.feature`、実行可能な検査は `scripts/qni_dev_loop.test.js` にある。合成入力に加えて、環境変数が指定された場合だけ実記録も比較する。指定がなければ理由を表示して省略する。

## 将来の採用規則

課題、推論量、反復番号の組で対応を取る。反復は2回に固定する。主指標は `answerKind==correct` とし、現時点の最良候補に対する片側の正確 McNemar 検定で有意水準0.05を満たす必要がある。副指標の種類別正答の差は0以上、各推論量での悪化は5百分率点以内、1評価単位当たりのツールエラー数は増加しないことも必要とする。採用は最大5段階。試した全候補を、不採用も含め台帳に記録する。この段階では採用判断も台帳による候補探索も実装しない。

## 引数記録の再集計

`QNI_DEV_EVIDENCE_ROOT` を読み取り専用の証跡ルートに指定して `node scripts/qni_dev_replay.js` を実行する。対象は `full-native-luna-remaining-v*-private/cells/*/events.jsonl`。`tool_attempt` の `.args.args` のみを検証対象にし、本文や思考内容は参照・出力しない。記録のない評価単位は省略する。以下は全対象世代を含むため、背景の737件集計と母集団は異なる。

4641入力で分類変更326件。すべて許可されたヘルプ表記への変更で、安全分類変更は0件。baseline の許可3270件、通常拒否1371件に対し、messages-v1 は許可3596件、通常拒否1045件。これは正答率改善の証拠ではない。

### 実行出力

```json
{
  "inputs": 4641,
  "classChanged": 326,
  "counts": {
    "baseline": {
      "Choose a supported unitary gate; use add --help. Measure is outside this profile.": 190,
      "Unknown qni command; use --help for supported commands.": 547,
      "admit": 3270,
      "clear accepts no options in this profile.": 333,
      "Unsupported or repeated option; use command --help and the profile scope.": 168,
      "Use state set KET, state show or state clear.": 75,
      "expect requires 1..8 Paulis of width <=8, or --same-axis-correlations K.": 5,
      "Unsupported or repeated argument; use command --help.": 3,
      "Pass separate args items, for example [\"add\", \"Ry\", \"--angle=1/2\", \"--qubit=0\", \"--step=0\"]; do not put the whole command in one item.": 11,
      "Unsupported --json in this profile; use command --help and profile scope.": 1,
      "Use at most 40 text arguments, each <=4096 characters, without control characters.": 5,
      "Use --help alone after the command.": 32,
      "State width must be <=8.": 1
    },
    "messages-v1": {
      "Supported gates: H, X, Y, Z, S, S†, T, T†, √X, SWAP, P, Rx, Ry, Rz, GlobalPhase. No measurement. Controlled X example: [\"add\",\"X\",\"--control=0\",\"--qubit=1\",\"--step=0\"].": 190,
      "admit": 3596,
      "One call = one command. [\"clear\"] takes no arguments. Add a gate in a separate call: [\"add\",\"H\",\"--qubit=0\",\"--step=0\"].": 333,
      "Supported commands: add, rm, clear, gate, state, variable, view, run, expect. Example: [\"add\",\"H\",\"--qubit=0\",\"--step=0\"].": 221,
      "Use each supported option once. add accepts --qubit, --step, --control, --angle; rm and gate accept --qubit, --step. Example: [\"add\",\"H\",\"--qubit=0\",\"--step=0\"].": 168,
      "Use state set KET, state show or state clear. Example: [\"state\",\"set\",\"|01>\"].": 75,
      "expect requires 1..8 Paulis of width <=8, or --same-axis-correlations K.": 5,
      "Unsupported or repeated argument; use command --help.": 3,
      "Pass separate args items, for example [\"add\", \"Ry\", \"--angle=1/2\", \"--qubit=0\", \"--step=0\"]; do not put the whole command in one item.": 11,
      "Unsupported --json in this profile; use command --help and profile scope.": 1,
      "Use at most 40 text arguments, each <=4096 characters, without control characters.": 5,
      "Put --help alone after a command, with no other arguments. Example: [\"add\",\"--help\"].": 32,
      "State width must be <=8.": 1
    }
  }
}
```

## 第2段階の着手状況

最初に `scripts/qni_dev_preflight.js` で認証情報を開かない読み取り専用の事前確認を行う。v8 の計画から実行環境の固定値を読み、Node、Pi、非公開 SDK、ネイティブ実行ファイル、橋渡し処理、依存木とコンパイル済み木を照合する。相違があれば停止する。保存先は既存の親の実体をたどり、正式証跡配下への別名経由の書き込みも拒否する。

この事前確認はモデルの実行許可ではない。評価単位の実行、集計、採用判断はまだ実装していない。セッション構築と認証の確認も未実施である。後続の実装では評価単位ごとの名前空間と時間制限を外側の実行処理で設ける。正式評価の共有作業場所や承認用ファイルは利用しない。
