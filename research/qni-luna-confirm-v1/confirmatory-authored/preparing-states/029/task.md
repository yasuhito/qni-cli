---
id: confirmatory-authored/preparing-states/029
title: "異なる二つの位相基底を並べる"
qubits: 3
available_gates:
  - H(target)
  - S(target)
  - X(target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|010>"
          amplitude: {real: 0.5, imaginary: 0}
        - basis: "|011>"
          amplitude: {real: -0.5, imaginary: 0}
        - basis: "|110>"
          amplitude: {real: 0, imaginary: 0.5}
        - basis: "|111>"
          amplitude: {real: 0, imaginary: -0.5}
---

# 異なる二つの位相基底を並べる

入力 `|000>` から、q0 に `(|0>+i|1>)/√2`、q1 に `|1>`、q2 に `(|0>−|1>)/√2` を準備してください。三線はテンソル積とし、ket では q0、q1、q2 の順に並びます。全体位相は自由です。

許可ゲートは `H`、`S`、`X` です。 JSON の `operations` に実行順に記述してください。測定、リセット、追加の量子ビットは使えません。
