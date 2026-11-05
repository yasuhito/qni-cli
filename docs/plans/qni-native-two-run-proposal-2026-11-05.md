# 通常の Pi 認証を使う2実行の提案

## 承認待ちの範囲

これは実行承認を求めるための案であり、実推論の承認ではない。実装の参照 HEAD は `484d95b9ebec85abe68df709dc892c2aab79d635`。今回は製品コードを変更せず、既存の実装と証拠も削除していない。旧8実行の処理は実行不可のまま残す。

推奨候補は `openai-codex/gpt-6-luna` の `high`。人間が選んだ4モデルのうち、組み込み Codex と qni の模擬往復を確認済みの候補である。今回は Claude Code の追加プロセスや道具連携を必要としないものを提案する。優劣を測定した結果としての選択ではない。モデルの最終選択はまだ人間が承認していない。

| 項目                 | 提案する固定値                                                     |
| -------------------- | ------------------------------------------------------------------ |
| 課題                 | `basic-gates/two-qubit-gate-1`                                     |
| 課題の木             | `c8ed36f52b2ad3d27cc9477696d64d1d333f0594`                         |
| 課題ファイル SHA-256 | `50e6fb634f407c868484e9804099e25425ce2fc5ebb8472b8b7b5c11c239c2f9` |
| モデル候補           | `openai-codex/gpt-6-luna`                                          |
| 思考量               | `high`                                                             |
| 実行                 | 新規セッションで道具なし1回、qni だけ1回。この順で直列             |
| 言語実行環境         | Node 26.12.1、Pi SDK 1.5.0                                         |
| 解答処理全体の寿命   | 各300秒。初期化込み、延長なし。合計最大600秒                       |
| 初期化               | 最大30秒。300秒の内側で数える                                      |
| 見えるターン         | 各最大6                                                            |
| qni                  | 最大12呼び出し、各5秒、返却最大8000 Unicode文字                    |
| 回路                 | 最大8量子ビット、256ステップ、65536バイト                          |
| 事後採点             | モデル処理終了後に別処理で各最大10秒                               |

8実行、追加16実行、504実行は始めない。再試行、代替提供元、圧縮、補助推論を追加しない。

## 一番小さい接続箇所

Pi 全体の認証を一時 HOME へ移すのをやめる。Pi SDK を通常のファイルシステム上で使い、qni の子だけを既存の隔離処理に入れる。

公式 SDK の `ModelRuntime` は、認証ストアとモデル設定を別々に指定できる。`modelsPath: null` は全体の `models.json` を使わず、組み込みの提供元を使う指定である。認証を差し替えなければ、標準の `AuthStorage` が通常の Pi 認証を所有する。書き戻しとロックも標準実装へ任せる。

実行承認後の接続は次の標準呼び出しで足りる。これは今回実行したコードではない。

```js
const modelRuntime = await ModelRuntime.create({
  modelsPath: null,
  allowModelNetwork: false,
  refreshOnCreate: false,
});
const model = modelRuntime.getModel("openai-codex", "gpt-6-luna");
// model/provider/api/baseUrl/high が固定値でなければ prompt 前に停止する。
const { session } = await createAgentSession({
  cwd: workspace,
  modelRuntime,
  model,
  thinkingLevel: "high",
  settingsManager: SettingsManager.inMemory(PI_TASK_SETTINGS),
  sessionManager: SessionManager.inMemory(workspace),
  resourceLoader: explicitEmptyResourcesWithSavedSystemPrompt,
  tools: arm === "qni-assisted" ? ["qni"] : [],
  customTools: arm === "qni-assisted" ? [boundedQniTool] : [],
});
```

`allowModelNetwork: false` はモデル一覧の取得を禁止する指定であり、承認後の推論通信を禁止する指定ではない。`PI_TASK_SETTINGS` は `src/research_solver.ts` の既存値をそのまま使う。`retry.enabled: false`、`retry.provider.maxRetries: 0`、`transport: "sse"`、`cacheWarming: "off"`、`compaction.enabled: false` を維持する。SSE を固定し、WebSocket からの代替経路を使わない。組み込みの `openai-codex-responses` と `https://chatgpt.com/backend-api` も固定する。親環境からの提供元・モデル・プロキシ・Node ローダーなどの上書きは、既存の方針どおり値を出さずに拒否する。通常の HOME と Pi 認証所有者の場所だけは人間が明示した既存の場所を使い、キーを環境変数へ取り出して渡すことはしない。

