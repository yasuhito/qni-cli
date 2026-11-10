# Feature: 承認済みの全測定を固定設定で準備する

不変の計画と `native-verification-v2` の方式を使い、21設定、63課題、両条件の2646回答をオフラインで準備する。126件の課題指示と共通指示、道具定義のバイト列は変えない。Lunaの要求値 `off` は実効値 `none` に対応する。

準備処理は重複、順序変更、パスの逸脱、シンボリックリンク、入力の変更、既存保存先への上書きを拒否する。認証を開かず、要求や実行許可を作らない。実行入口は固定の `--run ID CHECKED_CALLER_SHA` と `--finish ID` だけとし、監督者による別の確認済み実行指示を待つ。

候補03は候補01と02を保持する。再承認したBridge全体のe87という値は、予備試験のb519と異なる。未保存項目による差は未解明であり、同一とは扱わない。グローバルnpmの新しい値を受け入れたmtime上の根拠も、全差分の暗号学的証明とは呼ばない。

不足依存は既存キャッシュの `change-case@5.4.4` だけを復元する。グローバル変更、npm install、ダウンロード、ライフサイクル処理、SDKの降格はしない。SDK 0.3.308とPi 1.5.0の固定保存先へ解決することを照合する。

指示52の失敗した検証補助処理による成功フラグは無効である。失敗02と03を保存し、以後は予定ではなく実際の終了結果から判定する。

## Scenario: 全測定の枠数を固定する

- Then リポジトリファイル "scripts/qni_native_full_profile.js" は "slotCount: 2646" を含む

## Scenario: 全測定の枠IDを4桁にする

- Then リポジトリファイル "scripts/qni_native_full_profile.js" は "idWidth: 4" を含む

## Scenario: 準備は不変の承認済み計画を使う

- Then リポジトリファイル "scripts/prepare_qni_native_full_study.js" は "/full-study-plan-private/proposal-v1" を含む

## Scenario: 準備だけでは実行を許可しない

- Then リポジトリファイル "scripts/prepare_qni_native_full_study.js" は "liveAuthorized: false" を含む

## Scenario: 復元後の候補を旧候補から分離する

- Then リポジトリファイル "scripts/qni_native_full_profile.js" は "candidate-plan-03" を含む

## Scenario: ランタイムの再承認を記録する

- Then リポジトリファイル "scripts/prepare_qni_native_full_study.js" は "runtimeApproval" を含む

## Scenario: SDKとPiの解決先を検査する

- Then リポジトリファイル "scripts/prepare_qni_native_full_study.js" は "verifyProvidedDependencies" を含む

## Scenario: 復元した私用依存の保存先を固定する

- Then リポジトリファイル "scripts/qni_native_full_profile.js" は "bridgeDependencyRoot" を含む
