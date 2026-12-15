---
id: harder-pilot5/stabilizer-state/structured/A07/02
title: 五つのパウリ積で定める論理 Y 固有状態
qubits: 6
available_gates:
  - H(target)
  - S(target)
  - CNOT(control, target)
allowed_commands:
  - qni add
grading_cases:
  - id: zero-input
    setup_commands:
      - "qni state set '1|000000>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: true
          expected:
            - basis: "|000000>"
              amplitude: {real: 0.125, imaginary: 0}
            - basis: "|000001>"
              amplitude: {real: 0, imaginary: 0.125}
            - basis: "|000010>"
              amplitude: {real: 0, imaginary: -0.125}
            - basis: "|000011>"
              amplitude: {real: 0.125, imaginary: 0}
            - basis: "|000100>"
              amplitude: {real: 0, imaginary: 0.125}
            - basis: "|000101>"
              amplitude: {real: 0.125, imaginary: 0}
            - basis: "|000110>"
              amplitude: {real: 0.125, imaginary: 0}
            - basis: "|000111>"
              amplitude: {real: 0, imaginary: -0.125}
            - basis: "|001000>"
              amplitude: {real: 0, imaginary: -0.125}
            - basis: "|001001>"
              amplitude: {real: 0.125, imaginary: 0}
            - basis: "|001010>"
              amplitude: {real: 0.125, imaginary: 0}
            - basis: "|001011>"
              amplitude: {real: 0, imaginary: 0.125}
            - basis: "|001100>"
              amplitude: {real: 0.125, imaginary: 0}
            - basis: "|001101>"
              amplitude: {real: 0, imaginary: -0.125}
            - basis: "|001110>"
              amplitude: {real: 0, imaginary: 0.125}
            - basis: "|001111>"
              amplitude: {real: 0.125, imaginary: 0}
            - basis: "|010000>"
              amplitude: {real: 0, imaginary: -0.125}
            - basis: "|010001>"
              amplitude: {real: -0.125, imaginary: 0}
            - basis: "|010010>"
              amplitude: {real: -0.125, imaginary: 0}
            - basis: "|010011>"
              amplitude: {real: 0, imaginary: 0.125}
            - basis: "|010100>"
              amplitude: {real: -0.125, imaginary: 0}
            - basis: "|010101>"
              amplitude: {real: 0, imaginary: -0.125}
            - basis: "|010110>"
              amplitude: {real: 0, imaginary: 0.125}
            - basis: "|010111>"
              amplitude: {real: -0.125, imaginary: 0}
            - basis: "|011000>"
              amplitude: {real: -0.125, imaginary: 0}
            - basis: "|011001>"
              amplitude: {real: 0, imaginary: 0.125}
            - basis: "|011010>"
              amplitude: {real: 0, imaginary: -0.125}
            - basis: "|011011>"
              amplitude: {real: -0.125, imaginary: 0}
            - basis: "|011100>"
              amplitude: {real: 0, imaginary: 0.125}
            - basis: "|011101>"
              amplitude: {real: -0.125, imaginary: 0}
            - basis: "|011110>"
              amplitude: {real: -0.125, imaginary: 0}
            - basis: "|011111>"
              amplitude: {real: 0, imaginary: -0.125}
            - basis: "|100000>"
              amplitude: {real: 0, imaginary: 0.125}
            - basis: "|100001>"
              amplitude: {real: 0.125, imaginary: 0}
            - basis: "|100010>"
              amplitude: {real: 0.125, imaginary: 0}
            - basis: "|100011>"
              amplitude: {real: 0, imaginary: -0.125}
            - basis: "|100100>"
              amplitude: {real: -0.125, imaginary: 0}
            - basis: "|100101>"
              amplitude: {real: 0, imaginary: -0.125}
            - basis: "|100110>"
              amplitude: {real: 0, imaginary: 0.125}
            - basis: "|100111>"
              amplitude: {real: -0.125, imaginary: 0}
            - basis: "|101000>"
              amplitude: {real: -0.125, imaginary: 0}
            - basis: "|101001>"
              amplitude: {real: 0, imaginary: 0.125}
            - basis: "|101010>"
              amplitude: {real: 0, imaginary: -0.125}
            - basis: "|101011>"
              amplitude: {real: -0.125, imaginary: 0}
            - basis: "|101100>"
              amplitude: {real: 0, imaginary: -0.125}
            - basis: "|101101>"
              amplitude: {real: 0.125, imaginary: 0}
            - basis: "|101110>"
              amplitude: {real: 0.125, imaginary: 0}
            - basis: "|101111>"
              amplitude: {real: 0, imaginary: 0.125}
            - basis: "|110000>"
              amplitude: {real: 0.125, imaginary: 0}
            - basis: "|110001>"
              amplitude: {real: 0, imaginary: 0.125}
            - basis: "|110010>"
              amplitude: {real: 0, imaginary: -0.125}
            - basis: "|110011>"
              amplitude: {real: 0.125, imaginary: 0}
            - basis: "|110100>"
              amplitude: {real: 0, imaginary: -0.125}
            - basis: "|110101>"
              amplitude: {real: -0.125, imaginary: 0}
            - basis: "|110110>"
              amplitude: {real: -0.125, imaginary: 0}
            - basis: "|110111>"
              amplitude: {real: 0, imaginary: 0.125}
            - basis: "|111000>"
              amplitude: {real: 0, imaginary: 0.125}
            - basis: "|111001>"
              amplitude: {real: -0.125, imaginary: 0}
            - basis: "|111010>"
              amplitude: {real: -0.125, imaginary: 0}
            - basis: "|111011>"
              amplitude: {real: 0, imaginary: -0.125}
            - basis: "|111100>"
              amplitude: {real: 0.125, imaginary: 0}
            - basis: "|111101>"
              amplitude: {real: 0, imaginary: -0.125}
            - basis: "|111110>"
              amplitude: {real: 0, imaginary: 0.125}
            - basis: "|111111>"
              amplitude: {real: 0.125, imaginary: 0}
---

# 五つのパウリ積で定める論理 Y 固有状態

入力は $|000000\rangle$。出力は同じ6量子ビット上の純粋状態 $|\psi\rangle$ とする。補助線はない。ket およびパウリ列では左端を $q_0$、右端を $q_5$ とし、線番号 $j$ の基底ビットの重みは $2^{5-j}$ とする。$I$ を恒等、$Y=iXZ$ とし、パウリ列の前の符号はテンソル積全体に掛ける。

次の5個の演算子を符号の生成元とし、$S_j|\psi\rangle=|\psi\rangle$ をすべての行に要求する。

| $j$ | $S_j$ |
|---|---|
| 1 | `−XIXIZZ` |
| 2 | `+ZIXIXI` |
| 3 | `+IYZZYZ` |
| 4 | `−IXIXII` |
| 5 | `+ZIIXIX` |

論理軸は $\bar X=$ `+ZZZZZZ`、$\bar Z=$ `+IZXZIZ` とする。$\bar Y=i\bar X\bar Z$ の固有値が $+1$ の論理状態を出力せよ。すべての計算基底にわたる複素振幅を、規格化と相対位相を含めて指定どおりにする。全体位相は任意とする。

使えるゲートは `H(target)`、`S(target)`、`CNOT(control, target)`。

提出はトップレベルのキーを `operations` だけとする JSON とし、配列の各項目に1操作を実行順に記す。
