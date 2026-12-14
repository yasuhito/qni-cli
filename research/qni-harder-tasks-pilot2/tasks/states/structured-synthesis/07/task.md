---
id: harder-pilot2/states/structured-synthesis/07
title: 複素結合をもつ開放鎖の最低固有モード
qubits: 5
available_gates:
  - H(target)
  - Phase(angle, target)
  - ControlledPhase(angle, control, target)
  - CNOT(control, target)
  - SWAP(target1, target2)
allowed_commands:
  - qni add
grading_cases:
  - id: zero-input
    setup_commands:
      - 'qni state set "1|00000>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: true
          expected:
            - basis: "|00000>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|00001>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|00010>"
              amplitude: {real: 0.06372444738801988, imaginary: 0.02639553036284859}
            - basis: "|00011>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|00100>"
              amplitude: {real: 0.09567085809127246, imaginary: 0.09567085809127245}
            - basis: "|00101>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|00110>"
              amplitude: {real: 0.07516811086688066, imaginary: 0.18147187271278767}
            - basis: "|00111>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|01000>"
              amplitude: {real: 0, imaginary: 0.24999999999999997}
            - basis: "|01001>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|01010>"
              amplitude: {real: -0.11249702789205195, imaginary: 0.2715918504636562}
            - basis: "|01011>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|01100>"
              amplitude: {real: -0.23096988312782163, imaginary: 0.23096988312782168}
            - basis: "|01101>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|01110>"
              amplitude: {real: -0.32036443096768824, imaginary: 0.13269929220875568}
            - basis: "|01111>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|10000>"
              amplitude: {real: -0.35355339059327373, imaginary: 0}
            - basis: "|10001>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|10010>"
              amplitude: {real: -0.32036443096768824, imaginary: -0.1326992922087556}
            - basis: "|10011>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|10100>"
              amplitude: {real: -0.2309698831278217, imaginary: -0.23096988312782163}
            - basis: "|10101>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|10110>"
              amplitude: {real: -0.11249702789205214, imaginary: -0.27159185046365614}
            - basis: "|10111>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|11000>"
              amplitude: {real: 0, imaginary: -0.25}
            - basis: "|11001>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|11010>"
              amplitude: {real: 0.07516811086688069, imaginary: -0.18147187271278764}
            - basis: "|11011>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|11100>"
              amplitude: {real: 0.09567085809127245, imaginary: -0.09567085809127249}
            - basis: "|11101>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|11110>"
              amplitude: {real: 0.06372444738802, imaginary: -0.026395530362848682}
            - basis: "|11111>"
              amplitude: {real: 0, imaginary: 0}
---

# 複素結合をもつ開放鎖の最低固有モード

5線を $|00000\rangle$ から始める。番号は0始まりで、ket の左端は $q_0$。先頭4線は位置レジスタで、整数 $j=8q_0+4q_1+2q_2+q_3$ を表す。右端の補助線 $q_4$ は $|0\rangle$ から始め、出力で位置レジスタと分離した $|0\rangle$ にする。

位置 $1,\ldots,15$ の複素振幅を $a_j$ とし、位置0の振幅を0とする。端の式のために $a_{16}=0$ とも定める。$\phi=\pi/8$ とし、長さ15の振幅列に作用するエルミート演算子 $L$ を

$$
(La)_j=2a_j-e^{i\phi}a_{j-1}-e^{-i\phi}a_{j+1}\qquad(1\le j\le15)
$$

で定義する。$L$ の最小固有値に属し、$\sum_{j=1}^{15}|a_j|^2=1$ を満たす固有状態を準備せよ。全体位相は自由である。

使用できるゲートは $H$、Phase$(\theta)$、ControlledPhase$(\theta)$、CNOT、SWAP。Phase は対象ビットが1の成分に $e^{i\theta}$ を掛ける。制御付きゲートは制御が1のときに作用する。中立回路 JSON を提出せよ。
