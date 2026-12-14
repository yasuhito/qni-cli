---
id: harder-pilot2/states/structured-synthesis/06
title: ビット立方体の面で指定した複素交差比
qubits: 5
available_gates:
  - Ry(angle, target)
  - Phase(angle, target)
  - ControlledPhase(angle, control, target)
  - Toffoli(control1, control2, target)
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
              amplitude: {real: 0.15689290811054724, imaginary: 0}
            - basis: "|00001>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|00010>"
              amplitude: {real: 0.23533936216582085, imaginary: 0}
            - basis: "|00011>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|00100>"
              amplitude: {real: 0.11094003924504584, imaginary: 0.11094003924504582}
            - basis: "|00101>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|00110>"
              amplitude: {real: 0.16641005886756877, imaginary: 0.16641005886756874}
            - basis: "|00111>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|01000>"
              amplitude: {real: 0.31378581622109447, imaginary: 0}
            - basis: "|01001>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|01010>"
              amplitude: {real: 0.4706787243316417, imaginary: 0}
            - basis: "|01011>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|01100>"
              amplitude: {real: 0.22188007849009167, imaginary: 0.22188007849009164}
            - basis: "|01101>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|01110>"
              amplitude: {real: 0.33282011773513753, imaginary: -0.3328201177351375}
            - basis: "|01111>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|10000>"
              amplitude: {real: 0.07844645405527362, imaginary: 0}
            - basis: "|10001>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|10010>"
              amplitude: {real: -0.08320502943378436, imaginary: 0.0832050294337844}
            - basis: "|10011>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|10100>"
              amplitude: {real: 0.05547001962252292, imaginary: 0.05547001962252291}
            - basis: "|10101>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|10110>"
              amplitude: {real: -0.11766968108291043, imaginary: 0}
            - basis: "|10111>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|11000>"
              amplitude: {real: -0.15689290811054724, imaginary: 0}
            - basis: "|11001>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|11010>"
              amplitude: {real: 0.16641005886756877, imaginary: -0.16641005886756874}
            - basis: "|11011>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|11100>"
              amplitude: {real: 0.11094003924504584, imaginary: -0.11094003924504582}
            - basis: "|11101>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|11110>"
              amplitude: {real: 0.23533936216582085, imaginary: 0}
            - basis: "|11111>"
              amplitude: {real: 0, imaginary: 0}
---

# ビット立方体の面で指定した複素交差比

入力は $|00000\rangle$。量子ビット番号は0始まりで、左端を $q_0$ とする。$x=(x_0,x_1,x_2,x_3)$ はデータ線 $(q_0,q_1,q_2,q_3)$ のビット列で、重みは順に $8,4,2,1$。補助線 $q_4$ は右端の $|0\rangle$ から始め、出力でデータと分離した $|0\rangle$ に戻す。出力の $|x\,0\rangle$ 成分を $a_x$ とする。

規格化された出力を用意せよ。すべての $x$ で $|a_x|=K\prod_{j=0}^3 r_j^{x_j}$ を満たし、$K$ は正の共通定数、$r=(1/2,2,1,3/2)$ とする。$\omega=e^{i\pi/4}$、$e_j$ はビット $j$ だけが1の列とする。原点に接する4辺の振幅比は

$$
\frac{a_{e_j}}{a_{0000}}=
\begin{cases}
r_j\omega & j=2,\\
r_j & j=0,1,3
\end{cases}
$$

とする。次に、各 $j<k$ と $x_j=x_k=0$ を満たすすべての $x$ に対し、二次元の面の交差比を

$$
\frac{a_{x+e_j+e_k}a_x}{a_{x+e_j}a_{x+e_k}}=\omega^{d_{jk}(x)}
$$

と指定する。添字の加算では、該当する0ビットを1にする。

| $(j,k)$ | $d_{jk}(x)$ |
| --- | --- |
| $(0,1)$ | $2x_2-4$ |
| $(0,2)$ | $2x_1$ |
| $(0,3)$ | $3$ |
| $(1,2)$ | $2x_0-2x_3$ |
| $(1,3)$ | $-2x_2$ |
| $(2,3)$ | $-2x_1$ |

全体位相は自由とし、辺と面の複素比はすべて保つこと。使えるゲートは $Ry(\theta)$、Phase$(\theta)$、ControlledPhase$(\theta)$、Toffoli。$Ry(\theta)=e^{-i\theta Y/2}$ であり、Phase は対象が1の成分に $e^{i\theta}$ を掛ける。制御付きゲートは、全制御が1のときに作用する。回路を中立回路 JSON で提出せよ。
