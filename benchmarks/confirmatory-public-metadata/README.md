# 公開由来の確認評価課題

公開候補104件のうち88件を移植しました。残る16件は、固定回路へ移すと原題の制約が失われるか、固定した操作がほかの課題と実質的に重なるため、オーナーの判断に回します。

| 出典               |    候補 |   移植 | 見送り | 許諾文                                      |
| ------------------ | ------: | -----: | -----: | ------------------------------------------- |
| 現行 Quantum Katas |      40 |     33 |      7 | [MIT](licenses/quantum-katas-current.txt)   |
| 旧 Quantum Katas   |      34 |     32 |      2 | [MIT](licenses/quantum-katas-legacy.txt)    |
| Qiskit HumanEval   |      18 |     12 |      6 | [Apache-2.0](licenses/qiskit-humaneval.txt) |
| QuanBench          |       3 |      2 |      1 | [MIT](licenses/quanbench.txt)               |
| QCircuitEval       |       3 |      3 |      0 | [MIT](licenses/qcircuit-eval.txt)           |
| QCircuitBench      |       6 |      6 |      0 | [MIT](licenses/qcircuit-bench.txt)          |
| **合計**           | **104** | **88** | **16** |                                             |

## 移植した課題の種類

| 出典               | 基本ゲート | 複数量子ビットゲート | 状態準備 | 量子フーリエ変換 | 可逆計算・オラクル | 単一量子ビットゲート | 重ね合わせ |   合計 |
| ------------------ | ---------: | -------------------: | -------: | ---------------: | -----------------: | -------------------: | ---------: | -----: |
| 現行 Quantum Katas |          1 |                    3 |        3 |                0 |                 26 |                    0 |          0 |     33 |
| 旧 Quantum Katas   |          0 |                    1 |        0 |                1 |                 27 |                    1 |          2 |     32 |
| Qiskit HumanEval   |          3 |                    8 |        0 |                1 |                  0 |                    0 |          0 |     12 |
| QuanBench          |          0 |                    1 |        1 |                0 |                  0 |                    0 |          0 |      2 |
| QCircuitEval       |          0 |                    1 |        2 |                0 |                  0 |                    0 |          0 |      3 |
| QCircuitBench      |          0 |                    0 |        2 |                0 |                  3 |                    0 |          1 |      6 |
| **合計**           |      **4** |               **14** |    **8** |            **2** |             **56** |                **1** |      **3** | **88** |

## 見送りの明細

