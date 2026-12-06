---
id: confirmatory-authored/preparing-states/052
title: 回転の固有位相を奇パリティに写す
qubits: 3
available_gates:
  - H(target)
  - Ry(angle, target)
  - CNOT(control, target)
  - CRx(angle, control, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|000>"
          amplitude: {real: 0.61237243569579447, imaginary: 0}
        - basis: "|010>"
          amplitude: {real: 0.17677669529663692, imaginary: 0.30618621784789724}
        - basis: "|100>"
          amplitude: {real: 0.30618621784789729, imaginary: 0.53033008588991049}
        - basis: "|110>"
          amplitude: {real: 0.35355339059327373, imaginary: 0}
---

# 回転の固有位相を奇パリティに写す

`|000>` から始める。データ `q0,q1` に、二つのビットが異なる成分にだけ \(e^{i\pi/3}\) が掛かった次の状態を準備する。

\[
\frac{\sqrt3|00\rangle+e^{i\pi/3}|01\rangle
+\sqrt3e^{i\pi/3}|10\rangle+|11\rangle}{\sqrt8}.
\]

このデータ状態と、初期状態に戻った補助ビットとの積を出力する。

ケットのビット順は左から `q0` 〜 `q2`。`q2` は補助ビットで、初期状態も返却状態も `|0>`。全体位相は任意で、各成分の相対位相は指定どおりにする。使用できるゲートは `H`、`Ry`、`CNOT`、`CRx`。
