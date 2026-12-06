---
id: "confirmatory-authored/superposition/001"
title: "偶数パリティの四つの文字列"
qubits: 3
available_gates: ["H(target)", "CNOT(control, target)"]
allowed_commands: ["qni add"]
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - {"basis": "|000>", "amplitude": {"real": 0.5, "imaginary": 0.0}}
        - {"basis": "|011>", "amplitude": {"real": 0.5, "imaginary": 0.0}}
        - {"basis": "|101>", "amplitude": {"real": 0.5, "imaginary": 0.0}}
        - {"basis": "|110>", "amplitude": {"real": 0.5, "imaginary": 0.0}}
---

# 偶数パリティの四つの文字列

初期状態 |000> から、1 の桁が偶数個ある三桁のビット列をすべて等しい正の振幅で含む正規化状態を作る。それ以外のビット列の振幅は 0 とする。

ket は左から q0, q1, q2。H と CNOT が使える。補助ビットは使わない。全体位相を許すが、台集合上の相対位相はそろえる。