| 出典               | 上流の課題 ID                                                                                                                                                                                      | 種類                 | 理由                                                                                                                                                               |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Qiskit HumanEval   | [`qiskitHumanEval/7`](https://github.com/qiskit-community/qiskit-human-eval/blob/555f329651209e6eb108787cff30626a03a4cadf/dataset/dataset_qiskit_test_human_eval.json)                             | 単一量子ビットゲート | 未束縛の角度パラメーター theta を持つゲートを返すこと自体が目的であり、数値角しか持たない JSON に固定すると目的が失われる。                                        |
| Qiskit HumanEval   | [`qiskitHumanEval/38`](https://github.com/qiskit-community/qiskit-human-eval/blob/555f329651209e6eb108787cff30626a03a4cadf/dataset/dataset_qiskit_test_human_eval.json)                            | 複数量子ビットゲート | 上流は H・CRz・H・CRy の四命令を位置ごとに照合する。凍結採点器は指定ユニタリを比較できるが、角度を共有する未束縛パラメーターと厳密な命令列をそのまま検査できない。 |
| Qiskit HumanEval   | [`qiskitHumanEval/69`](https://github.com/qiskit-community/qiskit-human-eval/blob/555f329651209e6eb108787cff30626a03a4cadf/dataset/dataset_qiskit_test_human_eval.json)                            | 複数量子ビットゲート | 上流は H 2 個、CS 1 個、CS† 1 個、深さ 4 を要求する。等価な制御位相は表現できても、凍結採点器にゲート数・深さの構造制約がない。                                    |
| Qiskit HumanEval   | [`qiskitHumanEval/70`](https://github.com/qiskit-community/qiskit-human-eval/blob/555f329651209e6eb108787cff30626a03a4cadf/dataset/dataset_qiskit_test_human_eval.json)                            | 複数量子ビットゲート | 上流は H 2 個、CSWAP と CS† を各 1 個、深さ 4 として検査する。凍結採点器は語彙を絞ってもこの構造を保証できない。                                                   |
| Qiskit HumanEval   | [`qiskitHumanEval/71`](https://github.com/qiskit-community/qiskit-human-eval/blob/555f329651209e6eb108787cff30626a03a4cadf/dataset/dataset_qiskit_test_human_eval.json)                            | 複数量子ビットゲート | 原題は H・制御付き √X・H の列で、制御付き √X を凍結語彙が扱わない。                                                                                                |
| Qiskit HumanEval   | [`qiskitHumanEval/118`](https://github.com/qiskit-community/qiskit-human-eval/blob/555f329651209e6eb108787cff30626a03a4cadf/dataset/dataset_qiskit_test_human_eval.json)                           | 複数量子ビットゲート | 公開テストは C3SXGate がネイティブ命令として一つあることを要求する。凍結語彙に三重制御 √X がない。                                                                 |
| QuanBench          | [`42`](https://github.com/GuoXiaoYu1125/Quanbench/blob/562b6ee545dd32823c84cb173bd88e710533f2dc/QuanBench44.jsonl)                                                                                 | 単一量子ビットゲート | 原題は Rz と √X だけで分解する。凍結した中立語彙に √X がなく、Rx と位相を使う別の分解に置き換えると許可ゲート制約が変わる。                                        |
| 現行 Quantum Katas | [`marking_oracles__kth_bit`](https://github.com/microsoft/qsharp/blob/0e58afc2fbb3fb8db806412b045acc0c675f8ce3/katas/content/marking_oracles/kth_bit/index.md)                                     | 可逆計算・オラクル   | 古典添字を固定すると、選んだ一線から標的への既存 CNOT と同じ作用になる。添字ごとに回路を生成する提出は固定 JSON で表現できない。                                   |
| 現行 Quantum Katas | [`marking_oracles__contains_substring_p`](https://github.com/microsoft/qsharp/blob/0e58afc2fbb3fb8db806412b045acc0c675f8ce3/katas/content/marking_oracles/contains_substring_p/index.md)           | 可逆計算・オラクル   | 開始位置と文字列を固定すると、接頭パターンの標識と線の置換だけで同じ部分列照合になる。                                                                             |
| 現行 Quantum Katas | [`marking_oracles__pattern_match`](https://github.com/microsoft/qsharp/blob/0e58afc2fbb3fb8db806412b045acc0c675f8ce3/katas/content/marking_oracles/pattern_match/index.md)                         | 可逆計算・オラクル   | 添字列とパターンを固定すると、接頭パターンの標識と線の置換だけで同じ部分列照合になる。                                                                             |
| 現行 Quantum Katas | [`oracles__kth_bit_oracle`](https://github.com/microsoft/qsharp/blob/0e58afc2fbb3fb8db806412b045acc0c675f8ce3/katas/content/oracles/kth_bit_oracle/index.md)                                       | 可逆計算・オラクル   | 古典添字を固定すると、選んだ一線の既存 Z とまったく同じ作用になる。添字ごとに回路を生成する提出は固定 JSON で表現できない。                                        |
| 現行 Quantum Katas | [`superdense_coding__alice_sends_message`](https://github.com/microsoft/qsharp/blob/0e58afc2fbb3fb8db806412b045acc0c675f8ce3/katas/content/superdense_coding/alice_sends_message/index.md)         | 基本ゲート           | 固定メッセージごとの目標は既存のベル状態変換と一致する。全メッセージで演算が変わる元の課題は一つの固定 JSON で表せない。                                           |
| 現行 Quantum Katas | [`teleportation__reconstruct_message`](https://github.com/microsoft/qsharp/blob/0e58afc2fbb3fb8db806412b045acc0c675f8ce3/katas/content/teleportation/reconstruct_message/index.md)                 | 複数量子ビットゲート | 古典ビットごとに適用する補正が変わる。同じ JSON で入力に応じた回路生成はできず、固定すると基本パウリ操作の合成だけになる。                                         |
| 現行 Quantum Katas | [`teleportation__reconstruct_message_charlie`](https://github.com/microsoft/qsharp/blob/0e58afc2fbb3fb8db806412b045acc0c675f8ce3/katas/content/teleportation/reconstruct_message_charlie/index.md) | 複数量子ビットゲート | 3 個の古典ビットに応じて補正回路を作る元の課題は、古典入力を持たない固定 JSON では表せない。                                                                       |
| 旧 Quantum Katas   | [`PhaseEstimation/1.2`](https://github.com/microsoft/QuantumKatas/blob/1a4740ff70ceffebde73d1434b2dedbe27643300/PhaseEstimation/Tasks.qs#L50)                                                      | 量子フーリエ変換     | 未知の単一量子ビットユニタリ U と累乗指数を受け取って新しい操作を返す。固定 JSON は操作を入力として受け取ることも、回路を生成して返すこともできない。              |
| 旧 Quantum Katas   | [`QFT/3.1`](https://github.com/microsoft/QuantumKatas/blob/1a4740ff70ceffebde73d1434b2dedbe27643300/QFT/Tasks.qs#L222)                                                                             | 量子フーリエ変換     | 指数を固定すると剰余 4 により恒等・既存 QFT・既存の逆 QFT・同じ棚卸しにある 2 の補数のいずれかに縮退する。指数ごとに回路を変える提出を表せない。                   |

## ファイルと確認記録

幅や古典引数の固定値は、移植した課題ごとの台帳に記録しました。Qiskit HumanEval 57・59 は公開本文にある許可ゲートとユニタリを、130 は正方向回路の逆ユニタリを採点します。上流の SDK テストで使う命令の個数や回路オブジェクトの同一性の扱いも、各課題の台帳に記録しました。

- 配信用本文は [confirmatory-public-prompts](../confirmatory-public-prompts/)、採点用 Markdown は [confirmatory-public](../confirmatory-public/) にあります。
- 模範解答と誤答の中立 JSON は [solutions/confirmatory-public](../solutions/confirmatory-public/) と [incorrect/confirmatory-public](../incorrect/confirmatory-public/) にあります。4つのファイルは、出典別ディレクトリと課題 ID で対応します。
- このディレクトリの課題別 JSON に、出典の固定 URL とコミット、著者、許諾文、改変内容、模範解答の導出、誤答の意図を記録しました。見送りの記録は [unported](unported/) にあります。
- 模範解答88件の合格（終了コード 0）と、対応する誤答88件の不合格（終了コード 1）を、凍結済みの中立 JSON 変換器と `qni benchmark run --json` で確認しました。課題別 JSON には採点例ごとの成否の件数、入出力の SHA-256、採点器の基準コミットが入っています。
- 各区切りで `npm run check` を実行しました。機械検査にはモデルを使っていません。公開候補の独立確認とオーナーの採否判断が残っています。

## 著作権と許諾

- MIT の出典は固定版の著作権表示と許諾文をそのまま同梱しています。配布用に課題を抜き出すときは、台帳で対応する許諾文と著作権表示も添えてください。
- Qiskit HumanEval は Apache-2.0 の固定版を同梱し、各課題の採点用 Markdown と台帳に改変の旨を記載しました。使用した固定版の配布物には同梱 `NOTICE` や使用したデータファイル内の個別通知が見当たりませんでした。
- QuanBench は固定コミットで MIT の許諾文とともに公開されている JSONL を参照しました。個票の第三者由来の記載は確認できなかったため、量子回路の数学的な条件から本文を書き起こしました。
- QCircuitBench は MIT の許諾文がある GitHub リポジトリ内の本文と具体例を出典とし、別配布の完全版 ZIP に限って収録されている個票は使用していません。
