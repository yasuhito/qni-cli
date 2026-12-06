---
id: confirmatory-authored/superposition/012
title: ラベルに応じて一角を除く重ね合わせ
qubits: 3
available_gates:
  - Ry(angle, target)
  - X(target)
  - CH(control, target)
  - CNOT(control, target)
  - Z(target)
allowed_commands:
  - qni add
grading_cases:
  - id: label-zero
    setup_commands:
      - "qni state set '1.0|000>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: true
          expected:
            - basis: "|000>"
              amplitude: {real: 0.5773502691896258, imaginary: 0.0}
            - basis: "|001>"
              amplitude: {real: 0.5773502691896258, imaginary: 0.0}
            - basis: "|010>"
              amplitude: {real: 0.5773502691896258, imaginary: 0.0}
  - id: label-one
    setup_commands:
      - "qni state set '1.0|100>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: true
          expected:
            - basis: "|101>"
              amplitude: {real: 0.5773502691896258, imaginary: 0.0}
            - basis: "|110>"
              amplitude: {real: 0.5773502691896258, imaginary: 0.0}
            - basis: "|111>"
              amplitude: {real: 0.5773502691896258, imaginary: 0.0}
  - id: relative-imaginary
    setup_commands:
      - "qni state set '0.7071067811865475|000> + 0.7071067811865475i|100>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: true
          expected:
            - basis: "|000>"
              amplitude: {real: 0.408248290463863, imaginary: 0.0}
            - basis: "|001>"
              amplitude: {real: 0.408248290463863, imaginary: 0.0}
            - basis: "|010>"
              amplitude: {real: 0.408248290463863, imaginary: 0.0}
            - basis: "|101>"
              amplitude: {real: 0.0, imaginary: 0.408248290463863}
            - basis: "|110>"
              amplitude: {real: 0.0, imaginary: 0.408248290463863}
            - basis: "|111>"
              amplitude: {real: 0.0, imaginary: 0.408248290463863}
---

# ラベルに応じて一角を除く重ね合わせ

先頭がラベル `b`、末尾2ビットが正方形の角のアドレスである。入力は末尾が `00` の部分空間、すなわち `α|000> + β|100>`（`|α|² + |β|² = 1`）とする。

各ラベルを保持し、そのラベルで禁止された角を除いて、残り3つの角を正の係数 `1/√3` で重ね合わせる。禁止アドレスは `b = 0` なら `11`、`b = 1` なら `00`。両ラベルが入力に含まれる場合は、出力の対応する枝にそれぞれ `α` と `β` を掛ける。禁止角の振幅は 0 とする。同じ回路を入力部分空間全体に使用する。

基底 ket は左から `q0`、…、`q2` の順。補助量子ビットは使わない。入力に依存しない一つの全体位相を許容する。
使用できるゲートは `Ry`、`X`、`CH`、`CNOT`、`Z`。
回路は、配列順で適用する操作を `operations` に並べた JSON で提出する。
