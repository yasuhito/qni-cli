---
id: confirmatory-authored/preparing-states/054
title: 複素係数行列から二量子ビット状態を作る
qubits: 2
available_gates:
  - Ry(angle, target)
  - CNOT(control, target)
  - H(target)
  - S(target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|00>"
          amplitude: {real: -0.22360679774997896, imaginary: 0}
        - basis: "|01>"
          amplitude: {real: 0, imaginary: 0.67082039324993692}
        - basis: "|10>"
          amplitude: {real: 0.67082039324993692, imaginary: 0}
        - basis: "|11>"
          amplitude: {real: 0, imaginary: -0.22360679774997896}
---

# 複素係数行列から二量子ビット状態を作る

`|00>` を入力とする。下の行列を振幅の表として読み、対応する純粋状態を準備する。行番号 \(a\) は `q0`、列番号 \(b\) は `q1` の値で、\((a,b)\) の要素が \(|ab\rangle\) の振幅である。

\[
A=\frac{1}{2\sqrt5}
\begin{pmatrix}
-1&3i\\
3&-i
\end{pmatrix}.
\]

ケットのビット順は左から `q0` 〜 `q1`。補助ビットは使わない。全体位相は任意で、各成分の相対位相は指定どおりにする。使用できるゲートは `Ry`、`CNOT`、`H`、`S`。
