---
id: timelimit-pilot/reversible/restore-work/03
title: 許可信号付きの範囲内巡回更新
qubits: 5
available_gates:
  - X(target)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
allowed_commands:
  - qni add
grading_cases:
  - id: input-00000
    setup_commands:
      - "qni state set '1|00000>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|00000>", amplitude: {real: 1, imaginary: 0}}
  - id: input-00010
    setup_commands:
      - "qni state set '1|00010>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|00010>", amplitude: {real: 1, imaginary: 0}}
  - id: input-00100
    setup_commands:
      - "qni state set '1|00100>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|00100>", amplitude: {real: 1, imaginary: 0}}
  - id: input-00110
    setup_commands:
      - "qni state set '1|00110>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|00110>", amplitude: {real: 1, imaginary: 0}}
  - id: input-01000
    setup_commands:
      - "qni state set '1|01000>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|01000>", amplitude: {real: 1, imaginary: 0}}
  - id: input-01010
    setup_commands:
      - "qni state set '1|01010>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|01010>", amplitude: {real: 1, imaginary: 0}}
  - id: input-01100
    setup_commands:
      - "qni state set '1|01100>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|01100>", amplitude: {real: 1, imaginary: 0}}
  - id: input-01110
    setup_commands:
      - "qni state set '1|01110>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|01110>", amplitude: {real: 1, imaginary: 0}}
  - id: input-10000
    setup_commands:
      - "qni state set '1|10000>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|10000>", amplitude: {real: 1, imaginary: 0}}
  - id: input-10010
    setup_commands:
      - "qni state set '1|10010>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|10010>", amplitude: {real: 1, imaginary: 0}}
  - id: input-10100
    setup_commands:
      - "qni state set '1|10100>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|10110>", amplitude: {real: 1, imaginary: 0}}
  - id: input-10110
    setup_commands:
      - "qni state set '1|10110>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|11000>", amplitude: {real: 1, imaginary: 0}}
  - id: input-11000
    setup_commands:
      - "qni state set '1|11000>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|11010>", amplitude: {real: 1, imaginary: 0}}
  - id: input-11010
    setup_commands:
      - "qni state set '1|11010>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|11100>", amplitude: {real: 1, imaginary: 0}}
  - id: input-11100
    setup_commands:
      - "qni state set '1|11100>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|10100>", amplitude: {real: 1, imaginary: 0}}
  - id: input-11110
    setup_commands:
      - "qni state set '1|11110>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|11110>", amplitude: {real: 1, imaginary: 0}}
---

# 許可信号付きの範囲内巡回更新

5本の量子ビットを左から `q0, q1, q2, q3, q4` の順に並べ、ket を `|e z2 z1 z0 w>` とします。`e` は1ビットの許可信号です。3ビットの出力レジスタには更新前の値 `z = 4z2 + 2z1 + z0` が入っており、その重みは左から 4、2、1 です。末尾の `w` は0で初期化する1ビットの作業線です。

更新前の `z` は 0 から 7 のいずれでも構いません。`e = 1` のとき、`z` が 2 から 5 なら1を加え、`z = 6` なら2へ戻してください。`e = 1` でも `z` が 0、1、7 のときは、出力レジスタの値を保持します。`e = 0` なら、どの `z` でも出力レジスタの値を保持します。

許可信号 `e` を保持し、作業線 `w` を0に返してください。全16通りの `(e,z)` を基底入力として、指定の出力 ket に振幅 `+1` で写します。重ね合わせではこの写像の線形拡張を実装し、全体位相を固定します。

使用できるゲートは `X(target)`、`CNOT(control, target)`、`Toffoli(control1, control2, target)` です。全制御が1のときに対象を反転します。回路 JSON には `operations` 配列を置き、その順に操作を記述してください。
