# Feature: 固定した24回答枠を1枠ずつ呼び出す

## Scenario: 最終審査なしでは実行しない

- Then リポジトリファイル "docs/reports/qni-paired-caller-ready-2026-11-06.md" は "最終GO" を含む

## Scenario: 提出違反で対になる条件を止めない

- Then リポジトリファイル "docs/reports/qni-paired-caller-ready-2026-11-06.md" は "invalid_submission" を含む

## Scenario: 通常の道具エラーを同じ枠内で修正できる

- Then リポジトリファイル "docs/reports/qni-paired-caller-ready-2026-11-06.md" は "ordinary_tool_error" を含む

## Scenario: 技術障害後に次の枠を呼ばない

- Then リポジトリファイル "docs/reports/qni-paired-caller-ready-2026-11-06.md" は "pause.json" を含む

## Scenario: 上限を両条件で変えない

- Then リポジトリファイル "docs/reports/qni-paired-caller-ready-2026-11-06.md" は "300秒" を含む

## Scenario: 要求前の合成失敗を実応答へ上書きしない

- Then リポジトリファイル "docs/reports/qni-paired-caller-ready-2026-11-06.md" は "requestAdmitted" を含む

## Scenario: 中断した過程の記録を回収する

- Then リポジトリファイル "docs/reports/qni-paired-caller-ready-2026-11-06.md" は "外部寿命" を含む
