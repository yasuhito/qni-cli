---
id: "confirmatory-authored/superposition/003"
title: "異なる記号の順序付き対に位相を付ける"
qubits: 4
available_gates: ["H(target)", "X(target)", "Ry(angle, target)", "CH(control, target)", "CNOT(control, target)", "S(target)", "CZ(control, target)", "Toffoli(control1, control2, target)"]
allowed_commands: ["qni add"]
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - {"basis": "|0001>", "amplitude": {"real": 0.0, "imaginary": 0.2886751345948129}}
        - {"basis": "|0010>", "amplitude": {"real": 0.2886751345948129, "imaginary": 0.0}}
        - {"basis": "|0011>", "amplitude": {"real": 0.0, "imaginary": 0.2886751345948129}}
        - {"basis": "|0100>", "amplitude": {"real": -0.0, "imaginary": -0.2886751345948129}}
        - {"basis": "|0110>", "amplitude": {"real": 0.0, "imaginary": 0.2886751345948129}}
        - {"basis": "|0111>", "amplitude": {"real": 0.2886751345948129, "imaginary": 0.0}}
        - {"basis": "|1000>", "amplitude": {"real": -0.2886751345948129, "imaginary": -0.0}}
        - {"basis": "|1001>", "amplitude": {"real": -0.0, "imaginary": -0.2886751345948129}}
        - {"basis": "|1011>", "amplitude": {"real": 0.0, "imaginary": 0.2886751345948129}}
        - {"basis": "|1100>", "amplitude": {"real": -0.0, "imaginary": -0.2886751345948129}}
        - {"basis": "|1101>", "amplitude": {"real": -0.2886751345948129, "imaginary": -0.0}}
        - {"basis": "|1110>", "amplitude": {"real": -0.0, "imaginary": -0.2886751345948129}}
---

# 異なる記号の順序付き対に位相を付ける

4 線を |0000> から始める。左から q0, q1, q2, q3 とし、先頭二桁を整数 a、末尾二桁を整数 b と読む。各組の左の桁が上位桁で、a, b は 0 から 3 を取る。

a と b が異なる順序付き対すべてに同じ絶対値 1/√12 の振幅を与える。振幅の係数は a>b なら −1、a<b なら +1 とし、a と b の下位桁が異なる場合はさらに i を掛ける。a=b の振幅は 0。

使用できるゲートは H、X、Ry、CH、CNOT、S、CZ、Toffoli。補助ビットは使わない。全体位相を許し、各対の相対位相を保つ。
