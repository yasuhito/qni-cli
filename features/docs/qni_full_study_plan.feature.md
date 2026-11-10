# Feature: 2646回答の全測定を実行前に審査する

## Scenario: 予備試験の回答を全測定へ流用しない

- Then リポジトリファイル "docs/plans/qni-native-full-study-2646.md" は "2646件全てを新しい回答" を含む

## Scenario: 予備試験の承認を全測定の実行許可にしない

- Then リポジトリファイル "docs/plans/qni-native-full-study-2646.md" は "全測定の実行は未承認" を含む

## Scenario: 最大思考量にも300秒を適用する影響を事前に示す

- Then リポジトリファイル "docs/plans/qni-native-full-study-2646.md" は "max も300秒" を含む

## Scenario: 上限時間と実績の外挿を区別する

- Then リポジトリファイル "docs/plans/qni-native-full-study-2646.md" は "242.55時間" を含む

## Scenario: 元の不許可提出を事後に採点し直さない

- Then リポジトリファイル "docs/plans/qni-native-full-study-2646.md" は "元の提出は再採点しない" を含む
