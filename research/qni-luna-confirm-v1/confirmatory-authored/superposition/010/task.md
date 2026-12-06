---
id: confirmatory-authored/superposition/010
title: 稼働フラグと二つの出力口
qubits: 3
available_gates:
  - Ry(angle, target)
  - CH(control, target)
  - CNOT(control, target)
  - S(target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|000>"
          amplitude: {real: 0.5773502691896258, imaginary: 0.0}
        - basis: "|101>"
          amplitude: {real: 0.0, imaginary: 0.5773502691896258}
        - basis: "|110>"
          amplitude: {real: 0.5773502691896258, imaginary: 0.0}
---

# 稼働フラグと二つの出力口

`|000>` から、装置が停止している場合と、稼働して左右いずれか一方の出力口を開く場合を重ね合わせる。先頭ビットは稼働フラグで、後ろ二つのビットは左口、右口の開閉を表す。停止時は両口を閉じ、稼働時は一方だけを開く。

3通りの振幅の絶対値をすべて `1/√3` とする。停止と左口の振幅に位相 1、右口の振幅に位相 `i` を付ける。他の基底状態に振幅を持たせない。

基底 ket は左から `q0`、…、`q2` の順。補助量子ビットは使わない。出力全体に共通する位相を許容する。
使用できるゲートは `Ry`、`CH`、`CNOT`、`S`。
回路は、配列順で適用する操作を `operations` に並べた JSON で提出する。
