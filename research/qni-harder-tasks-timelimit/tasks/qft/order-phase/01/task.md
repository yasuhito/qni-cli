---
id: timelimit-pilot/qft/order-phase/01
title: グレイ符号入力の逆フーリエ変換
qubits: 3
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
      - 'qni state set "|000>"'
    checks:
      tolerance: 1e-9
      items:
        - type: unitary
          up_to_global_phase: true
          reference_circuit:
            qubits: 3
            cols:
              - ["•", "X", 1]
              - [1, "•", "X"]
              - ["Swap", 1, "Swap"]
              - [1, 1, "H"]
              - [1, "P(-π/2)", "•"]
              - [1, "H", 1]
              - ["P(-π/4)", 1, "•"]
              - ["P(-π/2)", "•", 1]
              - ["H", 1, 1]
---

# グレイ符号入力の逆フーリエ変換

3量子ビットで、グレイ符号で書かれた整数を入力とする逆離散フーリエ変換を実装せよ。線番号は0始まりで、ket の左から q0、q1、q2 とする。補助線は使わない。

入力 ket を $\lvert g_2g_1g_0\rangle$ とする。二進整数 $x=4x_2+2x_1+x_0$ のグレイ符号を $g_2=x_2$、$g_1=x_2\oplus x_1$、$g_0=x_1\oplus x_0$ と定義する。$\oplus$ は XOR である。入力は3ビットの全8通りとする。出力 ket を $\lvert y_2y_1y_0\rangle$ とし、整数 $y=4y_2+2y_1+y_0$ の通常の二進表現で読む。

各入力に対し、出力 $\lvert y_2y_1y_0\rangle$ の振幅を
$$
\frac{1}{\sqrt{8}}\exp\!\left(-\frac{2\pi i}{8}xy\right)
\qquad (0\le y<8)
$$
とせよ。

許可ゲートは H、CNOT、SWAP、ControlledPhase。ControlledPhase は制御線と対象線がともに1の成分に $e^{i\theta}$ を掛ける。

全計算基底入力の出力を列とする変換行列を、行列全体に共通する一つの全体位相まで比較する。入力、出力の順に基底 ket を辞書順で走査し、採点値の絶対値が最大になる最初の成分を基準に共通位相を揃える。振幅の実部と虚部それぞれの絶対差の許容誤差は $10^{-9}$ とする。
