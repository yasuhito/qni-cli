# Feature: qni 専用道具から固定のヘルプを読む

## Scenario: CLI 本体とラッパーの失敗を区別する

- Then リポジトリファイル "docs/reports/qni-tool-help-failure-analysis-2026-11-05.md" は "CLI 本体の不具合ではない" を含む

## Scenario: ヘルプを任意コマンドへの抜け道にしない

- Then リポジトリファイル "docs/reports/qni-tool-help-failure-analysis-2026-11-05.md" は "引数1個" を含む
