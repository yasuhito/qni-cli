---
id: confirmatory-authored/multi-qubit-gates/022
title: 四つの枝で角度を切り替える Y 回転
qubits: 3
available_gates:
- Ry(angle, target)
- CNOT(control, target)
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
      - [X, 1, 1]
      - [1, X, 1]
      - [•, •, Ry(pi/3)]
      - [1, X, 1]
      - [X, 1, 1]
      - [X, 1, 1]
      - [•, •, Ry(pi/4)]
      - [X, 1, 1]
      - [1, X, 1]
      - [•, •, Ry(pi/12)]
      - [1, X, 1]
      - [•, •, Ry(-pi/6)]
---

線の順は左から `q0`、`q1`、`q2` です。任意の入力で、先頭2線の値を保ちながら、最後の線に $R_y(\theta)=e^{-i\theta Y/2}$ を作用させてください。角度は枝ごとに次の表で定まります。

| `q0 q1` | $\theta$ |
| --- | --- |
| `00` | $\pi/3$ |
| `01` | $\pi/4$ |
| `10` | $\pi/12$ |
| `11` | $-\pi/6$ |

制御線が重ね合わせの場合も、各枝の振幅を保ってこの操作を適用します。

補助量子ビットは使いません。使えるゲートは `Ry`、`CNOT` です。位相は厳密に指定どおりとし、回路全体に共通の位相も含めて比較します。
