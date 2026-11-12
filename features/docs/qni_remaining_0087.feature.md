# Feature: 二つの停止系列を保全して残り2559枠だけを準備する

## Scenario: 元の87開始枠を別の版として固定する

- Then リポジトリファイル "docs/plans/qni-native-remaining-0087.md" は "0033は未判定" を含む

## Scenario: 固定した0087から2645だけを対象にする

- Then リポジトリファイル "scripts/qni_native_remaining_profile.js" は "firstSlot: 87" を含む

## Scenario: 0086の過去の分類を変更しない

- Then リポジトリファイル "docs/plans/qni-native-remaining-0087.md" は "tool_security_violation" を含む

## Scenario: 新しい実行許可まで推論を始めない

- Then リポジトリファイル "docs/plans/qni-native-remaining-0087.md" は "finalGo:false" を含む
