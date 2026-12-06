---
id: confirmatory-authored/preparing-states/024
title: "負制御で一枝の符号を反転する"
qubits: 3
available_gates:
  - H(target)
  - Ry(angle, target)
  - X(target)
  - Toffoli(control1, control2, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|000>"
          amplitude: {real: 0.6324555320336759, imaginary: 0}
        - basis: "|010>"
          amplitude: {real: 0.31622776601683794, imaginary: 0}
        - basis: "|100>"
          amplitude: {real: -0.6324555320336759, imaginary: 0}
        - basis: "|110>"
          amplitude: {real: 0.31622776601683794, imaginary: 0}
---

# 負制御で一枝の符号を反転する

q0 と q1 をデータ、q2 を作業線として、`|000>` から準備してください。ket の順序は q0、q1、q2 です。データの状態は

```text
(2|00> + |01> − 2|10> + |11>)/√10
```

で、これに作業線の `|0>` をテンソル積にした状態が出力です。この三線の振幅を準備してください。全体位相は許します。

許可ゲートは `H`、`Ry`、`X`、`Toffoli` です。 JSON の `operations` に実行順に記述してください。測定、リセット、追加の量子ビットは使えません。
