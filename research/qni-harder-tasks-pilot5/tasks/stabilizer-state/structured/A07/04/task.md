---
id: harder-pilot5/stabilizer-state/structured/A07/04
title: 奇パリティで選ぶ七線符号の論理状態
qubits: 7
available_gates:
  - H(target)
  - Rx(angle, target)
  - Rz(angle, target)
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
              amplitude: {real: 0.125, imaginary: 0}
            - basis: "|0000010>"
              amplitude: {real: 0.125, imaginary: 0}
            - basis: "|0000011>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0000100>"
              amplitude: {real: 0.125, imaginary: 0}
            - basis: "|0000101>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0000110>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0000111>"
              amplitude: {real: 0.125, imaginary: 0}
            - basis: "|0001000>"
              amplitude: {real: -0.125, imaginary: 0}
            - basis: "|0001001>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0001010>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0001011>"
              amplitude: {real: -0.125, imaginary: 0}
            - basis: "|0001100>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0001101>"
              amplitude: {real: 0.125, imaginary: 0}
            - basis: "|0001110>"
              amplitude: {real: 0.125, imaginary: 0}
            - basis: "|0001111>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0010000>"
              amplitude: {real: -0.125, imaginary: 0}
            - basis: "|0010001>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0010010>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0010011>"
              amplitude: {real: -0.125, imaginary: 0}
            - basis: "|0010100>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0010101>"
              amplitude: {real: 0.125, imaginary: 0}
            - basis: "|0010110>"
              amplitude: {real: 0.125, imaginary: 0}
            - basis: "|0010111>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0011000>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0011001>"
              amplitude: {real: 0.125, imaginary: 0}
            - basis: "|0011010>"
              amplitude: {real: 0.125, imaginary: 0}
            - basis: "|0011011>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0011100>"
              amplitude: {real: 0.125, imaginary: 0}
            - basis: "|0011101>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0011110>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0011111>"
              amplitude: {real: 0.125, imaginary: 0}
            - basis: "|0100000>"
              amplitude: {real: 0.125, imaginary: 0}
            - basis: "|0100001>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0100010>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0100011>"
              amplitude: {real: 0.125, imaginary: 0}
            - basis: "|0100100>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0100101>"
              amplitude: {real: -0.125, imaginary: 0}
            - basis: "|0100110>"
              amplitude: {real: -0.125, imaginary: 0}
            - basis: "|0100111>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0101000>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0101001>"
              amplitude: {real: -0.125, imaginary: 0}
            - basis: "|0101010>"
              amplitude: {real: -0.125, imaginary: 0}
            - basis: "|0101011>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0101100>"
              amplitude: {real: -0.125, imaginary: 0}
            - basis: "|0101101>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0101110>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0101111>"
              amplitude: {real: -0.125, imaginary: 0}
            - basis: "|0110000>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0110001>"
              amplitude: {real: 0.125, imaginary: 0}
            - basis: "|0110010>"
              amplitude: {real: 0.125, imaginary: 0}
            - basis: "|0110011>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0110100>"
              amplitude: {real: 0.125, imaginary: 0}
            - basis: "|0110101>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0110110>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0110111>"
              amplitude: {real: 0.125, imaginary: 0}
            - basis: "|0111000>"
              amplitude: {real: -0.125, imaginary: 0}
            - basis: "|0111001>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0111010>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0111011>"
              amplitude: {real: -0.125, imaginary: 0}
            - basis: "|0111100>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0111101>"
              amplitude: {real: 0.125, imaginary: 0}
            - basis: "|0111110>"
              amplitude: {real: 0.125, imaginary: 0}
            - basis: "|0111111>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1000000>"
              amplitude: {real: 0.125, imaginary: 0}
            - basis: "|1000001>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1000010>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1000011>"
              amplitude: {real: 0.125, imaginary: 0}
            - basis: "|1000100>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1000101>"
              amplitude: {real: -0.125, imaginary: 0}
            - basis: "|1000110>"
              amplitude: {real: -0.125, imaginary: 0}
            - basis: "|1000111>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1001000>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1001001>"
              amplitude: {real: -0.125, imaginary: 0}
            - basis: "|1001010>"
              amplitude: {real: -0.125, imaginary: 0}
            - basis: "|1001011>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1001100>"
              amplitude: {real: -0.125, imaginary: 0}
            - basis: "|1001101>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1001110>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1001111>"
              amplitude: {real: -0.125, imaginary: 0}
            - basis: "|1010000>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1010001>"
              amplitude: {real: 0.125, imaginary: 0}
            - basis: "|1010010>"
              amplitude: {real: 0.125, imaginary: 0}
            - basis: "|1010011>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1010100>"
              amplitude: {real: 0.125, imaginary: 0}
            - basis: "|1010101>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1010110>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1010111>"
              amplitude: {real: 0.125, imaginary: 0}
            - basis: "|1011000>"
              amplitude: {real: -0.125, imaginary: 0}
            - basis: "|1011001>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1011010>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1011011>"
              amplitude: {real: -0.125, imaginary: 0}
            - basis: "|1011100>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1011101>"
              amplitude: {real: 0.125, imaginary: 0}
            - basis: "|1011110>"
              amplitude: {real: 0.125, imaginary: 0}
            - basis: "|1011111>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1100000>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1100001>"
              amplitude: {real: 0.125, imaginary: 0}
            - basis: "|1100010>"
              amplitude: {real: 0.125, imaginary: 0}
            - basis: "|1100011>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1100100>"
              amplitude: {real: 0.125, imaginary: 0}
            - basis: "|1100101>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1100110>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1100111>"
              amplitude: {real: 0.125, imaginary: 0}
            - basis: "|1101000>"
              amplitude: {real: -0.125, imaginary: 0}
            - basis: "|1101001>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1101010>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1101011>"
              amplitude: {real: -0.125, imaginary: 0}
            - basis: "|1101100>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1101101>"
              amplitude: {real: 0.125, imaginary: 0}
            - basis: "|1101110>"
              amplitude: {real: 0.125, imaginary: 0}
            - basis: "|1101111>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1110000>"
              amplitude: {real: -0.125, imaginary: 0}
            - basis: "|1110001>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1110010>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1110011>"
              amplitude: {real: -0.125, imaginary: 0}
            - basis: "|1110100>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1110101>"
              amplitude: {real: 0.125, imaginary: 0}
            - basis: "|1110110>"
              amplitude: {real: 0.125, imaginary: 0}
            - basis: "|1110111>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1111000>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1111001>"
              amplitude: {real: 0.125, imaginary: 0}
            - basis: "|1111010>"
              amplitude: {real: 0.125, imaginary: 0}
            - basis: "|1111011>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1111100>"
              amplitude: {real: 0.125, imaginary: 0}
            - basis: "|1111101>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1111110>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1111111>"
              amplitude: {real: 0.125, imaginary: 0}
