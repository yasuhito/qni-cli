---
id: confirmatory-authored/preparing-states/047
title: 二つの励起を軌道の小行列式で準備する
qubits: 5
available_gates:
  - X(target)
  - CNOT(control, target)
  - CRy(angle, control, target)
  - S(target)
  - Phase(angle, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|00101>"
          amplitude: {real: 0.125, imaginary: -0.12499999999999997}
        - basis: "|00110>"
          amplitude: {real: 0.17677669529663687, imaginary: 0}
        - basis: "|01001>"
          amplitude: {real: 0.125, imaginary: -0.12499999999999997}
        - basis: "|01010>"
          amplitude: {real: 0.17677669529663687, imaginary: 0}
        - basis: "|01100>"
          amplitude: {real: 0.35355339059327373, imaginary: 0}
        - basis: "|10001>"
          amplitude: {real: 0.17677669529663684, imaginary: 0.17677669529663687}
        - basis: "|10010>"
          amplitude: {real: 0, imaginary: 0.24999999999999994}
        - basis: "|10100>"
          amplitude: {real: 0, imaginary: 0.74999999999999989}
        - basis: "|11000>"
          amplitude: {real: 0, imaginary: 0.25}
---

# 二つの励起を軌道の小行列式で準備する

`|00000>` から、5 本に二つの励起を配置した状態を準備する。\(|j,k\rangle\) は `qj` と `qk` が 1 である計算基底ケットを表す。\(h=1/\sqrt 2\) とおき、0 番から 4 番までの成分を並べた二つのベクトルを

\[
u=(ih,\,1/2,\,1/2,\,0,\,0),\qquad
v=(-i/2,\,0,\,h,\,h/2,\,(h/2)e^{-i\pi/4})
\]

とする。各 \(0\le j<k\le4\) のケット \(|j,k\rangle\) の振幅は \(u_jv_k-u_kv_j\) とする。他の基底ケットの振幅は 0。ベクトル \(u,v\) は正規直交しているので、指定の振幅をそのまま用いる。

ケットのビット順は左から `q0` 〜 `q4`。補助ビットは使わない。全体位相は任意で、各成分の相対位相は指定どおりにする。使用できるゲートは `X`、`CNOT`、`CRy`、`S`、`Phase`。
