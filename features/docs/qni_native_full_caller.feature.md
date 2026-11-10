# Feature: 全測定の固定枠だけを既存の呼び出し元で実行する

## Scenario: 全測定と予備試験で枠数を区別する

- Then リポジトリファイル "scripts/qni_paired_cell.js" は "profile.slotCount ?? 24" を含む

## Scenario: 全測定用の検証でも実際の保存先を上書きしない

- Then リポジトリファイル "scripts/qni_paired_cell.js" は "full study workspace forbidden in validation" を含む
