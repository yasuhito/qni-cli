---
id: harder-pilot/states/sign-phase/01
title: 距離二の層に付く負号
qubits: 4
available_gates:
  - H(target)
  - X(target)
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
        - basis: "|0001>"
          amplitude: {real: -0.35355339059327373, imaginary: 0}
        - basis: "|0010>"
          amplitude: {real: 0.35355339059327373, imaginary: 0}
        - basis: "|0100>"
          amplitude: {real: -0.35355339059327373, imaginary: 0}
        - basis: "|0111>"
          amplitude: {real: 0.35355339059327373, imaginary: 0}
        - basis: "|1000>"
          amplitude: {real: 0.35355339059327373, imaginary: 0}
        - basis: "|1011>"
          amplitude: {real: -0.35355339059327373, imaginary: 0}
        - basis: "|1101>"
          amplitude: {real: 0.35355339059327373, imaginary: 0}
        - basis: "|1110>"
          amplitude: {real: 0.35355339059327373, imaginary: 0}
---

# 距離二の層に付く負号

初期状態は `|0000>` とする。量子ビットは0始まりで、ket は左から `q0, q1, q2, q3` の順とする。4ビット全体を整数として読む場合の重みは左から `8, 4, 2, 1`。使用する量子ビットはこの4個とする。

3ビットの語 `abc` を使う。この論理レジスタの重みは `a, b, c` の順に `4, 2, 1` とする。各語を、左から `a, a⊕b, b⊕c, 1⊕c` を並べた ket に対応させる。記号 `⊕` は排他的論理和を表す。

対応する ket の振幅の絶対値はすべて $1/\sqrt{8}$ とする。語 `abc` と `101` のハミング距離がちょうど2のとき振幅を負にし、それ以外のときは正にする。この状態を準備せよ。

指定した台集合の外の振幅は0とする。全成分に共通する全体位相を一つだけ許容する。振幅の照合許容誤差は `1e-9`。

使用できるゲートは `H`、`X`、`CNOT`、`CZ`、`Toffoli`。測定やリセットは使わず、中立回路 JSON で提出する。
