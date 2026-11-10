# Feature: 全測定用の依存を再承認した一式へ固定する

## Scenario: 予備試験とのBridge全体の識別差を隠さない

- Then リポジトリファイル "docs/reports/qni-native-full-study-ready.md" は "予備試験とはBridge全体のハッシュが異なる" を含む

## Scenario: 依存の個別ファイル台帳を固定する

- Then リポジトリファイル "scripts/qni_full_dependency_manifest.js" は "qni-full-dependency-manifest-v1" を含む
