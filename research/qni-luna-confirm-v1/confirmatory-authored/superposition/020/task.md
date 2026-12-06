---
id: confirmatory-authored/superposition/020
title: 一致と不一致で異なる末尾の重ね合わせ
qubits: 3
available_gates:
  - CNOT(control, target)
  - CH(control, target)
  - CZ(control, target)
allowed_commands:
  - qni add
grading_cases:
  - id: input-00
    setup_commands:
      - "qni state set '1.0|000>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|000>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: input-01
    setup_commands:
      - "qni state set '1.0|010>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|010>"
              amplitude: {real: 0.7071067811865475, imaginary: 0.0}
            - basis: "|011>"
              amplitude: {real: 0.7071067811865475, imaginary: 0.0}
  - id: input-10
    setup_commands:
      - "qni state set '1.0|100>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|100>"
              amplitude: {real: 0.7071067811865475, imaginary: 0.0}
            - basis: "|101>"
              amplitude: {real: -0.7071067811865475, imaginary: 0.0}
  - id: input-11
    setup_commands:
      - "qni state set '1.0|110>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|110>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: coherent-input
    setup_commands:
      - "qni state set '0.5|000> + 0.5i|010> + 0.5i|100> + 0.5|110>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|000>"
              amplitude: {real: 0.5, imaginary: 0.0}
            - basis: "|010>"
              amplitude: {real: 0.0, imaginary: 0.35355339059327373}
            - basis: "|011>"
              amplitude: {real: 0.0, imaginary: 0.35355339059327373}
            - basis: "|100>"
              amplitude: {real: 0.0, imaginary: 0.35355339059327373}
            - basis: "|101>"
              amplitude: {real: -0.0, imaginary: -0.35355339059327373}
            - basis: "|110>"
              amplitude: {real: 0.5, imaginary: 0.0}
---

# 一致と不一致で異なる末尾の重ね合わせ

末尾が `0` の任意の3量子ビット状態を入力とする。先頭2ビットのラベル `ab` を保ちながら、末尾を次のように変換せよ。

- `ab = 00` または `11` のとき、末尾は `|0>`。
- `ab = 01` のとき、末尾は `(|0> + |1>)/√2`。
- `ab = 10` のとき、末尾は `(|0> - |1>)/√2`。

複数のラベルが入力に含まれれば、各行の出力を対応する入力係数で重みづけして足し合わせる。入力がどの状態でも同じ回路を使用する。末尾は出力の一部とする。

基底 ket は左から `q0`、…、`q2` の順。補助量子ビットは使わない。全体位相も含めて指定された振幅に一致させる。
使用できるゲートは `CNOT`、`CH`、`CZ`。
回路は、配列順で適用する操作を `operations` に並べた JSON で提出する。
