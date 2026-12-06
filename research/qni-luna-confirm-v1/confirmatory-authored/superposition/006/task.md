---
id: "confirmatory-authored/superposition/006"
title: "隣接しない位置の選び方を等振幅にする"
qubits: 4
available_gates: ["X(target)", "Ry(angle, target)", "CRy(angle, control, target)", "CZ(control, target)"]
allowed_commands: ["qni add"]
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - {"basis": "|0000>", "amplitude": {"real": 0.35355339059327373, "imaginary": 0.0}}
        - {"basis": "|0001>", "amplitude": {"real": 0.35355339059327373, "imaginary": 0.0}}
        - {"basis": "|0010>", "amplitude": {"real": 0.35355339059327373, "imaginary": 0.0}}
        - {"basis": "|0100>", "amplitude": {"real": 0.35355339059327373, "imaginary": 0.0}}
        - {"basis": "|0101>", "amplitude": {"real": 0.35355339059327373, "imaginary": 0.0}}
        - {"basis": "|1000>", "amplitude": {"real": 0.35355339059327373, "imaginary": 0.0}}
        - {"basis": "|1001>", "amplitude": {"real": -0.35355339059327373, "imaginary": 0.0}}
        - {"basis": "|1010>", "amplitude": {"real": 0.35355339059327373, "imaginary": 0.0}}
---

# 隣接しない位置の選び方を等振幅にする

四つの場所が q0, q1, q2, q3 の順に一列に並んでいる。各桁の 1 をその場所を選んだ印とする。|0000> から、隣り合う二か所を同時に選ばない全ビット列を等しい絶対値の振幅で含む正規化状態を作る。両端 q0 と q3 をともに選んだ場合に限って振幅を負にし、他の許される列の振幅を正にする。

左端と右端は隣接しない。ket は左から q0, q1, q2, q3。許可ゲートは X、Ry、CRy、CZ。補助ビットを使わない。全体位相を許す。
