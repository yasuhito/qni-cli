# qni 開発評価の Vercel Sandbox 試作

基準変種の `qni-assisted`、推論量 `medium`、課題 `preparing-states/all-bell-states-2` を1件だけ走らせる。実行と採点には既存の `qni_dev_cell.js` を使う。

## 起動

Vercel Sandbox SDK 4.1.0 を専用のディレクトリにインストールする。現在のチェックアウトの依存関係には追加しない。Vercel の認証ファイルは Node の `--env-file` で読み込む。`QNI_TRIAL_DIST` は正式評価 v8 の固定値と一致する既存の `dist`、`QNI_TRIAL_SYMBOLIC` は Python 3.14 用の SymPy と mpmath が入った仮想環境を指す。

```bash
sdk_dir=$(mktemp -d)
npm install --prefix "$sdk_dir" --ignore-scripts --no-audit --no-fund @vercel/sandbox@4.1.0
export QNI_TRIAL_SANDBOX_SDK="$sdk_dir/node_modules/@vercel/sandbox"
"$HOME/.local/share/mise/installs/node/26.12.1/bin/node" \
  --env-file="$HOME/.config/qni-sandbox/vercel.env" \
  scripts/qni_dev_sandbox_trial.js 103
```

`--prepare-only` を反復番号の後ろに付けると、固定値の照合と転送用アーカイブの作成だけを実行する。証跡は `~/.local/share/qni-evidence/dev-loop-sandbox-trial/baseline/rep<番号>/cells/` に戻る。実行時間と隔離の判定は隣の `sandbox-trial.json` に記録する。完了の目印は開発評価が書く `result.json`。ファイルの中身は元のまま保存し、完了の目印は回収の最後に置く。

## 試作結果

2026年11月24日、`rep102` がモデル要求11回、qni の呼び出し10回で完了した。必須検証は `verified`、採点は `incorrect` だった。証跡は `baseline/rep102/cells/qni-assisted-medium-preparing-states__all-bell-states-2/` にあり、`result.json` の項目を既存の同条件 `rep1` と照合した。

| 区間                             |     実測 |
| -------------------------------- | -------: |
| ローカルで転送用アーカイブを準備 |  27.34秒 |
| Sandbox 起動                     |   0.89秒 |
| ゲスト準備、転送、実行前検査     | 115.24秒 |
| 評価と採点                       |  29.48秒 |
| 証跡の回収                       |   3.77秒 |
| セッション稼働                   | 150.19秒 |

転送したアーカイブは約310 MB。固定した Node と実行物のハッシュ検査、および数値ゲートの追加と記号計算の検査が通った。ローカルの `rep1` と比較し、元のシステム文、ユーザー文、変種、ドライバのハッシュと、モデル・推論量・ツール設定が一致した。実効システム文のハッシュは異なり、ローカルの `rep1` の採点は `correct` だった。ローカルの `rep0` はドライバと変種のハッシュが異なる。

`rep100` と `rep101` は内側の Bubblewrap の起動前検査で停止した。原因はゲストの既定ユーザーに渡る capability を Bubblewrap が拒否したことだった。`rep102` は外側を PID・マウント名前空間だけに変え、評価プロセスの起動時に ambient・inheritable capability を落として通った。実行後にゲストの認証ファイルの削除と Sandbox の停止を確認した。

## 比較条件

- Node 26.12.1、qni のビルド済みファイル、Pi SDK、凍結された実行環境、選択した課題の入力を持ち込み、評価前に既存のハッシュ検査を通す。
- Linux のライブラリ配置に合わせて Vercel の Arch Linux イメージを使う。システムパッケージとゲストカーネルは Vercel 側の版になる。同じ名前空間の設定を試し、その中で Bubblewrap による qni の実行と終了時の後始末を確認する。数値ゲートの追加と記号計算を試し、認証情報の転送は検査成功後に行う。 [Vercel の管理イメージ](https://vercel.com/docs/sandbox/concepts/images)
- Arch Linux のゲストでは、外側のユーザー名前空間を PID・マウント名前空間と組み合わせると `/proc` のマウントが拒否された。PID・マウント名前空間だけを作ってから、`setpriv` でゲストが渡す ambient・inheritable capability を落とす方法を試す。外側の名前空間を使わない起動も検査し、その場合は評価単位ごとの Firecracker マイクロ VM とセッション停止が外側の隔離と後始末を受け持つ。どの方法でも内側の Bubblewrap が成功したときだけ開始する。`timeout --signal=KILL 330s` と、元の起動環境 `PATH`、`HOME`、`LANG` を使う。 [Vercel Sandbox の隔離](https://vercel.com/docs/sandbox/concepts/security)
- 実効システム文に作業場所のパスが入る。試作の反復番号や VM 内の環境差を記録して、採点結果と処理時間を比較する。ホストの負荷を待つローカルのランナーは省き、VM の負荷を実行単位の証跡に残す。
- モデルは既存の Pi OAuth 認証を使う。資格情報は VM 内で権限 600 のファイルに置き、評価中の外向き通信は ChatGPT と OpenAI の認証先に制限する。VM の永続化を無効にし、回収後に認証ファイルを削除してセッションを止める。 [Vercel Sandbox の通信制限](https://vercel.com/docs/sandbox/concepts/firewall)

## 費用と並列実行の見込み

`iad1` の Pro 単価で、`rep102` の VM 稼働時間をメモリ3分として計算すると、メモリ 2 GB 分は約 0.0021 米ドル。CPU を30秒使ったと仮定すると合計約 0.0032 米ドル、1 vCPU を実測の VM 稼働時間中ずっと使ったと仮定すると合計約 0.0075 米ドル。CPU の実測使用時間、通信の課金使用量、モデルの請求額は未取得。Hobby の月間枠は CPU 5 時間、メモリ 420 GB 時間、作成 5,000 件、通信 20 GB。枠内なら追加料金はない。モデルのトークン数は `sandbox-trial.json` に記録した。 [Vercel Sandbox の料金と上限](https://vercel.com/docs/sandbox/pricing)

| 項目                                  |  Hobby |        Pro |
| ------------------------------------- | -----: | ---------: |
| 同時実行中の Sandbox                  |     10 |     10,000 |
| 1セッションの上限                     |   45分 |     24時間 |
| 1台の最大 vCPU                        |      4 |          8 |
| vCPU 確保の初期値から上限まで（毎分） | 20〜40 | 150〜5,000 |
| 管理 API の要求数（毎分）             |  1,000 |     10,000 |

実測の1件約3分を並列時にも維持できれば、同時10件で252件を処理する時間は約1時間17分。転送帯域、モデル側の利用制限、再試行で所要時間が伸びる。1件の CPU 使用を30秒と仮定すれば252件で約2.1 CPU 時間。各 VM が150秒間 CPU を使い続ける場合は約10.5 CPU 時間になる。 [Vercel Sandbox の料金と上限](https://vercel.com/docs/sandbox/pricing)

本番に必要な作業

- 認証情報を含まない固定イメージを用意し、各回のパッケージ導入とアーカイブ転送を減らす。
- 同時2件程度から増やし、Vercel とモデルの利用制限、CPU、転送量を観測する。
- 既存ランナーに同時実行数の制御、途中再開、モデルに要求が届いた枠の重複実行防止を足す。
- 同じ課題の両条件でプロンプト、採点、ツールの分類を照合する。
