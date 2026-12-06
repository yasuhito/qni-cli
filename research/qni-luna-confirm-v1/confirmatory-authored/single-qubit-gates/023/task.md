---
id: "confirmatory-authored/single-qubit-gates/023"
title: "選択線で回転パルスの行き先を切り替える"
qubits: 5
available_gates: ["CSWAP(control, target1, target2)", "Ry(angle, target)", "Rz(angle, target)"]
allowed_commands: ["qni add"]
checks:
  tolerance: 1e-9
  items:
    - type: unitary
      up_to_global_phase: false
      reference_circuit:
        qubits: 5
        cols:
          - ["X", 1, 1, 1, 1]
          - [1, "X", 1, 1, 1]
          - ["•", "•", "Ry(pi/3)", 1, 1]
          - ["•", "•", "Rz(pi/5)", 1, 1]
          - ["X", 1, 1, 1, 1]
          - [1, "X", 1, 1, 1]
          - ["X", 1, 1, 1, 1]
          - ["•", "•", 1, "Ry(pi/3)", 1]
          - ["•", "•", 1, "Rz(pi/5)", 1]
          - ["X", 1, 1, 1, 1]
          - [1, "X", 1, 1, 1]
          - ["•", "•", 1, 1, "Ry(pi/3)"]
          - ["•", "•", 1, 1, "Rz(pi/5)"]
          - [1, "X", 1, 1, 1]
          - ["•", "•", 1, 1, "Ry(pi/3)"]
          - ["•", "•", 1, 1, "Rz(pi/5)"]
---

# 選択線で回転パルスの行き先を切り替える

量子ビットは左から q0, q1, q2, q3, q4。先頭二桁 q0 q1 に従い、00 なら q2、01 なら q3、10 または 11 なら q4 のデータに、時間順に Ry(π/3) と Rz(π/5) を施す。

選択されなかったデータ線と選択線はその枝で恒等作用を受け、出力のデータは元の線に置く。全五線の任意の入力上でこの作用を実現し、全体位相も一致させる。許可ゲートは CSWAP、非制御の Ry、非制御の Rz。補助ビットは使わない。
