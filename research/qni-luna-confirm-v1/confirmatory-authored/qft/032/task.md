---
id: "confirmatory-authored/qft/032"
title: "符号付きスペクトルで周期信号を倍密度化"
qubits: 4
available_gates:
  - "H(target)"
  - "ControlledPhase(angle, control, target)"
  - "SWAP(target1, target2)"
  - "CNOT(control, target)"
allowed_commands:
  - "qni add"
grading_cases:
  - id: "sample-0"
    checks:
      tolerance: 1e-09
      items:
        - type: "run"
          up_to_global_phase: false
          expected:
            - {"basis": "|0000>", "amplitude": {"real": 0.7071067811865475, "imaginary": 0}}
            - {"basis": "|0001>", "amplitude": {"real": 0.4443582307761401, "imaginary": 0.0883883476483185}}
            - {"basis": "|0011>", "amplitude": {"real": -0.13228251044295392, "imaginary": -0.08838834764831849}}
            - {"basis": "|0101>", "amplitude": {"real": 0.059059205739590705, "imaginary": 0.08838834764831852}}
            - {"basis": "|0111>", "amplitude": {"real": -0.017581535479503183, "imaginary": -0.08838834764831816}}
            - {"basis": "|1001>", "amplitude": {"real": -0.017581535479503307, "imaginary": 0.08838834764831796}}
            - {"basis": "|1011>", "amplitude": {"real": 0.05905920573959153, "imaginary": -0.08838834764831886}}
            - {"basis": "|1101>", "amplitude": {"real": -0.13228251044295347, "imaginary": 0.08838834764831835}}
            - {"basis": "|1111>", "amplitude": {"real": 0.4443582307761408, "imaginary": -0.08838834764831772}}
    setup_commands:
      - "qni state set \"1|0000>\""
  - id: "sample-1"
    checks:
      tolerance: 1e-09
      items:
        - type: "run"
          up_to_global_phase: false
          expected:
            - {"basis": "|0001>", "amplitude": {"real": 0.4443582307761401, "imaginary": -0.08838834764831843}}
            - {"basis": "|0010>", "amplitude": {"real": 0.7071067811865475, "imaginary": 0}}
            - {"basis": "|0011>", "amplitude": {"real": 0.44435823077613995, "imaginary": 0.08838834764831846}}
            - {"basis": "|0101>", "amplitude": {"real": -0.13228251044295392, "imaginary": -0.0883883476483187}}
            - {"basis": "|0111>", "amplitude": {"real": 0.059059205739591294, "imaginary": 0.08838834764831834}}
            - {"basis": "|1001>", "amplitude": {"real": -0.017581535479503183, "imaginary": -0.08838834764831885}}
            - {"basis": "|1011>", "amplitude": {"real": -0.01758153547950292, "imaginary": 0.0883883476483178}}
            - {"basis": "|1101>", "amplitude": {"real": 0.059059205739591586, "imaginary": -0.08838834764831875}}
            - {"basis": "|1111>", "amplitude": {"real": -0.13228251044295414, "imaginary": 0.08838834764831806}}
    setup_commands:
      - "qni state set \"1|0001>\""
  - id: "sample-2"
    checks:
      tolerance: 1e-09
      items:
        - type: "run"
          up_to_global_phase: false
          expected:
            - {"basis": "|0001>", "amplitude": {"real": -0.13228251044295392, "imaginary": 0.08838834764831847}}
            - {"basis": "|0011>", "amplitude": {"real": 0.4443582307761401, "imaginary": -0.08838834764831846}}
            - {"basis": "|0100>", "amplitude": {"real": 0.7071067811865475, "imaginary": 0}}
            - {"basis": "|0101>", "amplitude": {"real": 0.4443582307761396, "imaginary": 0.0883883476483187}}
            - {"basis": "|0111>", "amplitude": {"real": -0.13228251044295414, "imaginary": -0.08838834764831884}}
            - {"basis": "|1001>", "amplitude": {"real": 0.0590592057395902, "imaginary": 0.08838834764831849}}
            - {"basis": "|1011>", "amplitude": {"real": -0.017581535479503585, "imaginary": -0.08838834764831907}}
            - {"basis": "|1101>", "amplitude": {"real": -0.017581535479503682, "imaginary": 0.08838834764831804}}
            - {"basis": "|1111>", "amplitude": {"real": 0.059059205739591204, "imaginary": -0.08838834764831803}}
    setup_commands:
      - "qni state set \"1|0010>\""
  - id: "sample-3"
    checks:
      tolerance: 1e-09
      items:
        - type: "run"
          up_to_global_phase: false
          expected:
            - {"basis": "|0001>", "amplitude": {"real": 0.059059205739591024, "imaginary": -0.08838834764831861}}
            - {"basis": "|0011>", "amplitude": {"real": -0.13228251044295403, "imaginary": 0.08838834764831857}}
            - {"basis": "|0101>", "amplitude": {"real": 0.44435823077614056, "imaginary": -0.08838834764831814}}
            - {"basis": "|0110>", "amplitude": {"real": 0.7071067811865475, "imaginary": 0}}
            - {"basis": "|0111>", "amplitude": {"real": 0.4443582307761399, "imaginary": 0.0883883476483186}}
            - {"basis": "|1001>", "amplitude": {"real": -0.13228251044295403, "imaginary": -0.08838834764831824}}
            - {"basis": "|1011>", "amplitude": {"real": 0.05905920573959014, "imaginary": 0.08838834764831792}}
            - {"basis": "|1101>", "amplitude": {"real": -0.01758153547950278, "imaginary": -0.08838834764831886}}
            - {"basis": "|1111>", "amplitude": {"real": -0.017581535479502503, "imaginary": 0.08838834764831775}}
    setup_commands:
      - "qni state set \"1|0011>\""
  - id: "sample-4"
    checks:
      tolerance: 1e-09
      items:
        - type: "run"
          up_to_global_phase: false
          expected:
            - {"basis": "|0001>", "amplitude": {"real": -0.017581535479503252, "imaginary": 0.08838834764831845}}
            - {"basis": "|0011>", "amplitude": {"real": 0.05905920573959088, "imaginary": -0.08838834764831835}}
            - {"basis": "|0101>", "amplitude": {"real": -0.1322825104429541, "imaginary": 0.08838834764831824}}
            - {"basis": "|0111>", "amplitude": {"real": 0.4443582307761403, "imaginary": -0.08838834764831832}}
            - {"basis": "|1000>", "amplitude": {"real": 0.7071067811865475, "imaginary": 0}}
            - {"basis": "|1001>", "amplitude": {"real": 0.44435823077613973, "imaginary": 0.08838834764831868}}
            - {"basis": "|1011>", "amplitude": {"real": -0.13228251044295458, "imaginary": -0.08838834764831824}}
            - {"basis": "|1101>", "amplitude": {"real": 0.059059205739590254, "imaginary": 0.08838834764831814}}
            - {"basis": "|1111>", "amplitude": {"real": -0.017581535479504043, "imaginary": -0.08838834764831907}}
    setup_commands:
      - "qni state set \"1|0100>\""
  - id: "sample-5"
    checks:
      tolerance: 1e-09
      items:
        - type: "run"
          up_to_global_phase: false
          expected:
            - {"basis": "|0001>", "amplitude": {"real": -0.017581535479503474, "imaginary": -0.08838834764831843}}
            - {"basis": "|0011>", "amplitude": {"real": -0.017581535479502947, "imaginary": 0.0883883476483184}}
            - {"basis": "|0101>", "amplitude": {"real": 0.059059205739590996, "imaginary": -0.08838834764831822}}
            - {"basis": "|0111>", "amplitude": {"real": -0.13228251044295408, "imaginary": 0.08838834764831822}}
            - {"basis": "|1001>", "amplitude": {"real": 0.44435823077614034, "imaginary": -0.08838834764831842}}
            - {"basis": "|1010>", "amplitude": {"real": 0.7071067811865475, "imaginary": 0}}
            - {"basis": "|1011>", "amplitude": {"real": 0.44435823077613984, "imaginary": 0.08838834764831902}}
            - {"basis": "|1101>", "amplitude": {"real": -0.13228251044295422, "imaginary": -0.08838834764831828}}
            - {"basis": "|1111>", "amplitude": {"real": 0.059059205739590614, "imaginary": 0.08838834764831899}}
    setup_commands:
      - "qni state set \"1|0101>\""
  - id: "sample-6"
    checks:
      tolerance: 1e-09
      items:
        - type: "run"
          up_to_global_phase: false
          expected:
            - {"basis": "|0001>", "amplitude": {"real": 0.05905920573959067, "imaginary": 0.0883883476483182}}
            - {"basis": "|0011>", "amplitude": {"real": -0.017581535479503238, "imaginary": -0.08838834764831852}}
            - {"basis": "|0101>", "amplitude": {"real": -0.01758153547950346, "imaginary": 0.0883883476483183}}
            - {"basis": "|0111>", "amplitude": {"real": 0.05905920573959059, "imaginary": -0.08838834764831874}}
            - {"basis": "|1001>", "amplitude": {"real": -0.1322825104429539, "imaginary": 0.0883883476483188}}
            - {"basis": "|1011>", "amplitude": {"real": 0.44435823077614023, "imaginary": -0.08838834764831761}}
            - {"basis": "|1100>", "amplitude": {"real": 0.7071067811865475, "imaginary": 0}}
            - {"basis": "|1101>", "amplitude": {"real": 0.44435823077613956, "imaginary": 0.08838834764831904}}
            - {"basis": "|1111>", "amplitude": {"real": -0.13228251044295403, "imaginary": -0.08838834764831846}}
    setup_commands:
      - "qni state set \"1|0110>\""
  - id: "sample-7"
    checks:
      tolerance: 1e-09
      items:
        - type: "run"
          up_to_global_phase: false
          expected:
            - {"basis": "|0001>", "amplitude": {"real": -0.13228251044295394, "imaginary": -0.08838834764831845}}
            - {"basis": "|0011>", "amplitude": {"real": 0.0590592057395912, "imaginary": 0.08838834764831852}}
            - {"basis": "|0101>", "amplitude": {"real": -0.017581535479502794, "imaginary": -0.08838834764831811}}
            - {"basis": "|0111>", "amplitude": {"real": -0.017581535479503585, "imaginary": 0.08838834764831913}}
            - {"basis": "|1001>", "amplitude": {"real": 0.059059205739591183, "imaginary": -0.08838834764831836}}
            - {"basis": "|1011>", "amplitude": {"real": -0.13228251044295342, "imaginary": 0.0883883476483185}}
            - {"basis": "|1101>", "amplitude": {"real": 0.44435823077614056, "imaginary": -0.08838834764831804}}
            - {"basis": "|1110>", "amplitude": {"real": 0.7071067811865475, "imaginary": 0}}
            - {"basis": "|1111>", "amplitude": {"real": 0.4443582307761398, "imaginary": 0.08838834764831871}}
    setup_commands:
      - "qni state set \"1|0111>\""
---

# 符号付きスペクトルで周期信号を倍密度化

q0 を `|0⟩`、q1、q2、q3 を任意の8点信号に初期化する。その三線は q1 が最上位桁。
信号を正符号の8点 QFT `F₈[k,x] = exp(2π i kx/8)/√8` で周波数に移し、
複素振幅を保ったまま16点の周波数座標へ埋め込む。元の k = 0、1、2、3 は同番号に置き、
k = 4、5、6、7 はそれぞれ新しい番号 12、13、14、15 に置く。他の周波数振幅は 0。

最後に `F₁₆[k,y] = exp(2π i ky/16)/4` の逆変換で、16点の時系列信号として出力する。
最終出力は q0 から q3 の順で q0 が最上位桁。q0 は拡張された信号の一部として出力し、
初期値への返却は不要。この四線以外に補助ビットは使わない。

使用できるゲートは `H`、`ControlledPhase`、`SWAP`、`CNOT`。全体位相も含めて振幅を一致させること。中立回路 JSON で提出する。
