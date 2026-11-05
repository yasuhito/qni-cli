# Feature: 通常の Pi 認証による2実行の最終確認

## Scenario: 最終確認前には推論しない

- Then リポジトリファイル "docs/reports/qni-native-caller-ready-2026-11-05.md" は "EXECUTE" を含む

## Scenario: 認証を qni の隔離へ移さない

- Then リポジトリファイル "docs/reports/qni-native-caller-ready-2026-11-05.md" は "通常認証" を含む
