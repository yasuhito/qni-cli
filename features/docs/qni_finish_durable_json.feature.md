# Feature: 終了処理のJSONと段階記録を安全に残す

## Scenario: 書込み途中で停止しても空の完成ファイルを公開しない

- Then リポジトリファイル "scripts/qni_durable_json.js" は "linkSync" を含む

## Scenario: 既存の証跡を置き換えない

- Then リポジトリファイル "scripts/qni_durable_json.test.js" は "EEXIST" を含む

## Scenario: 直列化に失敗したらファイルを作らない

- Then リポジトリファイル "scripts/qni_durable_json.test.js" は "serialization failure" を含む

## Scenario: 終了段階の経過と残り時間だけを私的に記録する

- Then リポジトリファイル "scripts/qni_finish_journal.js" は "remainingMs" を含む

## Scenario: 計測は期限を延長せず期限超過も記録できる

- Then リポジトリファイル "scripts/qni_finish_journal.test.js" は "negative remaining budget" を含む

## Scenario: 段階記録の容量を超えたら処理を続けない

- Then リポジトリファイル "scripts/qni_finish_journal.test.js" は "record limit" を含む
