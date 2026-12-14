---
id: harder-pilot/states/sign-phase/02
title: グレイ符号と二つの複素係数
qubits: 4
available_gates:
  - H(target)
  - X(target)
  - CNOT(control, target)
  - SWAP(target1, target2)
  - Rz(angle, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: false
      expected:
        - basis: "|0010>"
          amplitude: {real: 0.282842712474619, imaginary: 0.21213203435596423}
        - basis: "|0011>"
          amplitude: {real: 0.13598207330510528, imaginary: 0.3263569759322527}
        - basis: "|0100>"
          amplitude: {real: 0.13598207330510528, imaginary: 0.3263569759322527}
        - basis: "|0101>"
          amplitude: {real: 0.282842712474619, imaginary: 0.21213203435596423}
        - basis: "|1010>"
          amplitude: {real: 0.13598207330510528, imaginary: 0.3263569759322527}
        - basis: "|1011>"
          amplitude: {real: 0.282842712474619, imaginary: 0.21213203435596423}
        - basis: "|1100>"
          amplitude: {real: 0.282842712474619, imaginary: 0.21213203435596423}
        - basis: "|1101>"
          amplitude: {real: 0.13598207330510528, imaginary: 0.3263569759322527}
---

# グレイ符号と二つの複素係数

初期状態は `|0000>` とする。量子ビットは0始まりで、ket は左から `q0, q1, q2, q3` の順とする。4ビット全体を整数として読む場合の重みは左から `8, 4, 2, 1`。使用する量子ビットはこの4個とする。

整数 $n$ を0から7まで動かし、3ビットのグレイ符号 $g=n\mathbin{\oplus}\lfloor n/2\rfloor$ を求める。ここで $\oplus$ はビットごとの排他的論理和とする。$g=4g_2+2g_1+g_0$ と書き、対応する ket の左からのビットを $g_1,g_2,1-g_2,g_0$ とする。$g$ のレジスタは q1、q0、q3 の順で重みは $4,2,1$。

対応する ket の振幅は、$n$ が偶数のとき $(4+3i)/(5\sqrt{8})$、奇数のとき $(5+12i)/(13\sqrt{8})$ とする。この状態を準備せよ。回転の規約は $R_z(\theta)|b\rangle=e^{i(2b-1)\theta/2}|b\rangle$。

指定した台集合の外の振幅は0とする。全体位相も振幅の指定に含める。台集合外を含む全成分について、出力振幅と照合に用いる目標振幅の実部同士の絶対差と虚部同士の絶対差が、それぞれ `1e-9` 以下であることを求める。

使用できるゲートは `H`、`X`、`CNOT`、`SWAP`、`Rz`。測定やリセットは使わず、中立回路 JSON で提出する。
