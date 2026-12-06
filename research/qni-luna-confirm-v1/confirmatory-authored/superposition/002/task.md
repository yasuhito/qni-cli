---
id: "confirmatory-authored/superposition/002"
title: "一つの励起を四つの位置に分ける"
qubits: 4
available_gates: ["X(target)", "CRy(angle, control, target)", "CNOT(control, target)", "S(target)"]
allowed_commands: ["qni add"]
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - {"basis": "|0001>", "amplitude": {"real": 0.5, "imaginary": 0.0}}
        - {"basis": "|0010>", "amplitude": {"real": 0.0, "imaginary": 0.5}}
        - {"basis": "|0100>", "amplitude": {"real": 0.5, "imaginary": 0.0}}
        - {"basis": "|1000>", "amplitude": {"real": 0.5, "imaginary": 0.0}}
---

# 一つの励起を四つの位置に分ける

初期状態 |0000> から、1 がちょうど一つあるビット列だけを含む正規化状態を作る。その四つの振幅の絶対値を等しくし、1 が q2 にある場合は振幅を i/2、それ以外の三つは 1/2 とする。

ket の桁は左から q0, q1, q2, q3。許可ゲートは X、CRy、CNOT、S。補助ビットを使わない。全体位相を許し、指定した相対位相を保つ。
