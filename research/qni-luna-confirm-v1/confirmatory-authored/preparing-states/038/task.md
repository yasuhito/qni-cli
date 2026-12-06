---
id: confirmatory-authored/preparing-states/038
title: "並びの異なる二つの非直交な記録"
qubits: 3
available_gates:
  - Ry(angle, target)
  - Phase(angle, target)
  - H(target)
  - S(target)
  - CSWAP(control, target1, target2)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|000>"
          amplitude: {real: 0.5477225575051661, imaginary: 0}
        - basis: "|001>"
          amplitude: {real: 0, imaginary: 0.5477225575051661}
        - basis: "|010>"
          amplitude: {real: 0.3162277660168379, imaginary: 0}
        - basis: "|011>"
          amplitude: {real: 0, imaginary: 0.3162277660168379}
        - basis: "|100>"
          amplitude: {real: 0, imaginary: -0.27386127875258304}
        - basis: "|101>"
          amplitude: {real: 0, imaginary: -0.15811388300841894}
        - basis: "|110>"
          amplitude: {real: 0.27386127875258304, imaginary: 0}
        - basis: "|111>"
          amplitude: {real: 0.15811388300841894, imaginary: 0}
---

# 並びの異なる二つの非直交な記録

入力を `|000>` とします。ket の桁は左から q0、q1、q2 です。フラグ q0 と、順序を持つ二つの記録 q1、q2 を用います。記録用の一線状態は `u=(√3|0>+|1>)/2` と `v=(|0>+i|1>)/√2` です。

q0 が 0 の枝には `u⊗v`、q0 が 1 の枝には `v⊗u` を、いずれも q1、q2 の順に置きます。二つの枝の振幅は順に `2/√5` と `−i/√5` です。その重ね合わせを準備し、枝をまたぐ相対位相を保ってください。共通の全体位相は許します。

許可ゲートは `Ry`、`Phase`、`H`、`S`、`CSWAP` です。 JSON の `operations` に実行順に記述してください。測定、リセット、追加の量子ビットは使えません。
