---
id: confirmatory-authored/preparing-states/015
title: 条件ごとの振幅を持つ四量子ビット状態
qubits: 4
available_gates:
  - Ry(angle, target)
  - CNOT(control, target)
  - Phase(angle, target)
  - ControlledPhase(angle, control, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|0000>"
          amplitude: {real: 0.701930873679405, imaginary: 0}
        - basis: "|0001>"
          amplitude: {real: 0.09241095265359651, imaginary: 0}
        - basis: "|0010>"
          amplitude: {real: 0.0821445712417791, imaginary: 0.14227857095672264}
        - basis: "|0011>"
          amplitude: {real: 0.047426190318907546, imaginary: 0.08214457124177905}
        - basis: "|0100>"
          amplitude: {real: 0.07072828109921225, imaginary: 0}
        - basis: "|0101>"
          amplitude: {real: 0, imaginary: 0.17075317547305482}
        - basis: "|0110>"
          amplitude: {real: 0.0851584947499055, imaginary: 0.1474988396029238}
        - basis: "|0111>"
          amplitude: {real: -0.14749883960292373, imaginary: 0.08515849474990553}
        - basis: "|1000>"
          amplitude: {real: 0.02228776180398018, imaginary: 0.022287761803980177}
        - basis: "|1001>"
          amplitude: {real: 0.2394155492356372, imaginary: 0}
        - basis: "|1010>"
          amplitude: {real: -0.0463238096810924, imaginary: 0.17288281132998812}
        - basis: "|1011>"
          amplitude: {real: 0.02397896837434253, imaginary: 0.04153279153744851}
        - basis: "|1100>"
          amplitude: {real: 0.04824241014342648, imaginary: 0.04824241014342647}
        - basis: "|1101>"
          amplitude: {real: 0, imaginary: 0.11816928881346227}
        - basis: "|1110>"
          amplitude: {real: -0.10456453796722585, imaginary: 0.3902401683636524}
        - basis: "|1111>"
          amplitude: {real: -0.2684721848584006, imaginary: 0.1550024881979247}
---

# 条件ごとの振幅を持つ四量子ビット状態

基底 `|x0 x1 x2 x3>` の振幅を、四つの実因子と一つの位相因子の積で定義する。
第 j 因子は xj=0 なら cos(θj/2)、xj=1 なら sin(θj/2)。
θj は xj より左のビット列を使い、次の表から選ぶ。表の数は角度の π/12 単位で、各行は左のビット列の辞書順（0 が先）に対応する。

| j | 左のビット列 | θj の表 |
|---|---|---|
| 0 | 空列 | 5 |
| 1 | 0, 1 | 3, 8 |
| 2 | 00, 01, 10, 11 | 2, 7, 5, 10 |
| 3 | 000, 001, 010, 011, 100, 101, 110, 111 | 1, 4, 9, 6, 11, 2, 8, 5 |

位相因子は `e^(iπ [x0/4 + x2/3 + x1·x3/2 − x0·x3/4])`。
この規則で定まる16個の複素振幅を持つ状態を準備する。

入力は `|0000>`。計算基底 ket の量子ビット順は左から q0、q1、q2、q3。補助量子ビットは使用しない。
使用できるゲートは `Ry`、`CNOT`、`Phase`、`ControlledPhase`。一つの共通の全体位相は任意とし、各項の相対位相を保つ。
