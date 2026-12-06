---
id: confirmatory-authored/superposition/008
title: 長さで符号が変わる左詰めの列
qubits: 3
available_gates:
  - H(target)
  - X(target)
  - CH(control, target)
  - CZ(control, target)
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
        - basis: "|100>"
          amplitude: {real: 0.5, imaginary: 0.0}
        - basis: "|110>"
          amplitude: {real: -0.5, imaginary: 0.0}
        - basis: "|111>"
          amplitude: {real: 0.5, imaginary: 0.0}
---

# 長さで符号が変わる左詰めの列

3区画を左から順に埋め、埋まった区画を 1 で表す。空の列から全区画が埋まった列まで、途中に空きのない左詰めの列をすべて等振幅の大きさで重ね合わせよ。長さ 2 の列の振幅は `-1/2`、ほかの長さの振幅は `+1/2` とする。左詰めでない列の振幅は 0 とする。入力は `|000>`。

基底 ket は左から `q0`、…、`q2` の順。補助量子ビットは使わない。出力全体に共通する位相を許容する。
使用できるゲートは `H`、`X`、`CH`、`CZ`。
回路は、配列順で適用する操作を `operations` に並べた JSON で提出する。
