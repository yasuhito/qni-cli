---
id: timelimit-pilot/reversible/restore-work/02
title: 整数平均の最近接丸め
qubits: 7
available_gates:
  - X(target)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
allowed_commands:
  - qni add
grading_cases:
  - id: input-0000000
    setup_commands:
      - "qni state set '1|0000000>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0000000>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0001000
    setup_commands:
      - "qni state set '1|0001000>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0001000>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0010000
    setup_commands:
      - "qni state set '1|0010000>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0010010>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0011000
    setup_commands:
      - "qni state set '1|0011000>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0011100>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0100000
    setup_commands:
      - "qni state set '1|0100000>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0100000>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0101000
    setup_commands:
      - "qni state set '1|0101000>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0101010>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0110000
    setup_commands:
      - "qni state set '1|0110000>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0110100>", amplitude: {real: 1, imaginary: 0}}
  - id: input-0111000
    setup_commands:
      - "qni state set '1|0111000>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|0111100>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1000000
    setup_commands:
      - "qni state set '1|1000000>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1000010>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1001000
    setup_commands:
      - "qni state set '1|1001000>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1001100>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1010000
    setup_commands:
      - "qni state set '1|1010000>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1010100>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1011000
    setup_commands:
      - "qni state set '1|1011000>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1011100>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1100000
    setup_commands:
      - "qni state set '1|1100000>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1100100>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1101000
    setup_commands:
      - "qni state set '1|1101000>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1101100>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1110000
    setup_commands:
      - "qni state set '1|1110000>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1110100>", amplitude: {real: 1, imaginary: 0}}
  - id: input-1111000
    setup_commands:
      - "qni state set '1|1111000>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - {basis: "|1111110>", amplitude: {real: 1, imaginary: 0}}
---

# 整数平均の最近接丸め

ket を左から `|a1 a0 b1 b0 r1 r0 w>` と書き、対応する7本の量子ビットを左端の `q0` から `q6` まで順に割り当てます。各2ビットレジスタの重みは左から 2、1 です。`a = 2a1 + a0` と `b = 2b1 + b0` は入力整数、`r = 2r1 + r0` は結果、`w` は1ビットの作業線です。

`a, b` はそれぞれ 0 以上 3 以下の任意の整数です。`r1, r0, w` はすべて0から始めます。平均 `(a + b)/2` に最も近い整数を `r` に書き込んでください。距離が等しい2整数の間では偶数を選びます。たとえば 0.5、1.5、2.5 はそれぞれ 0、2、2 に写ります。

計算後も両方の入力整数を保持し、作業線 `w` を0に戻してください。指定された初期化を満たすすべての基底入力を、振幅 `+1` で対応する基底出力に写します。定義域はこれらの入力が張る部分空間で、重ね合わせでも相対位相を保ち、全体位相を固定します。

回路 JSON の `operations` に並べられるゲートは `X(target)`、`CNOT(control, target)`、`Toffoli(control1, control2, target)` の3種類です。操作は配列の先頭から適用し、制御付きゲートは全制御が1のときに対象を反転します。
