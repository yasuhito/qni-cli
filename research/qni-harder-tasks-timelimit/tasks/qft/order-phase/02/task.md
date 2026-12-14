---
id: timelimit-pilot/qft/order-phase/02
title: 制御ビットで向きを選ぶフーリエ変換
qubits: 4
available_gates:
  - X(target)
  - H(target)
  - SWAP(target1, target2)
  - Toffoli(control1, control2, target)
  - MCX(controls, target)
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
              - [1, "H", 1, 1]
              - [1, "P(π/2)", "•", 1]
              - [1, "P(π/4)", 1, "•"]
              - [1, 1, "H", 1]
              - [1, 1, "P(π/2)", "•"]
              - [1, 1, 1, "H"]
              - [1, "Swap", 1, "Swap"]
              - ["X", 1, 1, 1]
              - ["•", "X", "•", 1]
              - ["•", "X", 1, "•"]
              - ["•", "X", "•", "•"]
              - ["•", 1, "X", "•"]
              - ["X", 1, 1, 1]
---

# 制御ビットで向きを選ぶフーリエ変換

4量子ビットを使い、同じデータに対して制御ビットの値でフーリエ変換の向きを切り替えよ。線番号は0始まりで、ket の左から q0、q1、q2、q3 とする。q0 が制御ビット $c$、q1、q2、q3 がデータで、入出力ともデータの重みは左から4、2、1である。補助線は使わない。

入力は $c\in\{0,1\}$、$0\le x<8$ の全16基底 $\lvert c\rangle\lvert x\rangle$ とする。出力でも制御ビットを $c$ に保ち、各データ出力 $0\le y<8$ の振幅を
$$
\langle c,y\mathbin{\vert}U\mathbin{\vert}c,x\rangle
 =\frac{1}{\sqrt{8}}\exp\!\left(\frac{2\pi i}{8}(2c-1)xy\right)
$$
とせよ。したがって $c=0$ の枝は逆変換、$c=1$ の枝は順変換である。異なる制御値へ移る振幅は0とする。

許可ゲートは X、H、SWAP、Toffoli、MCX、ControlledPhase。Toffoli と MCX は制御線がすべて1のときに対象線を反転する。ControlledPhase は制御線と対象線がともに1の成分に $e^{i\theta}$ を掛ける。

全計算基底入力の出力を列とする変換行列を、行列全体に共通する一つの全体位相まで比較する。入力、出力の順に基底 ket を辞書順で走査し、採点値の絶対値が最大になる最初の成分を基準に共通位相を揃える。振幅の実部と虚部それぞれの絶対差の許容誤差は $10^{-9}$ とする。
