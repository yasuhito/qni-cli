---
id: confirmatory-authored/superposition/018
title: 同時点灯と同時消灯を区別する重ね合わせ
qubits: 4
available_gates:
  - H(target)
  - X(target)
  - Toffoli(control1, control2, target)
  - Z(target)
  - S(target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|0001>"
          amplitude: {real: 0.0, imaginary: 0.5}
        - basis: "|0100>"
          amplitude: {real: 0.5, imaginary: 0.0}
        - basis: "|1000>"
          amplitude: {real: 0.5, imaginary: 0.0}
        - basis: "|1110>"
          amplitude: {real: -0.5, imaginary: 0.0}
---

# 同時点灯と同時消灯を区別する重ね合わせ

入力は `|0000>`。二つのスイッチ `a,b` の組み合わせを先頭2線に等重みで持たせ、3本目に「両方オン」、4本目に「両方オフ」の指示ビットを持たせる。1 をオン、0 をオフとする。

各組み合わせの振幅は、両方オンなら `-1/2`、両方オフなら `i/2`、片方だけがオンなら `+1/2` とする。指示ビットの値が規則と食い違う基底状態の振幅は 0 とする。指示ビットは出力の一部とする。

基底 ket は左から `q0`、…、`q3` の順。補助量子ビットは使わない。出力全体に共通する位相を許容する。
使用できるゲートは `H`、`X`、`Toffoli`、`Z`、`S`。
回路は、配列順で適用する操作を `operations` に並べた JSON で提出する。
