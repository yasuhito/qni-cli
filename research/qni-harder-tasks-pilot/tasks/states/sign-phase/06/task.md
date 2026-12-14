---
id: harder-pilot/states/sign-phase/06
title: 巡回加算の台と最上位の桁あふれ
qubits: 4
available_gates:
  - H(target)
  - S(target)
  - CNOT(control, target)
  - CZ(control, target)
  - Toffoli(control1, control2, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|0000>"
          amplitude: {real: 0.35355339059327373, imaginary: 0}
        - basis: "|0001>"
          amplitude: {real: 0, imaginary: 0.35355339059327373}
        - basis: "|0011>"
          amplitude: {real: 0.35355339059327373, imaginary: 0}
        - basis: "|0110>"
          amplitude: {real: 0, imaginary: 0.35355339059327373}
        - basis: "|1010>"
          amplitude: {real: 0, imaginary: -0.35355339059327373}
        - basis: "|1100>"
          amplitude: {real: 0.35355339059327373, imaginary: 0}
        - basis: "|1101>"
          amplitude: {real: 0, imaginary: 0.35355339059327373}
        - basis: "|1111>"
          amplitude: {real: 0.35355339059327373, imaginary: 0}
---

# 巡回加算の台と最上位の桁あふれ

初期状態は `|0000>` とする。量子ビットは0始まりで、ket は左から `q0, q1, q2, q3` の順とする。4ビット全体を整数として読む場合の重みは左から `8, 4, 2, 1`。使用する量子ビットはこの4個とする。

二つの2ビットレジスタを $x=2q_0+q_2$ および $y=2q_1+q_3$ とする。$x$ は0から3、増分 $d$ は0または1とする。$y$ が $x+d$ を4で割った余りである ket のみを台とする。条件を満たす $d$ は各 ket で一意に決まる。

4で割る前の和から $w=\lfloor(x+d)/4\rfloor$ を求める。対応する ket の振幅が $i^d(-1)^w/\sqrt{8}$ となる状態を準備せよ。`S` は標的のビットが1の成分へ $i$ を掛ける。

指定した台集合の外の振幅は0とする。全成分に共通する全体位相を一つだけ許容する。振幅の照合許容誤差は `1e-9`。

使用できるゲートは `H`、`S`、`CNOT`、`CZ`、`Toffoli`。測定やリセットは使わず、中立回路 JSON で提出する。
