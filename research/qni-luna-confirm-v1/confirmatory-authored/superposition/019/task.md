---
id: confirmatory-authored/superposition/019
title: 九つのマスのうち一つを強める重ね合わせ
qubits: 5
available_gates:
  - X(target)
  - Ry(angle, target)
  - CH(control, target)
  - MCX(controls, target)
  - Z(target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|00000>"
          amplitude: {real: 0.18518518518518517, imaginary: 0.0}
        - basis: "|00010>"
          amplitude: {real: 0.18518518518518517, imaginary: 0.0}
        - basis: "|00100>"
          amplitude: {real: 0.18518518518518517, imaginary: 0.0}
        - basis: "|01000>"
          amplitude: {real: 0.18518518518518517, imaginary: 0.0}
        - basis: "|01010>"
          amplitude: {real: 0.18518518518518517, imaginary: 0.0}
        - basis: "|01100>"
          amplitude: {real: 0.8518518518518519, imaginary: 0.0}
        - basis: "|10000>"
          amplitude: {real: 0.18518518518518517, imaginary: 0.0}
        - basis: "|10010>"
          amplitude: {real: 0.18518518518518517, imaginary: 0.0}
        - basis: "|10100>"
          amplitude: {real: 0.18518518518518517, imaginary: 0.0}
---

# 九つのマスのうち一つを強める重ね合わせ

入力は `|00000>`。4本のデータ線を2本ずつに分け、前半2本を行アドレス、後半2本を列アドレスとする。行と列はいずれも `00,01,10` の3値だけを使う。

行 `01`、列 `10` のマスの振幅を `23/27`、残る8マスの振幅をそれぞれ `5/27` にする。各マスの相対位相は同じとする。行または列のアドレスが `11` の成分は振幅 0 とする。

基底 ket は左から `q0`、…、`q4` の順。補助線 `q4` は `|0>` に初期化し、出力でも `|0>` に戻す。出力全体に共通する位相を許容する。
使用できるゲートは `X`、`Ry`、`CH`、`MCX`、`Z`。
回路は、配列順で適用する操作を `operations` に並べた JSON で提出する。
