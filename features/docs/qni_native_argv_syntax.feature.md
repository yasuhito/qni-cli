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

対象は1要素だけに入れた `add GATE --angle=EXPR --qubit=Q --step=S` の完全一致に限る。各項目の間はASCIIの空白1文字とし、GATEは既存の角度付き回転ゲート、QとSは既存の範囲内とする。EXPRは既存の数値、pi、π、算術記号とsqrt・asin・acos・atanの語彙だけを見る拒否専用の検査であり、数学的な正しさを判定するパーサーではない。式を評価しない。変数、別の引数順、別の書式へ対象を広げない。

禁止コマンドと禁止フラグの検査を先に残し、その後、先頭要素のスラッシュ検査の直前だけに適用する。一致しても受け入れず、NativeArgumentErrorを返す。入力を分割・変更・展開して実行したり、内部で自動再試行したりしない。

絶対・親パス、URL、禁止フラグ、$()、バッククォート、連結・リダイレクト、引用などをこの例外に含めない。構造・制御文字・文字数・引数数の上限、正しく分割した入力の受入、64要求・128試行の制限、安全性異常での停止は変えない。

元の0086の分類、結果、停止記録、開始記録と封印は変更しない。0033は未判定のままである。この修正は0087以降の実行や、旧GOの流用を許可しない。
