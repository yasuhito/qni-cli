---
id: confirmatory-authored/single-qubit-gates/015
title: 位相付き符号空間における論理一量子ビット回転
qubits: 5
available_gates:
- X(target)
- CNOT(control, target)
- Phase(angle, target)
- Ry(angle, target)
- Rz(angle, target)
allowed_commands:
- qni add
grading_cases:
- id: logical-0-spectator-0
  setup_commands:
  - qni state set "1|01010>"
  checks:
    tolerance: 1e-9
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|01010>'
        amplitude:
          real: 0.7205766921228921
          imaginary: -0.4160251471689218
      - basis: '|10001>'
        amplitude:
          real: -0.2773500981126145
          imaginary: 0.4803844614152615
- id: logical-0-spectator-1
  setup_commands:
  - qni state set "1|01110>"
  checks:
    tolerance: 1e-9
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|01110>'
        amplitude:
          real: 0.7205766921228921
          imaginary: -0.4160251471689218
      - basis: '|10101>'
        amplitude:
          real: -0.2773500981126145
          imaginary: 0.4803844614152615
- id: logical-1-spectator-0
  setup_commands:
  - qni state set "1|10001>"
  checks:
    tolerance: 1e-9
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|01010>'
        amplitude:
          real: 0.2773500981126145
          imaginary: 0.4803844614152615
      - basis: '|10001>'
        amplitude:
          real: 0.7205766921228921
          imaginary: 0.4160251471689218
- id: logical-1-spectator-1
  setup_commands:
  - qni state set "1|10101>"
  checks:
    tolerance: 1e-9
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|01110>'
        amplitude:
          real: 0.2773500981126145
          imaginary: 0.4803844614152615
      - basis: '|10101>'
        amplitude:
          real: 0.7205766921228921
          imaginary: 0.4160251471689218
---

# 位相付き符号空間における論理一量子ビット回転

q0、q1、q3、q4 をこの順に読んだ4線の符号で、|0_L> = |0110>、|1_L> = i|1001> と定義します。残る q2 は独立のデータ線です。論理ビットと q2 の任意の状態が入力され、両者が絡み合っていても構いません。

符号基底 (|0_L>, |1_L>) 上で、次の行列を作用させてください。行列は右側の因子から作用します。

```text
[ exp(−iπ/6)       0     ]      1      [ 3  −2 ]
[      0      exp(iπ/6)  ]  ×  ──── ×  [ 2   3 ]
                               √13
```

出力は同じ符号空間に戻り、q2 には恒等作用を施します。物理 ket は左から q0、q1、q2、q3、q4 の順です。補助ビットはありません。使用できるゲートは X、CNOT、Phase(φ) = diag(1, exp(iφ))、Ry、Rz です。回転の規約は Rα(θ) = exp(−iθσα/2) です。符号の係数 i と回路全体の位相も含めて一致させ、`operations` の JSON を提出してください。
