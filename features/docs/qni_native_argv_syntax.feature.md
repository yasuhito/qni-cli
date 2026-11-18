# Feature: 未分割の回転ゲート引数の安全性分類を修正する

## Scenario: 数学の除算を含む未分割引数に指定方法を返す

- Then リポジトリファイル "scripts/qni_native_tool.js" は "Pass separate args items" を含む

## Scenario: 公開された道具も未分割引数を実行しない

- Then リポジトリファイル "scripts/qni_native_argv.test.js" は "recorded and minimal unsplit rotation args return actionable ordinary errors without execution" を含む

## Scenario: 禁止アクセスを通常の構文誤りにしない

- Then リポジトリファイル "scripts/qni_native_argv.test.js" は "forbidden commands, paths and suffixes never enter the unsplit syntax exception" を含む

## Scenario: 通常エラーも試行回数を消費し安全性異常で停止する

- Then リポジトリファイル "scripts/qni_native_argv.test.js" は "ordinary unsplit error consumes one native attempt without retry and safety still stops" を含む

## 対象と維持する制約

対象は単一または複数の要素に入れた未分割コマンドである。空白を持ち、先頭の語が `[A-Za-z][A-Za-z-]*` で、除算を含む語が既存の数値、pi、π、算術記号とsqrt・asin・acos・atanの語彙だけに限られる場合に、通常の構文エラーを返す。`Name(...)` と `--name=` の外側だけを字句として認識する。数学的な正しさを判定するパーサーではなく、式を評価しない。空白のない `a/b` は対象外である。旧版が通常エラーにしていた単一回転入力の数値量子ビット列（例 `--qubit=0,1`）も、従来の限定された認識規則で通常拒否を保持する。

禁止コマンドと禁止フラグの検査を先に残す。先頭引数に `/` または `\` がある場合だけ新しい例外を検査する。後続の `/`、`\`、`~`、`..` を含む要素は、限定された未分割コマンドまたは角度式でなければ安全性違反を維持する。先頭にパス区切りがない場合は c7dd8b73 と同じ分類とメッセージを保持する。一致しても受け入れず、NativeArgumentErrorを返す。入力を分割・変更・展開して実行したり、内部で自動再試行したりしない。

絶対・親パス、URL、禁止フラグ、$()、バッククォート、連結・リダイレクト、引用などをこの例外に含めない。構造・制御文字・文字数・引数数の上限、正しく分割した入力の受入、64要求・128試行の制限、安全性異常での停止は変えない。

元の0086の分類、結果、停止記録、開始記録と封印は変更しない。0033は未判定のままである。この修正は0087以降の実行や、旧GOの流用を許可しない。

Luna v1 の024の安全性分類、未終了状態、pendingCleanupの停止記録も変更しない。v2は新しい誤検知のため実行前に棄却され、証拠を保持する。v3は025..736だけを別の許可で扱う。
