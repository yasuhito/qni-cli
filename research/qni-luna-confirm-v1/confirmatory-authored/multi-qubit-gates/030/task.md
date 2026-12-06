---
id: confirmatory-authored/multi-qubit-gates/030
title: 二つの回転軸を制御線で振り分ける
qubits: 3
available_gates:
- CSWAP(control, target1, target2)
- Rz(angle, target)
- Ry(angle, target)
allowed_commands:
- qni add
checks:
  tolerance: 1.0e-09
  items:
  - type: unitary
    up_to_global_phase: false
    reference_circuit:
      qubits: 3
      cols:
      - [•, Swap, Swap]
      - [1, Rz(pi/3), 1]
      - [1, 1, Ry(-pi/2)]
      - [•, Swap, Swap]
---

左から `q0`、`q1`、`q2` の3線です。任意の入力に対し、`q0` を保ったまま `q1` と `q2` に下表の回転を適用してください。回転は $R_j(\theta)=e^{-i\theta\sigma_j/2}$ の規約です。制御線が重ね合わせのときは、各枝に表の操作を線形に適用します。

| `q0` | `q1` | `q2` |
| --- | --- | --- |
| `0` | $R_z(\pi/3)$ | $R_y(-\pi/2)$ |
| `1` | $R_y(-\pi/2)$ | $R_z(\pi/3)$ |

補助量子ビットは使いません。使えるゲートは `CSWAP`、`Rz`、`Ry` です。位相は厳密に指定どおりとし、回路全体に共通の位相も含めて比較します。
