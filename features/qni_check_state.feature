# language: ja
機能: 回路の出力と目標状態を照合する
  シナリオ: 全体位相だけの違いを許容する
    前提 空の 1 量子ビット回路がある
    もし "qni check state --target '-i|0>' --json" を実行
    ならば 照合結果の status は "match"

  シナリオ: 位相を厳密に比較する
    前提 空の 1 量子ビット回路がある
    もし "qni check state --target '-i|0>' --phase exact --json" を実行
    ならば 照合結果の status は "mismatch"

  シナリオ: 相対位相の違いを検出する
    前提 "qni state set '|+>'" を実行
    もし "qni check state --target '(1/sqrt(2),0)|0> + (0,1/sqrt(2))|1>' --json" を実行
    ならば 照合結果の status は "mismatch"

  シナリオ: 差の大きい振幅を先に出す
    前提 空の 2 量子ビット回路がある
    もし "qni check state --target '(1/sqrt(5),0)|01> + (2/sqrt(5),0)|10>' --phase exact --json" を実行
    ならば 照合結果の differences.0.outputBasis は "00"

  シナリオ: 指定した入力で比較する
    前提 空の 2 量子ビット回路がある
    もし "qni check state --input '|10>' --target '|10>' --json" を実行
    ならば 照合結果の status は "match"

  シナリオ: 指定した入力は回路に保存しない
    前提 "qni state set '|0>'" を実行
    かつ "qni check state --input '|1>' --target '|1>'" を実行
    もし "qni state show" を実行
    ならば 標準出力:
      """
      1|0>
      """

  シナリオ: 正規化されていない目標を拒否する
    前提 空の 1 量子ビット回路がある
    もし "qni check state --target '2|0>' --json" を実行
    ならば 照合結果の code は "invalid_target_norm"

  シナリオ: 未束縛の角度を拒否する
    前提 "qni add Ry --angle theta --qubit 0 --step 0" を実行
    もし "qni check state --target '|0>' --json" を実行
    ならば 照合結果の code は "unresolved_parameter"

  シナリオ: 目標のビット幅が回路と異なる場合を拒否する
    前提 空の 2 量子ビット回路がある
    もし "qni check state --target '|0>' --json" を実行
    ならば 照合結果の code は "width_mismatch"

  シナリオ: 比較の不一致は終了コード0で返す
    前提 空の 1 量子ビット回路がある
    もし "qni check state --target '|1>'" を実行
    ならば 終了コードは 0

  シナリオ: 入力の拒否は終了コード2で返す
    前提 空の 1 量子ビット回路がある
    もし "qni check state --target '2|0>'" を実行
    ならば 終了コードは 2
