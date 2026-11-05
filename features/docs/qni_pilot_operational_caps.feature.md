# Feature: 課題数と時間を上限にした試験準備を記録する

測定の審査担当として
未承認の推論や公開を始めないために
観測できる運用上限と、私有の思考省略候補を区別したい。

## Scenario: 最初の試験を固定課題の8実行に限る

- Then リポジトリファイル "docs/reports/qni-pilot-preparation-2026-11-05.md" は "basic-gates/two-qubit-gate-1" を含む

## Scenario: 時間切れを請求停止の保証としない

- Then リポジトリファイル "docs/reports/qni-pilot-preparation-2026-11-05.md" は "提供元の請求停止は保証しない" を含む

## Scenario: 思考省略を思考トークン0と扱わない

- Then リポジトリファイル "docs/reports/qni-pilot-preparation-2026-11-05.md" は "思考トークンを0に変えていない" を含む
