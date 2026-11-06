# Feature: qni 利用可否を比較する24回答の予備試験を準備する

## Scenario: 全測定を実効21設定で定義する

- Then リポジトリファイル "docs/plans/qni-paired-24-pilot-2026-11-06.md" は "2646" を含む

## Scenario: 通常の道具エラーを同じ回答枠内で修正できる

- Then リポジトリファイル "docs/plans/qni-paired-24-pilot-2026-11-06.md" は "ordinary_tool_error" を含む

## Scenario: 誤答で対になる条件を止めない

- Then リポジトリファイル "docs/plans/qni-paired-24-pilot-2026-11-06.md" は "誤答" を含む
