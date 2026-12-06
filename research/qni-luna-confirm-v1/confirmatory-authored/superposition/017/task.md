---
id: confirmatory-authored/superposition/017
title: 1の個数が奇数の三ビット列
qubits: 3
available_gates:
  - H(target)
  - X(target)
  - CNOT(control, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|001>"
          amplitude: {real: 0.5, imaginary: 0.0}
        - basis: "|010>"
          amplitude: {real: 0.5, imaginary: 0.0}
        - basis: "|100>"
          amplitude: {real: 0.5, imaginary: 0.0}
        - basis: "|111>"
          amplitude: {real: 0.5, imaginary: 0.0}
---

# 1の個数が奇数の三ビット列

3ビット列のうち、1 の個数が奇数である列だけを `|000>` から準備せよ。1 が一つだけの3通りと、三つすべてが 1 の1通りに、同じ正の振幅 `1/2` を持たせる。偶数個の 1 を持つ列の振幅は 0 とする。

基底 ket は左から `q0`、…、`q2` の順。補助量子ビットは使わない。出力全体に共通する位相を許容する。
使用できるゲートは `H`、`X`、`CNOT`。
回路は、配列順で適用する操作を `operations` に並べた JSON で提出する。
