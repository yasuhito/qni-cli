---
id: confirmatory-authored/multi-qubit-gates/006
title: "混合基底の相関で回転軸を選ぶ"
qubits: 3
available_gates:
  - H(target)
  - X(target)
  - CNOT(control, target)
  - CRy(angle, control, target)
  - CRz(angle, control, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: unitary
      up_to_global_phase: false
      reference_circuit:
        qubits: 3
        cols:
          - [1, H, 1]
          - [X, X, 1]
          - ["•", "•", "Ry(pi/5)"]
          - [1, X, 1]
          - ["•", "•", "Rz(-pi/3)"]
          - [X, 1, 1]
          - ["•", "•", "Ry(pi/5)"]
          - [1, X, 1]
          - ["•", "•", "Rz(-pi/3)"]
          - [1, X, 1]
          - [1, H, 1]
---

# 混合基底の相関で回転軸を選ぶ

三線を左から `q0,q1,q2` と読む。`q0` の Z 固有値と `q1` の X 固有値の積で、`q2` の回転を選ぶ。

- 積が +1 の成分では、`q2` に `Ry(π/5)` を作用させる。
- 積が −1 の成分では、`q2` に `Rz(−π/3)` を作用させる。

`|0⟩,|1⟩` の Z 固有値はそれぞれ +1, −1。`(|0⟩ ± |1⟩)/√2` の X 固有値はそれぞれ ±1 とする。回転の規約は `Rσ(θ) = exp(−iθσ/2)`。各固有値の組において `q0,q1` の固有状態は保持する。任意の三線入力に一つの回路で作用させ、枝の相対位相も全体位相も上の指定に合わせる。補助線は使わない。

使用できるゲートは `H`、`X`、`CNOT`、`CRy`、`CRz`。中立回路 JSON で提出し、操作は最大 256 個とする。
