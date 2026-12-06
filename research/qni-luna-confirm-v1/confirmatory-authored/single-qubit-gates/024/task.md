---
id: "confirmatory-authored/single-qubit-gates/024"
title: "ベル対の出力から局所ゲートを復元する"
qubits: 2
available_gates: ["Ry(angle, target)", "S(target)", "T(target)"]
allowed_commands: ["qni add"]
checks:
  tolerance: 1e-9
  items:
    - type: unitary
      up_to_global_phase: false
      reference_circuit:
        qubits: 2
        cols:
          - ["P(pi/4)", 1]
          - ["Ry(2*acos(3/5))", 1]
          - ["P(pi/2)", 1]
---

# ベル対の出力から局所ゲートを復元する

任意の二量子ビット入力に V⊗I を施す回路を作る。ここで V は q0 上の一量子ビットゲートで、q1 は参照線とする。V を決めるため、入力 (|00>+|11>)/√2 に対する出力を次で指定する。

(3|00>+4i|10>−4ω|01>+3iω|11>)/(5√2)、ただし ω=exp(iπ/4)。

上の出力は位相の原点も含めて指定する。他の入力に対しても、その式から定まる同一の V⊗I を全体位相まで実現する。ket は左から q0, q1。使用可能なゲートは Ry、S、T。補助ビットは使わない。 回路の幅を2線にするには、q1 に Ry(0) を置ける。 JSON で角度 0 を指定するときは `"0*pi"` と書く。
