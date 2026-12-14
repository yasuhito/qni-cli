---
id: harder-pilot/states/sign-phase/03
title: 二つのレジスタを結ぶフーリエ位相
qubits: 4
available_gates:
  - H(target)
  - X(target)
  - CNOT(control, target)
  - Phase(angle, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|0001>"
          amplitude: {real: 0.10925400611220527, imaginary: 0.33624925598197863}
        - basis: "|0011>"
          amplitude: {real: -0.2860307014088422, imaginary: -0.20781346888872665}
        - basis: "|0100>"
          amplitude: {real: -0.28603070140884207, imaginary: 0.20781346888872673}
        - basis: "|0110>"
          amplitude: {real: 0.10925400611220537, imaginary: 0.33624925598197863}
        - basis: "|1001>"
          amplitude: {real: -0.28603070140884207, imaginary: 0.20781346888872673}
        - basis: "|1011>"
          amplitude: {real: 0.10925400611220519, imaginary: -0.33624925598197863}
        - basis: "|1100>"
          amplitude: {real: 0.10925400611220519, imaginary: -0.33624925598197863}
        - basis: "|1110>"
          amplitude: {real: -0.28603070140884224, imaginary: -0.2078134688887266}
---

# 二つのレジスタを結ぶフーリエ位相

初期状態は `|0000>` とする。量子ビットは0始まりで、ket は左から `q0, q1, q2, q3` の順とする。4ビット全体を整数として読む場合の重みは左から `8, 4, 2, 1`。使用する量子ビットはこの4個とする。

二つの整数レジスタを、$x=2q_2+q_0$ および $y=2q_1+q_3$ とする。ここで式中の $q_j$ は ket 上のビット値を表す。$x\in\{0,1,2,3\}$、$y\in\{1,2\}$ を満たすすべての ket に振幅

$$
\frac{1}{\sqrt{8}}\exp\left(\frac{2\pi i}{5}(x+1)y\right)
$$

を持つ状態を準備せよ。`Phase` は標的のビットが1の成分へ $e^{i\theta}$ を掛ける。

指定した台集合の外の振幅は0とする。全成分に共通する全体位相を一つだけ許容する。振幅の照合許容誤差は `1e-9`。

使用できるゲートは `H`、`X`、`CNOT`、`Phase`。測定やリセットは使わず、中立回路 JSON で提出する。
