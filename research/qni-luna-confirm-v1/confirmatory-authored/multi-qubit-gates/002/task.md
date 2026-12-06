---
id: confirmatory-authored/multi-qubit-gates/002
title: "二つの半回転で作る条件付き傾斜"
qubits: 2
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
        qubits: 2
        cols:
          - ["•", "Ry(pi/3)"]
---

# 二つの半回転で作る条件付き傾斜

`q0` を制御線とし、`q0=1` の成分だけで `q1` に角度 π/3 の Y 軸回転を施す。`q0=0` の成分では恒等変換とする。回転の規約は `Ry(θ) = exp(−iθY/2)` とし、たとえば回転を受ける `|0⟩` の `|1⟩` 成分は正とする。

入力は二線の任意の状態で、ket は左から `q0`、`q1`。補助ビットは用いず、制御枝間の相対位相と回路全体の位相を含めて指定の変換に一致させる。

使用できるゲートは `Ry`、`CNOT`。提出は中立回路 JSON とし、操作は最大 256 個。
