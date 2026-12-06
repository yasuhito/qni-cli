---
id: "confirmatory-authored/single-qubit-gates/027"
title: "三つの許可線で開く二軸回転"
qubits: 4
available_gates: ["CRx(angle, control, target)", "CRz(angle, control, target)"]
allowed_commands: ["qni add"]
checks:
  tolerance: 1e-9
  items:
    - type: unitary
      up_to_global_phase: false
      reference_circuit:
        qubits: 4
        cols:
          - ["•", "•", "•", "Rx(2*pi/7)"]
          - ["•", "•", "•", "Ry(2*pi/7)"]
---

# 三つの許可線で開く二軸回転

量子ビットは左から q0, q1, q2, q3。選択線 q0 q1 q2 が 111 の部分空間に限り、q3 に時間順で Rx(2π/7)、Ry(2π/7) を作用させる。他の七つの部分空間では恒等作用とする。いずれの場合も選択線の値は保存する。

許可ゲートは 1 制御の CRx と 1 制御の CRz のみ。補助ビットは使わない。選択線を含む任意の入力に対して単一の回路を使い、選択枝の相対位相と全体位相を保つ。
