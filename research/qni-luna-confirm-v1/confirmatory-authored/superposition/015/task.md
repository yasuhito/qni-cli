---
id: confirmatory-authored/superposition/015
title: 二粒子の等重み配置と鏡映対の符号
qubits: 7
available_gates:
  - X(target)
  - Ry(angle, target)
  - CRy(angle, control, target)
  - CNOT(control, target)
  - MCX(controls, target)
  - CZ(control, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|0000110>"
          amplitude: {real: 0.2581988897471611, imaginary: 0.0}
        - basis: "|0001010>"
          amplitude: {real: 0.2581988897471611, imaginary: 0.0}
        - basis: "|0001100>"
          amplitude: {real: 0.2581988897471611, imaginary: 0.0}
        - basis: "|0010010>"
          amplitude: {real: 0.2581988897471611, imaginary: 0.0}
        - basis: "|0010100>"
          amplitude: {real: 0.2581988897471611, imaginary: 0.0}
        - basis: "|0011000>"
          amplitude: {real: -0.2581988897471611, imaginary: 0.0}
        - basis: "|0100010>"
          amplitude: {real: 0.2581988897471611, imaginary: 0.0}
        - basis: "|0100100>"
          amplitude: {real: -0.2581988897471611, imaginary: 0.0}
        - basis: "|0101000>"
          amplitude: {real: 0.2581988897471611, imaginary: 0.0}
        - basis: "|0110000>"
          amplitude: {real: 0.2581988897471611, imaginary: 0.0}
        - basis: "|1000010>"
          amplitude: {real: -0.2581988897471611, imaginary: 0.0}
        - basis: "|1000100>"
          amplitude: {real: 0.2581988897471611, imaginary: 0.0}
        - basis: "|1001000>"
          amplitude: {real: 0.2581988897471611, imaginary: 0.0}
        - basis: "|1010000>"
          amplitude: {real: 0.2581988897471611, imaginary: 0.0}
        - basis: "|1100000>"
          amplitude: {real: 0.2581988897471611, imaginary: 0.0}
---

# 二粒子の等重み配置と鏡映対の符号

6個の位置を左から 0〜5 とし、データ線 `q0,…,q5` の 1 で粒子の位置を表す。入力は `|0000000>`。異なる2位置 `j<k` を占有する15通りを重ね合わせよ。

左右を反転すると二つの粒子が入れ替わる配置、すなわち `j+k=5` の配置の振幅を `-1/√15` とする。残る12通りの振幅は `+1/√15`。占有数が2以外の成分の振幅は 0 とする。

基底 ket は左から `q0`、…、`q6` の順。補助線 `q6` は `|0>` に初期化し、出力でも `|0>` に戻す。出力全体に共通する位相を許容する。
使用できるゲートは `X`、`Ry`、`CRy`、`CNOT`、`MCX`、`CZ`。
回路は、配列順で適用する操作を `operations` に並べた JSON で提出する。