資源の読み込みは公式 `examples/sdk/12-full-control.ts` の明示的な方法を使う。拡張、MCP、スキル、指示ファイル、履歴、プロンプトの自動探索を空にし、保存済みのシステム文だけを返す。SDK は CLI の MCP・codemode・tool_search 拡張を既定では読み込まない。今回は明示的にも読み込まない。

`boundedQniTool` に必要なのは、既存の `scripts/qni_pilot_tool.js` の `runQni(runtime, workspace, args, signal)` を呼び、既存の道具定義と呼び出し数・ターン上限を渡す薄い接続処理だけである。既存の `scripts/qni_pilot_extension.js` にある記録と制限の動作を再利用し、認証や新しい実行管理は加えない。

通常 CLI の手動起動も可能だが、通常の認証を使いながら全体のモデル設定・設定読み込みを確実に分ける指定が必要になる。今回確認した CLI の文書には `modelsPath: null` に相当する引数がない。全体設定を編集するより、上の標準 SDK 呼び出しの方が直接的である。

## 実際の手順

1. 人間の個別承認で、モデル、2実行、通常の認証所有者と書き戻し、下記の強制終了時の注意を固定する。
2. 私有の固定パスに空の作業場所を作る。課題本文とゲート一覧を事前に取り出し、両条件で同じ保存済み入力を使う。標準解や採点結果を置かない。
3. 上の標準 SDK の呼び出しと既存 qni 処理をつなぐ、一度限りの短い呼び出しファイルを用意する。資源の自動探索、道具集合、設定、固定モデルを推論前に照合する。模擬検証と最終ファイルのハッシュを記録する。大きな実行管理を作らない。
4. 通常の認証所有者の下で、道具なしを1回だけ実行する。終了と子の終了を確認してから作業場所を私有保存先へ移す。同じ固定パスを空に作り直し、qni だけで1回実行する。前の回答を渡さない。
5. モデル処理が終了してから、既存の中立 JSON 変換と `qni benchmark run` で事後採点する。実行中は標準解に接続しない。

SDK の外側の寿命には、通常の Unix の `timeout` と PID 名前空間だけを使う案とする。ファイルシステムや認証の割り当ては変えない。

```sh
# 個別承認と最終の呼び出しファイルの照合前には実行しない。
/usr/bin/timeout --signal=KILL 300s \
  /usr/bin/unshare --user --map-current-user --pid --fork --kill-child=SIGKILL \
  "$NODE" "$DIRECT_NATIVE_CELL" --arm "$APPROVED_ARM"
```

これは最終コマンドの形であり、`DIRECT_NATIVE_CELL` はまだ実装・承認していない。旧 `executeCell` の停止条件を外して流用する手順ではない。上限を超えたらそのまま失敗として残し、再試行しない。

## 入力の固定値

入力は私有の `pilot-direct-native-proposal-private/` に保存した。公開用の未加工ログとは別物である。

| 入力                                    | SHA-256                                                            |
| --------------------------------------- | ------------------------------------------------------------------ |
| `system.txt`                            | `c9b7be91cec83592eb4d49511a558bc101c128ab325fc11cd931306a535fc7ca` |
| `user.txt`                              | `46d37788ffc3d99bd385cda69e6501d6779d796ca0300d7906df19b7d3e196ff` |
| SDK が組み立てた `effective-system.txt` | `0d184d4306655b8ac6191190a064b3122dc243eaceb15ca66c8b23492c80ef68` |

`effective-system.txt` は保存したシステム文に Pi が固定の作業場所を付けたもの。両条件で同じパスを使い、同じ本文になることを呼び出しなしで確認した。実 qni 定義をつなぐ最終照合でも一致を確認し、追加文が入るならこの案のハッシュで実行しない。道具宣言の有無は比較する差である。

