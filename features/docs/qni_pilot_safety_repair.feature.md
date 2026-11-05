# Feature: 比較試験の安全修正を実行承認から分ける

## Scenario: 継承した経路変更を拒否する

- Then リポジトリファイル "docs/reports/qni-pilot-safety-repair-2026-11-05.md" は "継承環境を丸ごと渡さない" を含む

## Scenario: 親の強制終了も検証する

- Then リポジトリファイル "docs/reports/qni-pilot-safety-repair-2026-11-05.md" は "SIGKILL" を含む

## Scenario: raw の独立レビューを未完了とする

- Then リポジトリファイル "docs/reports/qni-pilot-safety-repair-2026-11-05.md" は "独立した内容検証は未完了" を含む
