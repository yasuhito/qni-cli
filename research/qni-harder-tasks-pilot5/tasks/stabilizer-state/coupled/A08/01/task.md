---
id: harder-pilot5/stabilizer-state/coupled/A08/01
title: 辺パリティ符号の論理固有状態
qubits: 7
available_gates:
  - X(target)
  - Z(target)
  - H(target)
  - S(target)
  - CNOT(control, target)
  - CZ(control, target)
allowed_commands:
  - qni add
grading_cases:
  - id: zero-input
    setup_commands:
      - qni state set 1|0000000>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: true
          expected:
            - basis: "|0000111>"
              amplitude: {real: -0.35355339059327373, imaginary: 0}
            - basis: "|0011010>"
              amplitude: {real: -0.35355339059327373, imaginary: 0}
            - basis: "|0101000>"
              amplitude: {real: 0.35355339059327373, imaginary: 0}
            - basis: "|0110101>"
              amplitude: {real: 0.35355339059327373, imaginary: 0}
            - basis: "|1001100>"
              amplitude: {real: 0, imaginary: 0.35355339059327373}
            - basis: "|1010001>"
              amplitude: {real: 0, imaginary: -0.35355339059327373}
            - basis: "|1100011>"
              amplitude: {real: 0, imaginary: -0.35355339059327373}
            - basis: "|1111110>"
              amplitude: {real: 0, imaginary: 0.35355339059327373}
---

# 辺パリティ符号の論理固有状態

7本の辺に1量子ビットずつ置く。辺の両端を次のように定める。

| 線 | q0 | q1 | q2 | q3 | q4 | q5 | q6 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 辺 | AB | BC | CD | DE | AC | BD | AE |

入力は $|0000000\rangle$。ket の左端は q0 で、q0 から q6 の重みは順に $2^6,\ldots,2^0$ とする。全7線を出力し、補助線は使わない。$X_j,Y_j,Z_j$ は q$j$ のパウリ演算子で、$Y=iXZ$ とする。

頂点 $v$ の検査演算子を、そこに接する辺すべての $Z$ の積 $B_v$ と定める。符号空間は次の6行の同時固有空間である。

| 演算子 | 固有値 |
| --- | ---: |
| $B_A$ | $+1$ |
| $B_B$ | $-1$ |
| $B_C$ | $-1$ |
| $B_D$ | $-1$ |
| $X_0 X_1 Y_4 Z_5$ | $+1$ |
| $X_1 X_2 Z_4 X_5 Z_6$ | $-1$ |

出力はこの符号空間で、論理演算子 $X_0 X_1 X_2 X_3 Z_5 Y_6$ の固有値が $-1$ の正規化状態とする。全振幅に共通する位相を一つ許す。

許可ゲートは`X(target)`、`Z(target)`、`H(target)`、`S(target)`、`CNOT(control, target)`、`CZ(control, target)`。提出はトップレベルに `operations` 配列だけを持つ中立回路 JSON とし、配列の各項目を1操作と数える。
