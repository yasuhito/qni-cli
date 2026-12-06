---
id: confirmatory-authored/superposition/009
title: 二つの振幅を一つに集め、残る振幅を分ける
qubits: 3
available_gates:
  - H(target)
  - CNOT(control, target)
allowed_commands:
  - qni add
grading_cases:
  - id: fixed-input
    setup_commands:
      - "qni state set '0.5|001> + 0.5|101> + 0.7071067811865476i|010>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: true
          expected:
            - basis: "|001>"
              amplitude: {real: 0.7071067811865476, imaginary: 0.0}
            - basis: "|010>"
              amplitude: {real: 0.0, imaginary: 0.5}
            - basis: "|111>"
              amplitude: {real: 0.0, imaginary: 0.5}
---

# 二つの振幅を一つに集め、残る振幅を分ける

入力は、`|001>` と `|101>` にそれぞれ振幅 `1/2`、`|010>` に振幅 `i/√2` を持つ状態とする。`i² = -1` とする。

最初の二つの成分を干渉させ、`|001>` に振幅 `1/√2` を集める。残る成分の振幅を `|010>` と `|111>` に分け、両方の振幅を `i/2` にする。指定した三つ以外の出力振幅は 0 とする。

基底 ket のビットは左から `q0`、`q1`、`q2` の順。補助量子ビットは使わない。出力全体に共通する位相を許容する。
使用できるゲートは `H`、`CNOT`。
回路は、配列順で適用する操作を `operations` に並べた JSON で提出する。
