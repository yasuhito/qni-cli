---
id: confirmatory-authored/superposition/011
title: 二種類の符号語を同じ重みで重ねる
qubits: 5
available_gates:
  - Ry(angle, target)
  - X(target)
  - H(target)
  - CH(control, target)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
  - S(target)
  - CZ(control, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|00000>"
          amplitude: {real: 0.2886751345948129, imaginary: 0.0}
        - basis: "|00011>"
          amplitude: {real: 0.0, imaginary: 0.2886751345948129}
        - basis: "|00101>"
          amplitude: {real: 0.2886751345948129, imaginary: 0.0}
        - basis: "|00110>"
          amplitude: {real: 0.0, imaginary: 0.2886751345948129}
        - basis: "|01001>"
          amplitude: {real: 0.2886751345948129, imaginary: 0.0}
        - basis: "|01010>"
          amplitude: {real: 0.0, imaginary: 0.2886751345948129}
        - basis: "|01100>"
          amplitude: {real: 0.2886751345948129, imaginary: 0.0}
        - basis: "|01111>"
          amplitude: {real: 0.0, imaginary: 0.2886751345948129}
        - basis: "|10001>"
          amplitude: {real: 0.2886751345948129, imaginary: 0.0}
        - basis: "|10100>"
          amplitude: {real: -0.2886751345948129, imaginary: -0.0}
        - basis: "|11011>"
          amplitude: {real: 0.0, imaginary: 0.2886751345948129}
        - basis: "|11110>"
          amplitude: {real: -0.0, imaginary: -0.2886751345948129}
---

# 二種類の符号語を同じ重みで重ねる

`|00000>` から、先頭のタグ `b` で選んだ4ビットの符号語を重ね合わせる。出力を `|b u v w p>` と書く。記号 `⊕` はビットの排他的論理和を表す。

- `b = 0` では `u,v,w` は自由で、末尾は `p = u ⊕ v ⊕ w`。
- `b = 1` では `u,v` は自由で、残りは `w = u`、`p = 1 ⊕ v`。

両タグを合わせた12語の各振幅は `i^w · (-1)^(b v) / √12` とする。この規則に含まれない語の振幅は 0 とする。

基底 ket は左から `q0`、…、`q4` の順。補助量子ビットは使わない。出力全体に共通する位相を許容する。
使用できるゲートは `Ry`、`X`、`H`、`CH`、`CNOT`、`Toffoli`、`S`、`CZ`。
回路は、配列順で適用する操作を `operations` に並べた JSON で提出する。
