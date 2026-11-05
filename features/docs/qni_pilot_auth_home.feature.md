# Feature: 認証更新と一時 HOME の保存範囲を審査する

## Scenario: 安全に削除できなかった一時 HOME を結果に明記する

- Then リポジトリファイル "docs/reports/qni-pilot-auth-home-2026-11-05.md" は "homeRetained" を含む

## Scenario: 読み取り専用の認証割り当てを撤回する

- Then リポジトリファイル "docs/reports/qni-pilot-auth-home-2026-11-05.md" は "読み取り専用の認証ファイル割り当てを撤回" を含む

## Scenario: 一時 HOME 全体を保存しない

- Then リポジトリファイル "docs/reports/qni-pilot-auth-home-2026-11-05.md" は "一時 HOME 全体を成果物へ移さない" を含む

## Scenario: Codex の道具往復を合成 API で確認する

- Then リポジトリファイル "docs/reports/qni-pilot-auth-home-2026-11-05.md" は "実際の組み込み Codex" を含む
