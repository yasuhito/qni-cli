---
id: confirmatory-authored/multi-qubit-gates/018
title: 奇パリティの枝だけに条件付き位相を刻む
qubits: 3
available_gates:
- CNOT(control, target)
- Phase(angle, target)
- CRz(angle, control, target)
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
      - [•, X, 1]
      - [1, •, P(2*pi/3)]
      - [•, X, 1]
---

左から `q0`、`q1`、`q2` の順で $|abc\rangle$ と書きます。3線の任意の入力に対して、$a$ と $b$ が異なり、かつ $c=1$ の基底成分の振幅だけに $e^{2\pi i/3}$ を掛けてください。基底 ket 自体はすべてそのままにします。

補助量子ビットは使いません。使えるゲートは `CNOT`、`Phase`、`CRz` です。位相は厳密に指定どおりとし、回路全体に共通の位相も含めて比較します。
