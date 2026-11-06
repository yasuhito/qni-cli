# Feature: qni による検算を必須にした別の24回答枠を準備する

## Scenario: 任意利用の測定を変更しない

- Then リポジトリファイル "docs/plans/qni-required-verification-24-2026-11-07.md" は "required-verification-v1" を含む

## Scenario: 検算手順の遵守と回答の正誤を分ける

- Then リポジトリファイル "docs/plans/qni-required-verification-24-2026-11-07.md" は "protocol_noncompliance" を含む

## Scenario: 複数の観測量と JSON 出力を認識する

- Then リポジトリファイル "docs/plans/qni-required-verification-24-2026-11-07.md" は "複数の Pauli" を含む

## Scenario: 数値出力の意味を後から正答条件へ加えない

- Then リポジトリファイル "docs/plans/qni-required-verification-24-2026-11-07.md" は "意味のある検算" を含む
