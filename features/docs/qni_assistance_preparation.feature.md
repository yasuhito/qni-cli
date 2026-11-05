# Feature: 道具利用の対比較の実行前条件を固定する

測定の審査担当として
未承認の呼び出しや公開を始めないために
承認済みの比較方向と、実行前に解消すべき制約を区別したい。

## Scenario: 比較条件は道具なしと qni 専用道具だけである

- Then リポジトリファイル "docs/plans/qni-assistance-paired-comparison-2026-11-04.md" は "Python・NumPy・汎用シェルを両条件へ追加しない" を含む

## Scenario: HIGH を使う準備の承認と試験測定の承認を区別する

- Then リポジトリファイル "docs/plans/qni-assistance-paired-comparison-2026-11-04.md" は "全モデルで `high` を使う準備の方向は承認済み" を含む

## Scenario: 提供元への上限伝達を未確認のまま実行可能と扱わない

- Then リポジトリファイル "docs/reports/qni-assistance-preparation-2026-11-05.md" は "SDK へ `maxTokens` と `maxTurns` が渡らない" を含む

## Scenario: SDK の taskBudget を累積出力の厳密な上限とみなさない

- Then リポジトリファイル "docs/reports/qni-budget-compatibility-2026-11-05.md" は "24,009" を含む

## Scenario: 帰属が曖昧な文字列を勝手に伏せ字にしない

- Then リポジトリファイル "docs/reports/qni-budget-compatibility-2026-11-05.md" は "確定した置換規則は0件" を含む

## Scenario: 公開候補の伏せ字は正確な対象が分かってから作る

- Then リポジトリファイル "docs/reports/qni-assistance-preparation-2026-11-05.md" は "認証ストアを再読して置換対象を補わない" を含む
