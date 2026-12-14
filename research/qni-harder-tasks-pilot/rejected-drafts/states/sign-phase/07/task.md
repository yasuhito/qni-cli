---
id: harder-pilot/states/sign-phase/07
title: 反転付き巡回置換の固有状態
qubits: 4
available_gates:
  - H(target)
  - X(target)
  - CNOT(control, target)
  - SWAP(target1, target2)
  - Toffoli(control1, control2, target)
  - Phase(angle, target)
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
          amplitude: {real: -0.24999999999999994, imaginary: 0.25}
        - basis: "|0011>"
          amplitude: {real: 0, imaginary: -0.35355339059327373}
        - basis: "|0111>"
          amplitude: {real: 0.25000000000000006, imaginary: 0.24999999999999992}
        - basis: "|1000>"
          amplitude: {real: -0.24999999999999992, imaginary: -0.25000000000000006}
        - basis: "|1100>"
          amplitude: {real: 0, imaginary: 0.35355339059327373}
        - basis: "|1110>"
          amplitude: {real: 0.24999999999999964, imaginary: -0.25000000000000033}
        - basis: "|1111>"
          amplitude: {real: -0.35355339059327373, imaginary: 0}
---

# 反転付き巡回置換の固有状態

初期状態は `|0000>` とする。量子ビットは0始まりで、ket は左から `q0, q1, q2, q3` の順とする。4ビット全体を整数として読む場合の重みは左から `8, 4, 2, 1`。使用する量子ビットはこの4個とする。

基底 ket 上の置換 $T$ を、左からのビット列の先頭ビットを末尾へ移し、そのビットを反転する操作として定める。

$$
T|a\,b\,c\,d\rangle = |b\,c\,d\,(1-a)\rangle.
$$

$|0000\rangle$ に $T$ を繰り返し適用して得られる軌道だけを台とする、正規化された固有状態 $|\psi\rangle$ を準備せよ。固有値は次の式で指定する。

$$
T|\psi\rangle=e^{-3\pi i/4}|\psi\rangle.
$$

`Phase` は標的のビットが1の成分へ $e^{i\theta}$ を掛ける。

指定した台集合の外の振幅は0とする。全成分に共通する全体位相を一つだけ許容する。振幅の照合許容誤差は `1e-9`。

使用できるゲートは `H`、`X`、`CNOT`、`SWAP`、`Toffoli`、`Phase`。測定やリセットは使わず、中立回路 JSON で提出する。
