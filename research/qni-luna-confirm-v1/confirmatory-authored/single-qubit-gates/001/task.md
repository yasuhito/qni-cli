---
id: confirmatory-authored/single-qubit-gates/001
title: 虚数の非対角成分を持つ X 回転
qubits: 1
available_gates:
- Rx(angle, target)
allowed_commands:
- qni add
checks:
  tolerance: 1e-9
  items:
  - type: unitary
    up_to_global_phase: false
    reference_circuit:
      qubits: 1
      cols:
      - - Rx(-pi/3)
---

# 虚数の非対角成分を持つ X 回転

1量子ビット q0 に対し、任意の入力を次の行列で変換してください。行と列はいずれも |0>, |1> の順です。

```text
[ (√3)/2      i/2   ]
[    i/2   (√3)/2  ]
```

使えるゲートは Rx のみです。Rx(θ) = exp(−iθX/2) とします。補助ビットはなく、全体位相も行列どおりに合わせてください。回路を `operations` の JSON で提出してください。
