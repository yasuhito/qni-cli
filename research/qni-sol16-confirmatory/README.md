# 16量子ビット確認評価の実行入口

事前登録の草案は [確認評価の計画](../../docs/plans/qni-sol16-error-reduction-prereg-draft.md) を参照する。

提出検査は `node research/qni-sol16-confirmatory/verify.cjs <課題ディレクトリ> <ビルド済みのリポジトリ>` で実行する。入力は `task.md`、`prompt.md`、`reference.json`、`derivation.md`、`checks.json`、`wrong/*.json`。第7回試作と同じ検査を使い、参照解の合格、誤答例の不合格、代表検算での正誤の識別を確かめる。課題 ID の `block-unitary` と `fourier-action` の区分は全入力の作用、`conditional-action` は複数入力での採点として検査する。

承認後の1枠の入口は `node scripts/qni_sol16_confirmatory.js <計画ディレクトリ> <実行名> <課題ID> <no-tools|qni-assisted> [0|1]`。初回は `0`。外部の計画ディレクトリに `plan.json`、`sol-model.json`、`qni-tool.json`、初期プロンプト、`tasks/<課題ID>.md` を用意する。計画は開発評価ランナーと同じ `cells`、`tasks`、`caps`、`environmentPins` を持ち、両腕の初回に使うプロンプト情報を課題の `armUserFiles.no-tools` と `userSha256ByArm.no-tools` に指定する。計画の `systemSha256` と課題の `taskFileSha256` も照合する。

起動記録は `~/.local/share/qni-evidence/dev-record-limit-v1/sol16-confirmatory/` 以下に枠・試行ごとに保存する。初回試行の `launch.json` に `retryEligible: true` がある場合だけ、同じ入力で `1` を指定できる。起動順、並列度、基盤障害時の中断、再試行の時期は実行管理側で扱う。

模擬検証は Linux のローカル実行環境で `npm run build` の後に `QNI_SOL16_MOCK=1 node --test --test-name-pattern="Sol16 entry" scripts/qni_dev_cell.test.js` を実行する。モデル接続を模擬し、実際の数値採点器と検算ツールを使う。
