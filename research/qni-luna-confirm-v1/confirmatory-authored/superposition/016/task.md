---
id: confirmatory-authored/superposition/016
title: 二つの経路の和と差
qubits: 3
available_gates:
  - H(target)
  - CZ(control, target)
  - ControlledPhase(angle, control, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|000>"
          amplitude: {real: 0.5, imaginary: 0.0}
        - basis: "|001>"
          amplitude: {real: 0.25, imaginary: 0.25}
        - basis: "|011>"
          amplitude: {real: 0.25, imaginary: -0.25}
        - basis: "|101>"
          amplitude: {real: 0.25, imaginary: -0.25}
        - basis: "|110>"
          amplitude: {real: 0.5, imaginary: 0.0}
        - basis: "|111>"
          amplitude: {real: 0.25, imaginary: 0.25}
---

# 二つの経路の和と差

入力は `|000>`。末尾の2ビット `b,c` をアドレスとし、各アドレスに経路 A の係数 1 と経路 B の係数 `(-1)^b i^c` を対応させる。

出力では二つの経路を合流させ、先頭ビット `a` が 0 の成分に和、1 の成分に「A − B」の差を割り当てる。すなわち `|a b c>` の振幅は `[1 + (-1)^(a+b) i^c]/4`。和または差が 0 なら対応する基底状態の振幅は 0 とする。

基底 ket は左から `q0`、…、`q2` の順。補助量子ビットは使わない。出力全体に共通する位相を許容する。
使用できるゲートは `H`、`CZ`、`ControlledPhase`。
回路は、配列順で適用する操作を `operations` に並べた JSON で提出する。
