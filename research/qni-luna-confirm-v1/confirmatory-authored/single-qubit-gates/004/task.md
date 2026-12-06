---
id: confirmatory-authored/single-qubit-gates/004
title: 制御付き Z 回転の基準位相を補う
qubits: 2
available_gates:
- CRz(angle, control, target)
- Phase(angle, target)
allowed_commands:
- qni add
checks:
  tolerance: 1e-9
  items:
  - type: unitary
    up_to_global_phase: false
    reference_circuit:
      qubits: 2
      cols:
      - - •
        - P(2*pi/7)
---

# 制御付き Z 回転の基準位相を補う

2線の |11> 成分だけに exp(2πi/7) を掛けてください。ほかの3つの計算基底成分は振幅をそのまま保ちます。この作用は、それらの任意の重ね合わせに対して要求します。

ket は左から q0、q1 です。使用可のゲートは、制御が 1 のときに Rz(θ) = exp(−iθZ/2) を施す CRz と、単一線の Phase(φ) = diag(1, exp(iφ)) です。補助ビットはありません。全体位相も一致する回路を `operations` の JSON で提出してください。
