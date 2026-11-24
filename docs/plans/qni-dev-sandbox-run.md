# qni 開発評価の Sandbox ランナー

## 段階ごとの記録

1. 試作の3ファイルを `422b8d0dbe891cf3939a3f074463342ce8512747` にコミットした。Node 26.12.1 の隔離コピーで `npm run typecheck` と `npm run check` が成功した。Cucumber の1671シナリオとパッケージのスモークテストが通った。
2. 認証ファイルのない固定イメージを作成し、別の Sandbox に復元して SHA-256 と qni の実行前検査を照合した。保存先は `~/.local/share/qni-evidence/dev-loop-sandbox-20261124/image.json`。スナップショットは約971 MB、復元は1.17秒、検査込みで18.36秒だった。
3. ランナーと集計の `--root` を追加した。Node 26.12.1 で再開、二重起動防止、OIDC の期限切れ、集計などの関連テスト11件が成功した。偽の SDK で通信障害3件の後に配布を止め、3台すべてを後始末することも確認した。モデルに要求した可能性がある評価単位は、結果を回収できない場合も自動で再送せず、途中証跡を残す。
4. `rep103` の4件を同時2件で実行した。最初の2件に開始記録が残った時点で `SIGINT` を送り、回収と停止を待って終了コード130で中断した。同じ引数で再開したところ最初の2件を飛ばし、残り2件を実行した。4件とも結果があり、評価単位ごとの起動記録は1件ずつで、全 Sandbox の認証削除と停止を確認した。

## 実行手順

Sandbox SDK 4.1.0 を専用のディレクトリにインストールし、`QNI_TRIAL_SANDBOX_SDK` にその `node_modules/@vercel/sandbox` の絶対パスを指定する。Node 26.12.1 と Vercel の認証ファイルを使う。アクセストークンの場合は `VERCEL_TOKEN`、`VERCEL_TEAM_ID`、`VERCEL_PROJECT_ID` をそろえる。OIDC の場合は `VERCEL_OIDC_TOKEN` を設定する。新しいイメージを作るときは、正式評価 v8 の固定値と一致する `dist` と Python 3.14 の仮想環境を `QNI_TRIAL_DIST` と `QNI_TRIAL_SYMBOLIC` に指定する。

```bash
sdk_dir=$(mktemp -d)
npm install --prefix "$sdk_dir" --ignore-scripts --no-audit --no-fund @vercel/sandbox@4.1.0
export QNI_TRIAL_SANDBOX_SDK="$sdk_dir/node_modules/@vercel/sandbox"
node_bin="$HOME/.local/share/mise/installs/node/26.12.1/bin/node"
auth_file="$HOME/.config/qni-sandbox/vercel.env"
"$node_bin" --env-file="$auth_file" scripts/qni_dev_sandbox_image.js --build
```

スナップショット作成時は Pi 認証を読み込まない。各評価では復元した環境を照合してから、一時的にゲストに Pi 認証を置く。評価用の Sandbox は永続化せず、回収後に認証ファイルを削除してセッションを停止する。OIDC を使う場合は、ホスト側で新規起動前に期限を確認する。期限切れまたは評価の時間上限と後始末に必要な残り時間がない場合は認証ファイルを更新する。

次は開発用252件の実行コマンド。新しい反復番号を使う。同じ反復を再開するときは同じ番号で起動する。

```bash
"$node_bin" --env-file="$auth_file" scripts/qni_dev_sandbox_run.js \
  --variant baseline --rep 0 --split dev \
  --efforts off,low,medium --arms qni-assisted,no-tools --parallel 2
```

`--dry-run` で対象を確認できる。`--max N` は対象の並び順の先頭 N 件を選ぶ。結果のある枠を飛ばしても選択範囲は変わらない。`--parallel` の既定値は2で、指定できる最大値は10。停止要求を受けたら新しい配布を止め、実行中の回収と後始末を待つ。強制終了後は次の同じ反復の起動時に残った Sandbox の回収と停止を試みる。モデルに到達したか不明な枠は自動で再送せず、`attempts/` に証跡を残す。認証・通信などの障害が完了順に3件続くと新規配布を止める。

集計では `node scripts/qni_dev_report.js --root "$HOME/.local/share/qni-evidence/dev-loop-sandbox-20261124" --cand baseline` のように保存先を指定する。

## 実測と252件の見込み

試運転の証跡は `~/.local/share/qni-evidence/dev-loop-sandbox-20261124/baseline/rep103/cells/` にある。同ルート直下の `rep103-first.log`、`rep103-resume.log`、`rep103-verification.json` が中断と再開の記録、`trial-commit-npm-check.log` が試作コミット前の全体チェックの記録。

| 区間                     | 4件の平均 |      4件の範囲 |
| ------------------------ | --------: | -------------: |
| Sandbox 起動・復元       |    1.33秒 |   1.20〜1.46秒 |
| ゲスト準備・ハッシュ照合 |   12.71秒 |  9.67〜15.94秒 |
| 評価と採点               |   25.64秒 |  4.41〜60.03秒 |
| 証跡の回収               |    3.13秒 |   2.01〜5.94秒 |
| VM の稼働                |   43.31秒 | 19.34〜80.28秒 |

ゲスト準備は試作の115.24秒から平均12.71秒に短縮した。約103秒、89%の短縮で、1件ごとの約310 MBの転送とシステムパッケージの導入も省けた。

ローカルの基準 `rep1` の6条件の平均評価時間は約30.2秒。今回観測した起動・準備・回収と後始末を加えると1件約48秒で、同時2件なら252件は**約1時間40分**。配布の偏りやモデル側の利用制限を含めた目安は**1時間40分〜2時間**。

`iad1` の Pro 単価では、1件あたり CPU 使用15秒、2 GB のメモリ課金時間を平均1.25分と仮定すると、252件の CPU・メモリは**約0.36米ドル**。約971 MBのスナップショットを7日保存する場合は約0.02米ドル相当。Hobby の空き枠内なら Vercel の追加料金は0米ドル。実際の CPU 課金使用量、通信、モデルの利用枠は別途確認する。 [Vercel Sandbox の料金と上限](https://vercel.com/docs/sandbox/pricing)
