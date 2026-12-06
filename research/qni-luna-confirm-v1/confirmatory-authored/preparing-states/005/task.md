---
id: confirmatory-authored/preparing-states/005
title: 絶対位相を指定した負の重ね合わせ
qubits: 2
available_gates:
  - X(target)
  - Y(target)
  - H(target)
  - Z(target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: false
      expected:
        - basis: "|10>"
          amplitude: {real: 0, imaginary: 0.7071067811865475}
        - basis: "|11>"
          amplitude: {real: 0, imaginary: -0.7071067811865475}
---

# 絶対位相を指定した負の重ね合わせ

q0 を 1 に固定し、q1 の二成分には逆の虚数係数を持たせる。準備する状態は `i (|10> − |11>)/√2`。

入力は `|00>`。計算基底 ket の量子ビット順は左から q0、q1。補助量子ビットは使用しない。
使用できるゲートは `X`、`Y`、`H`、`Z`。全体位相も式のとおりに合わせる。
