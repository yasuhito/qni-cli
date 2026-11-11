# Feature: 元の停止証拠を保全して残りの測定を別領域へ準備する

指示56は実装、試験、ローカル準備のみを承認し、推論実行を承認しない。元の34件の開始記録、0000〜0032の完了、未判定0033、空の採点出力と停止記録を変更しない。HOMEや作業領域を探索せず、固定の封印と595件の列挙ファイルだけを読み取る。

新しい閉じたプロファイルは0034〜2645の2612回答を対象とする。元の2646という分母、21設定、課題、順序、プロンプト、制限時間は保持し、過去の回答を再利用しない。ユーザー指示のバイト列は同一で、実効システム指示の作業ディレクトリだけが新領域になる。ランタイムの固定値が未確定の間は実行前検査を拒否する。

## Scenario: 継続開始位置を固定する

- Then リポジトリファイル "scripts/qni_native_continuation_profile.js" は "firstSlot: 34" を含む

## Scenario: 残りの回答数を明示する

- Then リポジトリファイル "scripts/qni_native_continuation_profile.js" は "plannedAnswers: 2612" を含む

## Scenario: 固定封印だけを元の接頭辞の根拠とする

- Then リポジトリファイル "scripts/prepare_qni_native_continuation.js" は "checkOriginalPrefix" を含む

## Scenario: 元の順序の末尾だけを使う

- Then リポジトリファイル "scripts/prepare_qni_native_continuation.js" は "original.cells.slice(34)" を含む

## Scenario: 準備は実行権限を作らない

- Then リポジトリファイル "scripts/prepare_qni_native_continuation.js" は "liveAuthorized: false" を含む

## Scenario: 初期化中の同期処理で期限を過ぎても時間上限として記録する

- Then リポジトリファイル "scripts/qni_paired_cell.js" は "setup expired before prompt" を含む

## Scenario: 各枠の負荷を進捗へ引き継ぐ

- Then リポジトリファイル "scripts/qni_paired_cell.js" は "hostLoadEnd" を含む

## Scenario: 私用SDKの入口が違う場合は拒否する

- Then リポジトリファイル "scripts/prepare_qni_native_continuation.js" は "private SDK entry drift" を含む

## Scenario: 私用ランタイムの全体識別値を固定する

- Then リポジトリファイル "scripts/qni_native_continuation_profile.js" は "moduleTreeSha256" を含む
