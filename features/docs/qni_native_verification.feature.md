# Feature: ネイティブ出力による自己検算の記録

## Scenario: 上限で省略した実出力を部分的な検算記録として区別する

- Then リポジトリファイル "scripts/qni_native_verification.js" は "outputTruncated" を含む

## Scenario: 実出力の後に受付済みモデル応答を必要とする

- Then リポジトリファイル "docs/plans/qni-assistance-paired-comparison-2026-11-04.md" は "後続の実モデル応答" を含む

## Scenario: 候補の構造と具体的な角度を対応させる

- Then リポジトリファイル "docs/plans/qni-assistance-paired-comparison-2026-11-04.md" は "角度許容誤差 `1e-12`" を含む

## Scenario: 複数の観測量と順序と重複を保存する

- Then リポジトリファイル "docs/plans/qni-assistance-paired-comparison-2026-11-04.md" は "順序と重複を保存" を含む

## Scenario: 意味のある検算かを正答条件と混ぜない

- Then リポジトリファイル "docs/plans/qni-assistance-paired-comparison-2026-11-04.md" は "意味のある検算かは" を含む

## Scenario: 未提出や手順違反を試行分母から除外しない

- Then リポジトリファイル "docs/plans/qni-assistance-paired-comparison-2026-11-04.md" は "試行分母から除外しない" を含む

## Scenario: ヘルプや表示の外観だけを検算完了と扱わない

- Then リポジトリファイル "docs/plans/qni-assistance-paired-comparison-2026-11-04.md" は "ヘルプや LaTeX の見た目だけでは検算完了としない" を含む
