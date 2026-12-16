# Feature: 16量子ビットの全入力に対する回路の作用を乱数状態で照合する

採点条件の `unitary` に `random_probes: {seed, count}` を指定すると、
正規化した複素乱数状態で参照回路と提出回路を照合する。件数は8〜16。
各状態の全振幅から残差の L2 ノルムを求める。全体位相の差を許す場合は、
全状態に共通の位相一つを使う。許容誤差は `1e-8` 以下の正の数とする。

## Scenario: 16量子ビットの疎な相対位相の誤りを拒否する

- Given 乱数状態で恒等回路と比較する課題と "basis-phase" の提出がある
- When "qni benchmark run task.md answer.qni --json" を実行
- Then 照合結果の status は "failed"

## Scenario: 16量子ビットの等価な回路を受理する

- Given 乱数状態で恒等回路と比較する課題と "global-phase" の提出がある
- When "qni benchmark run task.md answer.qni --json" を実行
- Then 照合結果の status は "passed"
