---
id: confirmatory-authored/preparing-states/021
title: "複製したビットに四分の一周の位相"
qubits: 2
available_gates:
  - H(target)
  - CNOT(control, target)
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
          amplitude: {real: 0.7071067811865475, imaginary: 0}
        - basis: "|11>"
          amplitude: {real: 0, imaginary: 0.7071067811865475}
---

# 複製したビットに四分の一周の位相

左から q0、q1 と読む二線を `|00>` から始め、`(|00> + i|11>)/√2` を作ってください。二つの項の振幅比は `i` です。共通の全体位相は自由です。

許可ゲートは `H`、`CNOT`、`S` です。 JSON の `operations` に実行順に記述してください。測定、リセット、追加の量子ビットは使えません。
