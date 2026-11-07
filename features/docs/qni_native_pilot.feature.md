# Feature: 記号計算を含む検算必須の新しい24枠

## Scenario: 新規系列を固定プロファイルで分離する

- Then リポジトリファイル "scripts/qni_native_verification_profile.js" は "native-verification-v2" を含む

## Scenario: 300秒を主予算にする

- Then リポジトリファイル "scripts/prepare_qni_native_verification_pilot.js" は "initialization-inclusive 300 seconds" を含む

## Scenario: 旧系列の最終実行許可を流用しない

- Then リポジトリファイル "scripts/qni_native_verification_profile.js" は "43" を含む
