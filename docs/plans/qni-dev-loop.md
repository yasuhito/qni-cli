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

## 第2段階の実装状況

評価単位を1件走らせる `scripts/qni_dev_cell.js`、複数の評価単位を順に走らせる `scripts/qni_dev_run.js`、結果を比べる `scripts/qni_dev_report.js` を足した。

### 評価単位の実行

`qni_dev_cell.js` は、`qni_paired_cell.js` の `runCell` と `finishCell` を、認可ファイル、凍結の一覧、封印、版ごとの設定、前の枠の完了待ち、停止記録のファイルなしで写したものである。正式評価と同じにしたのは次の点である。

- モデルは `gpt-6-luna`、思考量は評価単位の指定どおり。`off` は実効の思考量が `none` になる。
- 課題文とシステム文は、正式評価の v8 計画から読む。ユーザー文のハッシュは計画の値と照合し、システム文のハッシュは記録する。
- 宣言するツールは、qni あり条件が `qni`、qni なし条件が空。
- 上限は、初期化 30 秒、1件 300 秒、モデルへの要求 64 回、ツール呼び出し 128 回、採点 10 秒。
- 採点、`kind`、`answerKind`、qni あり条件の必須検証（`verifyRequired`）の語彙は `finishCell` と同じ。

違う点は次のとおり。

- 作業場所は評価単位ごとに作る。実効システム文には作業場所のパスが入るので、ハッシュだけは正式評価と一致しない。
- 失敗した評価単位は、記録して続ける。止めない。ただし、安全性違反を含む工具の失敗の記録は、正式評価と同じ分類で残す。
- 認証と通信の失敗は、ランナーが3回続けて受けたときに止める。
- 実行の外側の時間制限と名前空間は、ランナーが評価単位ごとに起動するときに付ける（`timeout 330s` と `unshare`）。環境変数は、正式評価の実行行と同じ `PATH`、`HOME`、`LANG` の3つに絞る。

保存先は `~/.local/share/qni-evidence/dev-loop-20261123/<変種>/rep<番号>/cells/` で、正式評価の保存先への書き込みは、実体をたどって拒否する。

### 変種

変種は `scripts/qni_dev_variants/<名前>/` の `variant.json` と任意のファイル（`qni-tool.json`、`system-qni.txt`）で表す。変種のハッシュは、変種のファイル、`qni_dev_tool.js`、`qni_dev_cell.js`、`dist` の木のハッシュから作り、結果に記録する。変種が効くのは qni あり条件だけで、qni なし条件は常に基準の設定で動く。

`messages-v1` の動作は `qni_dev_tool.js` の `resolveArguments` にある。基準の検証で拒否された入力のうち、ヘルプの別名は正しい形に直して公式のツールへ渡す。それ以外は公式のツールで拒否させ、その結果の文面だけを変種の文面に置き換える。安全性の拒否は、置き換えず、そのまま通す。

### ランナーと集計

ランナーは、課題と思考量の組ごとに、2つの条件を隣り合わせに並べる。先に走らせる条件は、固定した種から決める。負荷が高いあいだは、次の評価単位を始めず待つ（1分平均と15分平均が32以下、CPU 待ちが10%未満）。終わった評価単位は飛ばし、途中で止まった評価単位のディレクトリは、消さずに別名へ移す。最終確認用の課題は、`--final-test` を付けた場合に、変種ごとに1回だけ走らせられる。

`qni_dev_report.js` は、同じ（課題、思考量、反復）の組で2つの変種を比べ、正確な符号検定（両側と片側）、思考量ごとの差、ツールの誤り回数、採用規則の判定を出す。認証や通信の失敗を含む組は、不正解とは数えず、除外した件数を示す。`--calibrate` は、基準の結果を、正式評価の同じ課題の結果と並べる。

### 確かめたこと

偽のモデルによる9件のテストと、集計、ランナーのテストが通る。実際のモデルでは、基準の変種で1組（qni あり・なし）を走らせ、どちらも正解で、ユーザー文とシステム文のハッシュが正式評価と一致することを確かめた。
