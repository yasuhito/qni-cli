---
id: confirmatory-authored/superposition/013
title: 中央を固定した四つの基底状態
qubits: 3
available_gates:
  - H(target)
  - X(target)
  - S(target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|010>"
          amplitude: {real: 0.5, imaginary: 0.0}
        - basis: "|011>"
          amplitude: {real: 0.0, imaginary: 0.5}
        - basis: "|110>"
          amplitude: {real: 0.5, imaginary: 0.0}
        - basis: "|111>"
          amplitude: {real: 0.0, imaginary: 0.5}
---

# 中央を固定した四つの基底状態

`|000>` から、中央ビットが 1 である計算基底状態をすべて重ね合わせよ。左のビットはどちらの値でも同じ振幅を持つ。右のビットが 0 の振幅は `1/2`、1 の振幅は `i/2` とし、中央ビットが 0 の振幅はすべて 0 とする。

基底 ket は左から `q0`、…、`q2` の順。補助量子ビットは使わない。出力全体に共通する位相を許容する。
使用できるゲートは `H`、`X`、`S`。
回路は、配列順で適用する操作を `operations` に並べた JSON で提出する。