---

# 奇パリティで選ぶ七線符号の論理状態

7線の計算レジスタを $|0000000\rangle$ に初期化する。目標出力は同じレジスタ上の規格化状態で、補助線は用いない。$|x_0x_1\cdots x_6\rangle$ の左端が第0線 $q_0$ で、ビット $x_j$ の重みは $2^{6-j}$。表のパウリ列は左から $q_0,q_1,\ldots,q_6$ の順に読む。$I$ は恒等、$Y=iXZ$ とする。

6個の符号付き生成元がそれぞれ固有値 $+1$ を取るものとして符号空間を定める。

| 生成元 | 符号とテンソル積 |
|---|---|
| $S_1$ | `−YZYIIII` |
| $S_2$ | `+XXIIIII` |
| $S_3$ | `−IIYZYII` |
| $S_4$ | `+IIIIYZY` |
| $S_5$ | `−IIIXZXI` |
| $S_6$ | `+IIIIIXX` |

論理演算子を $\bar X=$ `+ZZZXIII`、$\bar Z=$ `+ZZZZZZZ` とする。符号空間の中で $\bar Z$ の固有値が $-1$ の状態を出力せよ。計算基底での確率と相対位相の両方が目標状態に一致することを求め、全体位相は自由とする。

使用可能なゲートは `H(target)`、`Rx(angle, target)`、`Rz(angle, target)`、`CNOT(control, target)`。

提出はトップレベルのキーを `operations` だけとする JSON とし、配列の各項目に1操作を実行順に記す。