## 保つ隔離と保証しないこと

モデルへ宣言する道具は空、または `qni` 一つだけである。読み取り専用の `read`・`grep`・`find`・`ls` も有効にしない。`bash`、ファイル編集、codemode、検索、他の MCP も使わせない。存在しない道具名をホストの標準道具へ振り替えない。

qni は既存の Bubblewrap による作業場所・ネットワーク・PID・環境の隔離を維持する。ホストの認証、リポジトリ全体、課題の木、標準解、他条件の保存先を割り当てない。回路と検算だけを許可し、`benchmark`・`research`・汎用シェル・任意ファイル読み込みは禁止したままとする。

一方、通常の Pi SDK 自体はホストのファイルシステムとネットワークへ到達できる。道具を無効にすることは、SDK プロセスからホストの全ファイルを物理的に隠す保証ではない。信頼するネイティブ実装に認証のアクセスを任せ、モデルの道具・入力経路から非公開の標準解を渡さない設計である。完全なエージェント隔離とは呼ばない。

## 通常の認証への影響と残る承認

承認後、Pi の標準実装が通常の認証ストアを読み、必要なら OAuth 更新と書き戻しを行う。通常の隣接ロック作成にも書き込みが必要になる。ストア全体を標準実装が解析する可能性はあるが、作業側で値を取り出し、表示・コピー・ハッシュ化はしない。人間が通常使っている認証所有者と保存先であることを、値を見ずに明示する必要がある。

認証ファイルのコピー、読み取り専用割り当て、独自の資格情報仲介、手作業のトークン更新、全体設定の変更はしない。モデル一覧の保存も `modelsPath: null` によりメモリ内になる。セッションと設定はメモリ内にし、HOME 全体を保存しない。

書き戻し可能にすれば以前の読み取り専用による `EROFS` は避けられる。ただし、遠隔更新と保存の間に300秒の強制終了が重なる危険をなくしたとは主張しない。これは通常の認証所有者を途中で終了させる場合の残る注意である。期限を黙って延ばす、トークンをコピーする、新規ログインで保証したことにする、といった回避はしない。この点を含む通常認証のアクセス・書き戻しと寿命への承認がなければ実行しない。

ローカルの終了で遠隔の請求停止を保証せず、累積トークン・金額の厳密な上限も主張しない。観測したターンと利用量を残し、欠けた利用量や見えない上流要求は不明と記す。失敗をゼロ利用量へ置き換えない。

今回の最小の停止理由は、モデルと上記2実行・通常認証の影響への個別承認がまだないこと、および短い最終呼び出しファイルが未作成・未照合であること。別の認証の仕組みを作る作業には進まない。`auth-refresh-writeback` は承認済みの新しい実行設計で置き換わるまで未解決のままにする。未加工ログの公開と内容レビューは別の HOLD であり、この研究準備の前提にはしない。

## 今回確認した範囲と出典

Pi 1.5.0 の公式 `docs/sdk.md`、`docs/providers.md`、`docs/cli.md`、`docs/cli-integration.md` と `examples/sdk/05-tools.ts`、`06-extensions.ts`、`09-api-keys-and-oauth.ts`、`12-full-control.ts` を参照した。インストール済み `core/model-runtime.js` と `core/sdk.js`、提供元の SSE 再試行処理も確認した。

既存 Bridge の提供元経路は Claude Code に `tools: []` を渡し、明示した Pi の道具を MCP にする構成だった。AskClaude 経路は別である。今回はその経路を使わないため、Claude のネイティブ道具やクラウド MCP を追加しない。

外部ネットワークのない環境で、空のメモリ内認証を使って標準 SDK のセッション構築だけを確認した。組み込み Luna/high、空の道具集合と qni だけの集合、共通の実効システム文を確認した。qni 定義は登録検証用の代用品であり、実道具往復を再確認した試験ではない。`prompt()` は呼ばず、実認証のアクセスや認証通信もしていない。実認証、実推論、全体設定の変更、push、公開は0件である。
