---
id: "confirmatory-authored/qft/028"
title: "長さ3の窓の複素スペクトル"
qubits: 3
available_gates:
  - "Ry(angle, target)"
  - "X(target)"
  - "CH(control, target)"
  - "H(target)"
  - "ControlledPhase(angle, control, target)"
  - "SWAP(target1, target2)"
allowed_commands:
  - "qni add"
checks:
  tolerance: 1e-09
  items:
    - type: "run"
      up_to_global_phase: false
      expected:
        - {"basis": "|000>", "amplitude": {"real": 0.6123724356957945, "imaginary": 0}}
        - {"basis": "|001>", "amplitude": {"real": 0.348461712529338, "imaginary": 0.34846171252933794}}
        - {"basis": "|010>", "amplitude": {"real": 0, "imaginary": 0.20412414523193154}}
        - {"basis": "|011>", "amplitude": {"real": 0.05978657793452504, "imaginary": -0.05978657793452505}}
        - {"basis": "|100>", "amplitude": {"real": 0.2041241452319315, "imaginary": 0}}
        - {"basis": "|101>", "amplitude": {"real": 0.05978657793452508, "imaginary": 0.059786577934525076}}
        - {"basis": "|110>", "amplitude": {"real": 0, "imaginary": -0.20412414523193143}}
        - {"basis": "|111>", "amplitude": {"real": 0.3484617125293378, "imaginary": -0.348461712529338}}
---

# 長さ3の窓の複素スペクトル

三量子ビットを `|000⟩` から始める。8点の時系列のうち、添字 x = 0、1、2 の振幅が
各 `1/√3`、他が 0 の窓関数を考える。その正符号の量子フーリエ変換に当たる状態を作る。
出力の周波数 k の複素振幅は
`(1 + exp(2π i k/8) + exp(4π i k/8))/√24` とする。

入力と出力のビット順は左から q0、q1、q2。q0 が最上位桁で、補助ビットは使わない。

使用できるゲートは `Ry`、`X`、`CH`、`H`、`ControlledPhase`、`SWAP`。全体位相も含めて振幅を一致させること。中立回路 JSON で提出する。
