---
id: confirmatory-authored/preparing-states/033
title: "片端の一を反対に移して負の重ね合わせを添える"
qubits: 2
available_gates:
  - SWAP(target1, target2)
  - H(target)
  - Z(target)
allowed_commands:
  - qni add
grading_cases:
  - id: fixed-input
    setup_commands:
      - "qni state set 1|01>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: true
          expected:
            - basis: "|10>"
              amplitude: {real: 0.7071067811865475, imaginary: 0}
            - basis: "|11>"
              amplitude: {real: -0.7071067811865475, imaginary: 0}
---

# 片端の一を反対に移して負の重ね合わせを添える

入力は `|01>`、出力は `(|10> − |11>)/√2` です。左端が q0 で右端が q1 です。出力の二つの成分の相対符号を保ってください。全体位相は任意です。

許可ゲートは `SWAP`、`H`、`Z` です。 JSON の `operations` に実行順に記述してください。測定、リセット、追加の量子ビットは使えません。
