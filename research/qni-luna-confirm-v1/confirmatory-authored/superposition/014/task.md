---
id: confirmatory-authored/superposition/014
title: 環を一周する隣接対の位相
qubits: 4
available_gates:
  - H(target)
  - X(target)
  - CNOT(control, target)
  - S(target)
  - CZ(control, target)
  - Z(target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|0011>"
          amplitude: {real: -0.5, imaginary: 0.0}
        - basis: "|0110>"
          amplitude: {real: 0.0, imaginary: 0.5}
        - basis: "|1001>"
          amplitude: {real: -0.0, imaginary: -0.5}
        - basis: "|1100>"
          amplitude: {real: 0.5, imaginary: 0.0}
---

# 環を一周する隣接対の位相

4区画を `q0 → q1 → q2 → q3 → q0` の向きに並べる。`|0000>` から、連続する2区画だけが占有された状態を重ね合わせる。区画 `qk` と次の区画 `q((k+1) mod 4)` が占有された状態の振幅は `i^k/2` とし、ほかの状態の振幅を 0 とする。

基底 ket は左から `q0`、…、`q3` の順。補助量子ビットは使わない。出力全体に共通する位相を許容する。
使用できるゲートは `H`、`X`、`CNOT`、`S`、`CZ`、`Z`。
回路は、配列順で適用する操作を `operations` に並べた JSON で提出する。
