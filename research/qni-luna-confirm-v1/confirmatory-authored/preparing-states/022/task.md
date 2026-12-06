---
id: confirmatory-authored/preparing-states/022
title: "三地点に配る一個の励起"
qubits: 3
available_gates:
  - X(target)
  - CRy(angle, control, target)
  - CNOT(control, target)
  - S(target)
  - Phase(angle, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|001>"
          amplitude: {real: 0.20412414523193156, imaginary: -0.3535533905932738}
        - basis: "|010>"
          amplitude: {real: 0, imaginary: 0.5773502691896258}
        - basis: "|100>"
          amplitude: {real: 0.7071067811865475, imaginary: 0}
---

# 三地点に配る一個の励起

三地点 q0、q1、q2 に一個の励起を準備します。入力 `|000>` から出発し、出力は次の通りにしてください。

| 励起の場所 | ket | 振幅 |
| --- | --- | --- |
| q0 | `|100>` | `1/√2` |
| q1 | `|010>` | `i/√3` |
| q2 | `|001>` | `exp(−iπ/3)/√6` |

左端が q0 です。表の外の振幅はゼロで、表全体に共通する位相因子は許容します。

許可ゲートは `X`、`CRy`、`CNOT`、`S`、`Phase` です。 JSON の `operations` に実行順に記述してください。測定、リセット、追加の量子ビットは使えません。
