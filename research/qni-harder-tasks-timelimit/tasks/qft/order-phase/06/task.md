---
id: timelimit-pilot/qft/order-phase/06
title: 片方の枝だけに入るパリティ位相
qubits: 4
available_gates:
  - H(target)
  - CNOT(control, target)
  - SWAP(target1, target2)
  - ControlledPhase(angle, control, target)
allowed_commands:
  - qni add
grading_cases:
  - id: full-unitary
    setup_commands:
      - 'qni state set "|0000>"'
    checks:
      tolerance: 1e-9
      items:
        - type: unitary
          up_to_global_phase: true
          reference_circuit:
            qubits: 4
            cols:
              - ["•", 1, "X", 1]
              - [1, "•", "X", 1]
              - [1, 1, "P(π/3)", "•"]
              - [1, "•", "X", 1]
              - ["•", 1, "X", 1]
              - ["H", 1, 1, 1]
              - ["P(π/2)", "•", 1, 1]
              - ["P(π/4)", 1, "•", 1]
              - [1, "H", 1, 1]
              - [1, "P(π/2)", "•", 1]
              - [1, 1, "H", 1]
              - ["Swap", 1, "Swap", 1]
---

# 片方の枝だけに入るパリティ位相

4量子ビットで、制御値が1の枝に限り、データの入力パリティに応じて位相を付けてから順フーリエ変換を行え。線番号は0始まりで、ket の左から q0、q1、q2、q3 とする。q0、q1、q2 がデータ線で入出力とも左から4、2、1の重みを持つ。q3 は制御線であり、補助線は使わない。

全16基底 $\lvert x_2x_1x_0 c\rangle$ を入力とし、$x=4x_2+2x_1+x_0$、$p=x_2\oplus x_1\oplus x_0$ と置く。$\oplus$ は XOR である。制御値 $c$ を保ち、データ出力 $y=4y_2+2y_1+y_0$ に対応する $\lvert y_2y_1y_0 c\rangle$ の振幅を
$$
\frac{1}{\sqrt{8}}\exp\!\left(\frac{2\pi i}{8}xy+\frac{i\pi}{3}cp\right)
\qquad (0\le y<8)
$$
とせよ。異なる制御値へ移る振幅は0とする。

許可ゲートは H、CNOT、SWAP、ControlledPhase。ControlledPhase は制御線と対象線がともに1の成分に $e^{i\theta}$ を掛ける。

全計算基底入力の出力を列とする変換行列を、行列全体に共通する一つの全体位相まで比較する。入力、出力の順に基底 ket を辞書順で走査し、採点値の絶対値が最大になる最初の成分を基準に共通位相を揃える。振幅の実部と虚部それぞれの絶対差の許容誤差は $10^{-9}$ とする。
