---
id: confirmatory-authored/multi-qubit-gates/016
title: "交互のパルスで作る一致条件付き回転"
qubits: 3
available_gates:
  - CNOT(control, target)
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
          - ["•", "•", "Rz(-pi)"]
---

# 交互のパルスで作る一致条件付き回転

左から `q0,q1,q2` の三線を使う。`q0=q1=1` の成分に限り、`q2` に `Rz(−π)` を作用させる。ここで `Rz(θ) = diag(exp(−iθ/2),exp(iθ/2))` とする。したがって `|110⟩` は `i|110⟩`、`|111⟩` は `−i|111⟩` になる。他の六基底はそのまま返す。

二つの制御値は保持し、補助ビットは使わない。任意の三線入力について、各枝の相対位相と回路全体の位相を指定に合わせる。

使用できるゲートは `CNOT`、`CRz`。提出は中立回路 JSON とし、操作は最大 256 個。
