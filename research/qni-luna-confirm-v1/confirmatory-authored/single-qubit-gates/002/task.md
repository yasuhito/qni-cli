---
id: confirmatory-authored/single-qubit-gates/002
title: ハダマードによる回転軸の移し替え
qubits: 2
available_gates:
- H(target)
- Rz(angle, target)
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
      - - 1
        - Rx(2*pi/5)
---

# ハダマードによる回転軸の移し替え

q1 の X 基底を使い、|+> に exp(−iπ/5)、|−> に exp(+iπ/5) を掛けてください。ここで |±> = (|0> ± |1>)/√2 です。q0 には恒等作用を要求し、2線の任意の入力（2線が絡み合った入力も含む）にこの変換を適用します。

ket は左から q0、q1 の順です。使用できるのは H と Rz(θ) = exp(−iθZ/2) で、補助ビットはありません。上記の位相を絶対位相まで合わせた回路を `operations` の JSON で提出してください。
