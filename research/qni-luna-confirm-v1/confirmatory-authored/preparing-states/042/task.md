---
id: confirmatory-authored/preparing-states/042
title: 隣接する二辺に符号を持つ状態
qubits: 3
available_gates:
  - Ry(angle, target)
  - H(target)
  - CZ(control, target)
  - T(target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|000>"
          amplitude: {real: 0.22360679774997896, imaginary: 0}
        - basis: "|001>"
          amplitude: {real: 0.15811388300841897, imaginary: 0.15811388300841894}
        - basis: "|010>"
          amplitude: {real: 0.22360679774997896, imaginary: 0}
        - basis: "|011>"
          amplitude: {real: -0.15811388300841897, imaginary: -0.15811388300841894}
        - basis: "|100>"
          amplitude: {real: 0.44721359549995793, imaginary: 0}
        - basis: "|101>"
          amplitude: {real: 0.31622776601683794, imaginary: 0.31622776601683789}
        - basis: "|110>"
          amplitude: {real: -0.44721359549995793, imaginary: 0}
        - basis: "|111>"
          amplitude: {real: 0.31622776601683794, imaginary: 0.31622776601683789}
---

# 隣接する二辺に符号を持つ状態

`|000>` から、すべての基底ケット \(|abc\rangle\) に次の振幅を持つ状態を準備する。

\[
\langle abc|\psi\rangle = \frac{2^a}{\sqrt{20}}\,(-1)^{ab+bc}\,e^{i\pi c/4},
\qquad a,b,c\in\{0,1\}.
\]

隣接する 2 組のそれぞれについて、両端が 1 なら符号を反転する。両方が該当する場合、符号は元に戻る。

ケットのビット順は左から `q0` 〜 `q2`。補助ビットは使わない。全体位相は任意で、各成分の相対位相は指定どおりにする。使用できるゲートは `Ry`、`H`、`CZ`、`T`。
