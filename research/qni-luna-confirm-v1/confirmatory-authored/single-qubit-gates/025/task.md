---
id: "confirmatory-authored/single-qubit-gates/025"
title: "Z 回転の共通位相を補正する"
qubits: 1
available_gates: ["Rz(angle, target)", "GlobalPhase(angle, target)"]
allowed_commands: ["qni add"]
checks:
  tolerance: 1e-9
  items:
    - type: unitary
      up_to_global_phase: false
      reference_circuit:
        qubits: 1
        cols:
          - ["P(-pi/2)"]
---

# Z 回転の共通位相を補正する

一量子ビット q0 の任意の入力 a|0>+b|1> を a|0>−ib|1> に変換する。|0> 成分の振幅を位相まで保存すること。

対象線は q0 のみ。使用できるゲートは Rz と、一量子ビット全体を exp(−iθ/2) 倍する GlobalPhase(θ)。補助ビットは使わず、全体位相を含めて比較する。
