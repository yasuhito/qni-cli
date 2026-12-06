---
id: confirmatory-authored/single-qubit-gates/010
title: 重なりのある二つの状態を交換する
qubits: 2
available_gates:
- Ry(angle, target)
- Z(target)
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
        - Ry(-atan(4/3))
      - - 1
        - Z
      - - 1
        - Ry(atan(4/3))
---

# 重なりのある二つの状態を交換する

q1 の状態 |a> = |0> と |b> = (3|0> + 4|1>)/5 を、同じゲートで |a> → |b>、|b> → |a> と交換してください。矢印の両方で係数まで一致させます。これらの状態は基底を張るので、作用は任意の入力で定まります。q0 には恒等作用を要求し、q0 と q1 が絡み合った入力にも適用します。

ket は左から q0、q1 です。使えるのは Ry(θ) = exp(−iθY/2) と Z です。補助ビットはありません。回路を `operations` の JSON で提出してください。
