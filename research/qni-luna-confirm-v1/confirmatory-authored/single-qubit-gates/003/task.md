---
id: confirmatory-authored/single-qubit-gates/003
title: 三線のパリティで切り替える Y 回転
qubits: 4
available_gates:
- Ry(angle, target)
- CNOT(control, target)
allowed_commands:
- qni add
checks:
  tolerance: 1e-9
  items:
  - type: unitary
    up_to_global_phase: false
    reference_circuit:
      qubits: 4
      cols:
      - - 1
        - 1
        - 1
        - Ry(pi/3)
      - - X
        - •
        - 1
        - 1
      - - X
        - 1
        - •
        - 1
      - - •
        - 1
        - 1
        - Ry(-pi/2)
      - - X
        - 1
        - •
        - 1
      - - X
        - •
        - 1
        - 1
---

# 三線のパリティで切り替える Y 回転

q0、q1、q2 の値を b0、b1、b2 とします。この値を保持しながら、q3 に次の角度の Ry(θ) = exp(−iθY/2) を施してください。

| b0 ⊕ b1 ⊕ b2 | q3 の回転角 |
| --- | --- |
| 0 | π/3 |
| 1 | −π/6 |

各ブロックの作用を線形に延長して任意の4線入力に適用し、ブロック間の位相も保ってください。回路全体の位相まで一致させます。ket の左端から q0、q1、q2、q3 です。

使用できるのは Ry と CNOT です。補助ビットは使えません。完成回路を `operations` の JSON で提出してください。
