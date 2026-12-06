---
id: "confirmatory-authored/single-qubit-gates/022"
title: "制御付き X 回転の半角分解"
qubits: 2
available_gates: ["H(target)", "Rz(angle, target)", "CNOT(control, target)"]
allowed_commands: ["qni add"]
checks:
  tolerance: 1e-9
  items:
    - type: unitary
      up_to_global_phase: false
      reference_circuit:
        qubits: 2
        cols:
          - ["•", "Rx(5*pi/6)"]
---

# 制御付き X 回転の半角分解

量子ビット順を q0, q1 とする。q0=0 では何もせず、q0=1 の成分では q1 に Rx(5π/6) を施す。ここで Rx(θ)=exp(−iθX/2)。二つの条件は任意の入力に対して線形に適用する。

使用可能なゲートは H、非制御の Rz、CNOT。補助ビットは使わない。選択枝の位相差も全体位相も指定された変換と一致させる。
