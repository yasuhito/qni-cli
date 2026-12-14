---
id: timelimit-pilot/qft/order-phase/04
title: 制御付きフーリエ変換の入出力配線
qubits: 4
available_gates:
  - CNOT(control, target)
  - CH(control, target)
  - CSWAP(control, target1, target2)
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
              - ["•", "Swap", "Swap", 1]
              - ["•", 1, "Swap", "Swap"]
              - ["•", "H", 1, 1]
              - ["•", 1, "P(π/4)", 1]
              - ["•", "P(π/4)", 1, 1]
              - [1, "X", "•", 1]
              - ["•", "P(-π/4)", 1, 1]
              - [1, "X", "•", 1]
              - ["•", 1, 1, "P(π/8)"]
              - ["•", "P(π/8)", 1, 1]
              - [1, "X", 1, "•"]
              - ["•", "P(-π/8)", 1, 1]
              - [1, "X", 1, "•"]
              - ["•", 1, "H", 1]
              - ["•", 1, 1, "P(π/4)"]
              - ["•", 1, "P(π/4)", 1]
              - [1, 1, "X", "•"]
              - ["•", 1, "P(-π/4)", 1]
              - [1, 1, "X", "•"]
              - ["•", 1, 1, "H"]
              - ["•", "Swap", 1, "Swap"]
              - ["•", "Swap", "Swap", 1]
---

# 制御付きフーリエ変換の入出力配線

4量子ビットを使い、制御値が1の枝で、入力と出力の桁の重みが異なる順フーリエ変換を実装せよ。線番号は0始まりで、ket の左から q0、q1、q2、q3 とする。q0 は制御ビット $c$、残りはデータ線で、補助線は使わない。

入力は全16基底 $\lvert c,a,b,d\rangle$ とする。$c=0$ の枝では物理的なビット列 $\lvert 0,a,b,d\rangle$ をそのまま出力し、振幅は1とする。$c=1$ の枝では入力整数を $x=a+4b+2d$ と読む。出力 ket $\lvert 1,u,v,w\rangle$ は $y=2u+4v+w$ と読み、その振幅を
$$
\frac{1}{\sqrt{8}}\exp\!\left(\frac{2\pi i}{8}xy\right)
$$
とせよ。$a,b,d,u,v,w$ はそれぞれ0または1である。異なる制御値へ移る振幅は0とする。

許可ゲートは CNOT、CH、CSWAP、ControlledPhase。CH と CSWAP は制御線が1のときに、それぞれ H と SWAP を行う。ControlledPhase は制御線と対象線がともに1の成分に $e^{i\theta}$ を掛ける。

全計算基底入力の出力を列とする変換行列を、行列全体に共通する一つの全体位相まで比較する。入力、出力の順に基底 ket を辞書順で走査し、採点値の絶対値が最大になる最初の成分を基準に共通位相を揃える。振幅の実部と虚部それぞれの絶対差の許容誤差は $10^{-9}$ とする。
