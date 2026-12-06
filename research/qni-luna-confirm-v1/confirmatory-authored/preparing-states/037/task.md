---
id: confirmatory-authored/preparing-states/037
title: "一から始める八分の一周の位相"
qubits: 1
available_gates:
  - H(target)
  - T(target)
allowed_commands:
  - qni add
grading_cases:
  - id: fixed-input
    setup_commands:
      - "qni state set 1|1>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: true
          expected:
            - basis: "|0>"
              amplitude: {real: 0.7071067811865475, imaginary: 0}
            - basis: "|1>"
              amplitude: {real: -0.5, imaginary: -0.49999999999999994}
---

# 一から始める八分の一周の位相

q0 だけを使い、入力を `|1>` とします。ket の桁が q0 です。出力は `(|0> − exp(iπ/4)|1>)/√2` にしてください。二項の振幅比を保ってください。状態全体に共通の位相は自由です。

許可ゲートは `H`、`T` です。 JSON の `operations` に実行順に記述してください。測定、リセット、追加の量子ビットは使えません。
