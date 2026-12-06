---
id: "confirmatory-authored/superposition/004"
title: "二つの整数の和の分布を振幅に載せる"
qubits: 3
available_gates: ["X(target)", "Ry(angle, target)", "CRy(angle, control, target)", "CNOT(control, target)"]
allowed_commands: ["qni add"]
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - {"basis": "|000>", "amplitude": {"real": 0.25, "imaginary": 0.0}}
        - {"basis": "|001>", "amplitude": {"real": 0.3535533905932738, "imaginary": 0.0}}
        - {"basis": "|010>", "amplitude": {"real": 0.4330127018922193, "imaginary": 0.0}}
        - {"basis": "|011>", "amplitude": {"real": 0.5, "imaginary": 0.0}}
        - {"basis": "|100>", "amplitude": {"real": 0.4330127018922193, "imaginary": 0.0}}
        - {"basis": "|101>", "amplitude": {"real": 0.3535533905932738, "imaginary": 0.0}}
        - {"basis": "|110>", "amplitude": {"real": 0.25, "imaginary": 0.0}}
---

# 二つの整数の和の分布を振幅に載せる

独立な二つの整数がそれぞれ {0,1,2,3} 上で一様なとき、その和を s とする。3 線の |000> を入力とし、s を表す計算基底状態の振幅が、和が s となる確率の非負の平方根である正規化状態を作る。和として現れない値の振幅は 0。

ket は左から q0, q1, q2 で、q0 が整数 s の上位桁。許可ゲートは X、Ry、CRy、CNOT。補助ビットは使わない。全体位相を許し、非零成分間の位相をそろえる。
