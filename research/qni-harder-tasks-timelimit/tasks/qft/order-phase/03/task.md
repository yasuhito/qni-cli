---
id: timelimit-pilot/qft/order-phase/03
title: 二次位相核による循環畳み込み
qubits: 3
available_gates:
  - H(target)
  - SWAP(target1, target2)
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
              - ["H", 1, 1]
              - ["P(π/2)", "•", 1]
              - ["P(π/4)", 1, "•"]
              - [1, "H", 1]
              - [1, "P(π/2)", "•"]
              - [1, 1, "H"]
              - ["Swap", 1, "Swap"]
              - [1, "P(-π/2)", 1]
              - [1, 1, "P(-π/8)"]
              - ["•", 1, "P(-π)"]
              - [1, "•", "P(-π/2)"]
              - ["Swap", 1, "Swap"]
              - [1, 1, "H"]
              - [1, "P(-π/2)", "•"]
              - [1, "H", 1]
              - ["P(-π/4)", 1, "•"]
              - ["P(-π/2)", "•", 1]
              - ["H", 1, 1]
---

# 二次位相核による循環畳み込み

3量子ビットの振幅に、二次位相を持つ核による循環畳み込みを施せ。線番号は0始まりで、ket の左から q0、q1、q2 とする。入出力とも左から4、2、1の重みで整数を読み、添字は8を法とする。補助線は使わない。

入力を $\sum_{x=0}^{7}a_x\lvert x\rangle$ とするとき、出力 $\lvert y\rangle$ の振幅を
$$
b_y=\frac{1}{\sqrt{8}}\sum_{x=0}^{7}
          \exp\!\left(\frac{i\pi}{8}(y-x)^2\right)a_x
\qquad (0\le y<8)
$$
とせよ。この核は差の代表元によらない。入力は全8基底を張る任意の正規化状態とする。

順フーリエ変換の指数の符号を正、逆変換の符号を負とする。順変換の出力で調整すべき周波数位相は、上の核から求められる。

許可ゲートは H、SWAP、Phase、ControlledPhase。Phase は対象線が1の成分に、ControlledPhase は制御線と対象線がともに1の成分に $e^{i\theta}$ を掛ける。

全計算基底入力の出力を列とする変換行列を、行列全体に共通する一つの全体位相まで比較する。入力、出力の順に基底 ket を辞書順で走査し、採点値の絶対値が最大になる最初の成分を基準に共通位相を揃える。振幅の実部と虚部それぞれの絶対差の許容誤差は $10^{-9}$ とする。
