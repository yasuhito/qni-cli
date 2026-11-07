# Feature: ネイティブ qni の隔離実行

## Scenario: 数値と記号の既存操作を検算に使う

- Then リポジトリファイル "docs/plans/qni-assistance-paired-comparison-2026-11-04.md" は "run --symbolic" を含む

## Scenario: 未対応の無害な指定を修正できる

- Then リポジトリファイル "scripts/qni_native_tool.js" は "expect --symbolic is not implemented" を含む

## Scenario: 禁止されたアクセスを拒否する

- Then リポジトリファイル "scripts/qni_native_tool.js" は "Forbidden command or host/file/network/code access" を含む

## Scenario: 操作を30秒と現在枠の残り時間以内にする

- Then リポジトリファイル "docs/plans/qni-assistance-paired-comparison-2026-11-04.md" は "現在枠の残り時間以下" を含む
