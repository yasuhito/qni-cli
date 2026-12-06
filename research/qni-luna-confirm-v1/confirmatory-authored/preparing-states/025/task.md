---
id: confirmatory-authored/preparing-states/025
title: "一線の符号まで合わせる回転"
qubits: 1
available_gates:
  - Ry(angle, target)
  - Z(target)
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
          up_to_global_phase: false
          expected:
            - basis: "|0>"
              amplitude: {real: -0.8660254037844386, imaginary: 0}
            - basis: "|1>"
              amplitude: {real: -0.5, imaginary: 0}
---

# 一線の符号まで合わせる回転

q0 の入力は振幅 1 の `|1>` です。唯一の ket 桁が q0 を表します。出力を `−(√3/2)|0> − (1/2)|1>` にしてください。両項の符号を含めて振幅を照合するので、全体位相も指定どおりに合わせます。

許可ゲートは `Ry`、`Z` です。 JSON の `operations` に実行順に記述してください。測定、リセット、追加の量子ビットは使えません。
