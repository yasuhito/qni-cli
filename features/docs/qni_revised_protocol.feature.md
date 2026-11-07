# Feature: 数値と記号計算を含む qni 支援の試験計画

## Scenario: 新しい計画は既存の途中停止系列を再開しない

- Then リポジトリファイル "docs/plans/qni-assistance-paired-comparison-2026-11-04.md" は "20枠は未開始のまま凍結する" を含む

## Scenario: 正確な条件への承認前に新しい有料推論を始めない

- Then リポジトリファイル "docs/plans/qni-assistance-paired-comparison-2026-11-04.md" は "方向への承認は、以下の正確な上限や新規実行への承認ではない" を含む

## Scenario: 未対応の引数と安全性違反を区別する

- Then リポジトリファイル "docs/plans/qni-assistance-paired-comparison-2026-11-04.md" は "expect --symbolic" を含む
