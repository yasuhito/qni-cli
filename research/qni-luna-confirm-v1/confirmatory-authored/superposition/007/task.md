---
id: confirmatory-authored/superposition/007
title: 四頂点グラフのカットの重ね合わせ
qubits: 7
available_gates:
  - H(target)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
  - S(target)
  - Z(target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|0000000>"
          amplitude: {real: 0.35355339059327373, imaginary: 0.0}
        - basis: "|0010110>"
          amplitude: {real: 0.35355339059327373, imaginary: 0.0}
        - basis: "|0101010>"
          amplitude: {real: 0.0, imaginary: 0.35355339059327373}
        - basis: "|0111100>"
          amplitude: {real: 0.0, imaginary: 0.35355339059327373}
        - basis: "|1001100>"
          amplitude: {real: 0.0, imaginary: 0.35355339059327373}
        - basis: "|1011010>"
          amplitude: {real: -0.0, imaginary: -0.35355339059327373}
        - basis: "|1100110>"
          amplitude: {real: -0.35355339059327373, imaginary: -0.0}
        - basis: "|1110000>"
          amplitude: {real: 0.35355339059327373, imaginary: 0.0}
---

# 四頂点グラフのカットの重ね合わせ

頂点 `0,1,2,3` の完全グラフを考える。頂点 0 を片側に固定し、残る3頂点をどちら側に置くかの全8通りを重ね合わせる。
データ線 `q0,…,q5` は順に辺 `01,02,03,12,13,23` を表す。辺 `uv` が異なる側の頂点を結ぶときだけ、そのビット `e_uv` を 1 にする。

入力は `|0000000>`。各配置が与えるカットに振幅 `i^(e_12) · (-1)^(e_01 e_23) / √8` を付ける。ここで `i² = -1`。対応する8個の基底状態以外の振幅は 0 とする。

基底 ket は左から `q0`、…、`q6` の順。補助線 `q6` は入力時も出力時も `|0>` とする。出力全体に共通する位相を許容する。
使用できるゲートは `H`、`CNOT`、`Toffoli`、`S`、`Z`。
回路は、配列順で適用する操作を `operations` に並べた JSON で提出する。
