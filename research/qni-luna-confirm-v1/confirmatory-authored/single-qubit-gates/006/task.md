---
id: confirmatory-authored/single-qubit-gates/006
title: 傾いた YZ 軸の四分の一回転
qubits: 2
available_gates:
  - Rx(angle, target)
  - Rz(angle, target)
allowed_commands:
  - qni add
grading_cases:
  - id: full-unitary
    setup_commands:
      - 'qni state set "1|00>"'
    checks:
      tolerance: 1e-9
      items:
        - type: unitary
          up_to_global_phase: true
          reference_circuit:
            qubits: 2
            cols:
              - ["Rz(atan(4/5))", 1]
              - ["Ry(2*asin(3/(5*sqrt(2))))", 1]
              - ["Rz(atan(4/5))", 1]
---

# 傾いた YZ 軸の四分の一回転

q0 に次のユニタリを作用させてください。Y と Z はパウリ行列で、指数の符号も指定の一部です。

```text
U = exp[−i (π/4) (3Y + 4Z)/5]
```

q1 には恒等作用を要求します。入力は2線の任意の状態で、ket の順は q0、q1 です。補助ビットはありません。使えるのは Rx と Rz で、Rα(θ) = exp(−iθσα/2) の規約を使います。同じ実数 φ をすべての入力に用い、回路全体の作用が exp(iφ)(U ⊗ I) となることを要求します。入力ごとに位相を変えることはできません。回路を `operations` の JSON で提出してください。
