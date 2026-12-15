---
id: harder-pilot5/stabilizer-state/structured/A07/03
title: 三線符号と四線符号の論理一重項
qubits: 7
available_gates:
  - X(target)
  - H(target)
  - Phase(angle, target)
  - CNOT(control, target)
allowed_commands:
  - qni add
grading_cases:
  - id: zero-input
    setup_commands:
      - "qni state set '1|0000000>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: true
          expected:
            - basis: "|0000000>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0000001>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0000010>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0000011>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0000100>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0000101>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0000110>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0000111>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0001000>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0001001>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0001010>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0001011>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0001100>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0001101>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0001110>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0001111>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0010000>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0010001>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0010010>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0010011>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0010100>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0010101>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0010110>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0010111>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0011000>"
              amplitude: {real: 0.25, imaginary: 0}
            - basis: "|0011001>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0011010>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0011011>"
              amplitude: {real: 0, imaginary: 0.25}
            - basis: "|0011100>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0011101>"
              amplitude: {real: -0.25, imaginary: 0}
            - basis: "|0011110>"
              amplitude: {real: 0, imaginary: 0.25}
            - basis: "|0011111>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0100000>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0100001>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0100010>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0100011>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0100100>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0100101>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0100110>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0100111>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0101000>"
              amplitude: {real: 0, imaginary: 0.25}
            - basis: "|0101001>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0101010>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0101011>"
              amplitude: {real: -0.25, imaginary: 0}
            - basis: "|0101100>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0101101>"
              amplitude: {real: 0, imaginary: -0.25}
            - basis: "|0101110>"
              amplitude: {real: -0.25, imaginary: 0}
            - basis: "|0101111>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0110000>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0110001>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0110010>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0110011>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0110100>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0110101>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0110110>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0110111>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0111000>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0111001>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0111010>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0111011>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0111100>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0111101>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0111110>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0111111>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1000000>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1000001>"
              amplitude: {real: 0, imaginary: 0.25}
            - basis: "|1000010>"
              amplitude: {real: -0.25, imaginary: 0}
            - basis: "|1000011>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1000100>"
              amplitude: {real: 0, imaginary: 0.25}
            - basis: "|1000101>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1000110>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1000111>"
              amplitude: {real: 0.25, imaginary: 0}
            - basis: "|1001000>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1001001>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1001010>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1001011>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1001100>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1001101>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1001110>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1001111>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1010000>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1010001>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1010010>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1010011>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1010100>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1010101>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1010110>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1010111>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1011000>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1011001>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1011010>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1011011>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1011100>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1011101>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1011110>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1011111>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1100000>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1100001>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1100010>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1100011>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1100100>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1100101>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1100110>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1100111>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1101000>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1101001>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1101010>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1101011>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1101100>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1101101>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1101110>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1101111>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1110000>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1110001>"
              amplitude: {real: -0.25, imaginary: 0}
            - basis: "|1110010>"
              amplitude: {real: 0, imaginary: -0.25}
            - basis: "|1110011>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1110100>"
              amplitude: {real: -0.25, imaginary: 0}
            - basis: "|1110101>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1110110>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1110111>"
              amplitude: {real: 0, imaginary: 0.25}
            - basis: "|1111000>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1111001>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1111010>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1111011>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1111100>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1111101>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1111110>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1111111>"
              amplitude: {real: 0, imaginary: 0}
---

# 三線符号と四線符号の論理一重項

$|0000000\rangle$ を入力とし、$A=(q_0,q_1,q_2)$ と $B=(q_3,q_4,q_5,q_6)$ に一つずつ論理量子ビットを載せる。ket の左端が $q_0$ で、各ブロック内の基底ビットの重みは左から $A$ で $4,2,1$、$B$ で $8,4,2,1$ とする。全体の基底番号は $16A+B$（ここで $A,B$ はブロックの基底番号）。7線すべてを出力し、追加の補助線は使わない。

各列のパウリ文字列は該当ブロックの線順で読み、他方のブロックには恒等として作用する。先頭の符号は文字列全体に掛ける。$I$ は恒等、$Y=iXZ$ とする。

| ブロック | 符号生成元（各々の固有値は $+1$） | 論理 $\bar X$ | 論理 $\bar Z$ |
|---|---|---|---|
| $A$ | `−ZZZ`, `+IYX` | `−XXZ` | `+ZII` |
| $B$ | `−ZZZZ`, `+ZXZX`, `+IZYX` | `+XZIX` | `+ZIII` |

両符号空間内にある規格化状態のうち、$\bar X_A\bar X_B$ と $\bar Z_A\bar Z_B$ の固有値がともに $-1$ となる状態を準備せよ。二つのブロックを合わせた状態に対し、一つの全体位相を許す。

許可する署名は `X(target)`、`H(target)`、`Phase(angle, target)`、`CNOT(control, target)`。

提出はトップレベルのキーを `operations` だけとする JSON とし、配列の各項目に1操作を実行順に記す。
