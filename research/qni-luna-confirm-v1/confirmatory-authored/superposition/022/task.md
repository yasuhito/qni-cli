---
id: confirmatory-authored/superposition/022
title: 順序も重ね合わせる二つのブロック
qubits: 5
available_gates:
  - H(target)
  - X(target)
  - Z(target)
  - S(target)
  - CNOT(control, target)
  - CSWAP(control, target1, target2)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|00001>"
          amplitude: {real: 0.5, imaginary: 0.0}
        - basis: "|01101>"
          amplitude: {real: 0.0, imaginary: 0.5}
        - basis: "|10100>"
          amplitude: {real: -0.5, imaginary: 0.0}
        - basis: "|10111>"
          amplitude: {real: -0.0, imaginary: -0.5}
---

# 順序も重ね合わせる二つのブロック

入力は `|00000>`。出力の先頭1ビットを順序ラベル `r`、残りを左ブロック2ビット、右ブロック2ビットとして読む。二つのブロックに `u` と `01` を置き、`u` は `00,11` のいずれかとする。

- `r=0` では左に `u`、右に `01` を置く。`u=00` の振幅は `1/2`、`u=11` の振幅は `i/2`。
- `r=1` では左に `01`、右に `u` を置く。`u=00` の振幅は `-1/2`、`u=11` の振幅は `-i/2`。

この4通り以外は振幅 0 とする。

基底 ket は左から `q0`、…、`q4` の順。補助量子ビットは使わない。出力全体に共通する位相を許容する。
使用できるゲートは `H`、`X`、`Z`、`S`、`CNOT`、`CSWAP`。
回路は、配列順で適用する操作を `operations` に並べた JSON で提出する。
