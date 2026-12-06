---
id: confirmatory-authored/single-qubit-gates/013
title: 三つのパルスを計算基底で転置する
qubits: 1
available_gates:
  - Rx(angle, target)
  - Ry(angle, target)
  - Phase(angle, target)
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
          - ["Rx(-pi/7)"]
          - ["P(pi/5)"]
          - ["Rz(-pi/2)"]
          - ["Rx(-2*pi/9)"]
          - ["Rz(pi/2)"]
---

# 三つのパルスを計算基底で転置する

q0 に時間順で Ry(2π/9)、Phase(π/5)、Rx(−π/7) を施したときの行列を V とします。計算基底 (|0>, |1>) で行と列を交換した転置行列 Vᵀ を、同じ q0 の任意の入力に作用させてください。転置では成分の複素共役を取りません。

使えるのは Rx および Ry（Rα(θ) = exp(−iθσα/2)）と Phase(φ) = diag(1, exp(iφ)) です。補助ビットはありません。全体位相も Vᵀ の行列要素どおりに合わせ、回路を `operations` の JSON で提出してください。
