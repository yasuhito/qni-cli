---
id: confirmatory-authored/preparing-states/020
title: "枝ごとに異なる偏極"
qubits: 2
available_gates:
  - Ry(angle, target)
  - CRy(angle, control, target)
  - S(target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|00>"
          amplitude: {real: 0.6123724356957945, imaginary: 0}
        - basis: "|01>"
          amplitude: {real: 0.6123724356957945, imaginary: 0}
        - basis: "|10>"
          amplitude: {real: 0, imaginary: 0.4330127018922193}
        - basis: "|11>"
          amplitude: {real: 0, imaginary: -0.25}
---

# 枝ごとに異なる偏極

`|00>` から、制御線 q0 と偏極を表す q1 の状態を準備してください。ket は左から q0、q1 です。

- q0 が 0 の枝の重みは `√3/2`、q1 の状態は `(|0> + |1>)/√2`。
- q0 が 1 の枝の重みは `i/2`、q1 の状態は `(√3|0> − |1>)/2`。

枝の重みは確率振幅です。枝どうしも含めて相対位相を指定どおりに保ち、状態全体に共通する位相は任意とします。

許可ゲートは `Ry`、`CRy`、`S` です。 JSON の `operations` に実行順に記述してください。測定、リセット、追加の量子ビットは使えません。
