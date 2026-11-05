# Feature: qni の実際の道具往復を1回だけ確認する

## Scenario: 既存の2実行と別に保存する

- Then リポジトリファイル "docs/reports/qni-native-smoke-preparation-2026-11-05.md" は "以前の2実行" を含む

## Scenario: 性能比較に流用しない

- Then リポジトリファイル "docs/reports/qni-native-smoke-preparation-2026-11-05.md" は "性能比較ではない" を含む
