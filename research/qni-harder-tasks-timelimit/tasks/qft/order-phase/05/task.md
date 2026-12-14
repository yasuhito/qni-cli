---
id: timelimit-pilot/qft/order-phase/05
title: 逆順で読む周波数と位相勾配
qubits: 3
available_gates:
  - X(target)
  - H(target)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
  - Phase(angle, target)
  - ControlledPhase(angle, control, target)
allowed_commands:
  - qni add
grading_cases:
  - id: full-unitary
    setup_commands:
      - 'qni state set "|000>"'
    checks:
      tolerance: 1e-9
      items:
        - type: unitary
          up_to_global_phase: true
          reference_circuit:
            qubits: 3
            cols:
              - ["X", "•", 1]
              - ["X", 1, "•"]
              - ["X", "•", "•"]
              - [1, 1, "X"]
              - [1, "X", "•"]
              - ["H", 1, 1]
              - ["P(π/2)", "•", 1]
              - ["P(π/4)", 1, "•"]
              - [1, "H", 1]
              - [1, "P(π/2)", "•"]
              - [1, 1, "H"]
---

# 逆順で読む周波数と位相勾配

3量子ビットで、順離散フーリエ変換の各出力周波数に位相勾配を付けよ。線番号は0始まりで、ket の左から q0、q1、q2 とする。補助線は使わない。

入力 $\lvert a b c\rangle$ は左から4、2、1の重みで $x=4a+2b+c$ と読む。出力 $\lvert u v w\rangle$ は左から1、2、4の重みで $y=u+2v+4w$ と読む。入力は $x=0,\ldots,7$ に対応する全8基底とする。

順フーリエ変換で周波数 $y$ に生じる振幅を $8^{-1/2}e^{2\pi ixy/8}$ とし、その出力に $e^{2\pi i\,3y/8}$ を掛けよ。位相勾配で使う $y$ の重みは出力の規約に従う。

許可ゲートは X、H、CNOT、Toffoli、Phase、ControlledPhase。Phase は対象線が1の成分に、ControlledPhase は制御線と対象線がともに1の成分に $e^{i\theta}$ を掛ける。

全計算基底入力の出力を列とする変換行列を、行列全体に共通する一つの全体位相まで比較する。入力、出力の順に基底 ket を辞書順で走査し、採点値の絶対値が最大になる最初の成分を基準に共通位相を揃える。振幅の実部と虚部それぞれの絶対差の許容誤差は $10^{-9}$ とする。
