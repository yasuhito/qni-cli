---
id: confirmatory-authored/single-qubit-gates/012
title: 二つの入力成分を同じ局所ゲートで展開する
qubits: 3
available_gates:
- Ry(angle, target)
- Phase(angle, target)
allowed_commands:
- qni add
grading_cases:
- id: input-001
  setup_commands:
  - qni state set "1|001>"
  checks:
    tolerance: 1e-9
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|001>'
        amplitude:
          real: 0.6
          imaginary: 0
      - basis: '|011>'
        amplitude:
          real: 0.5656854249492381
          imaginary: 0.565685424949238
- id: input-110
  setup_commands:
  - qni state set "1|110>"
  checks:
    tolerance: 1e-9
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|100>'
        amplitude:
          real: -0.8
          imaginary: 0
      - basis: '|110>'
        amplitude:
          real: 0.4242640687119285
          imaginary: 0.42426406871192845
---

# 二つの入力成分を同じ局所ゲートで展開する

入力は α|001> + β|110> です。正規化条件を満たす任意の複素数 α、β に対して、出力を次の式に合わせてください。

```text
α [(3/5)|001> + (4/5) exp(iπ/4)|011>]
+ β [−(4/5)|100> + (3/5) exp(iπ/4)|110>]
```

左から q0、q1、q2 です。入力は与えられ、補助ビットはありません。使用ゲートは Ry(θ) = exp(−iθY/2) と Phase(φ) = diag(1, exp(iφ)) です。α 側と β 側の相対位相も回路全体の位相も指定どおりにします。回路を `operations` の JSON で提出してください。
