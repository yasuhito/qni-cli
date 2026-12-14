---
id: harder-pilot2/reversible/conditional-uncompute/05
title: 大小を整列し交換履歴を残す
qubits: 6
available_gates:
  - X(target)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
allowed_commands:
  - qni add
grading_cases:
  - id: basis-000000
    setup_commands:
      - "qni state set \"1|000000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|000000>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-000001
    setup_commands:
      - "qni state set \"1|000001>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|000001>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-000100
    setup_commands:
      - "qni state set \"1|000100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|000100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-000101
    setup_commands:
      - "qni state set \"1|000101>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|000101>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-001000
    setup_commands:
      - "qni state set \"1|001000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|001000>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-001001
    setup_commands:
      - "qni state set \"1|001001>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|001001>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-001100
    setup_commands:
      - "qni state set \"1|001100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|001100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-001101
    setup_commands:
      - "qni state set \"1|001101>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|001101>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-010000
    setup_commands:
      - "qni state set \"1|010000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|000110>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-010001
    setup_commands:
      - "qni state set \"1|010001>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|000111>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-010100
    setup_commands:
      - "qni state set \"1|010100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|010100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-010101
    setup_commands:
      - "qni state set \"1|010101>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|010101>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-011000
    setup_commands:
      - "qni state set \"1|011000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|011000>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-011001
    setup_commands:
      - "qni state set \"1|011001>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|011001>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-011100
    setup_commands:
      - "qni state set \"1|011100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|011100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-011101
    setup_commands:
      - "qni state set \"1|011101>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|011101>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-100000
    setup_commands:
      - "qni state set \"1|100000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|001010>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-100001
    setup_commands:
      - "qni state set \"1|100001>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|001011>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-100100
    setup_commands:
      - "qni state set \"1|100100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|011010>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-100101
    setup_commands:
      - "qni state set \"1|100101>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|011011>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-101000
    setup_commands:
      - "qni state set \"1|101000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|101000>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-101001
    setup_commands:
      - "qni state set \"1|101001>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|101001>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-101100
    setup_commands:
      - "qni state set \"1|101100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|101100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-101101
    setup_commands:
      - "qni state set \"1|101101>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|101101>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-110000
    setup_commands:
      - "qni state set \"1|110000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|001110>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-110001
    setup_commands:
      - "qni state set \"1|110001>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|001111>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-110100
    setup_commands:
      - "qni state set \"1|110100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|011110>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-110101
    setup_commands:
      - "qni state set \"1|110101>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|011111>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-111000
    setup_commands:
      - "qni state set \"1|111000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|101110>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-111001
    setup_commands:
      - "qni state set \"1|111001>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|101111>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-111100
    setup_commands:
      - "qni state set \"1|111100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|111100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-111101
    setup_commands:
      - "qni state set \"1|111101>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|111101>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: coherent-1
    setup_commands:
      - "qni state set \"0.70710678118654746|000000> + 0.70710678118654746|100101>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|000000>"
              amplitude: {real: 0.7071067811865475, imaginary: 0.0}
            - basis: "|011011>"
              amplitude: {real: 0.7071067811865475, imaginary: 0.0}
---

# 大小を整列し交換履歴を残す

二つの2ビット無符号整数を小さい順に並べ、元の順序を復元するための交換履歴を残す回路を作ってください。同じ値が二つ並んでいるときの交換履歴は0です。

6線は0始まりで、ket の左から \(q_0,\ldots,q_5\) です。\(x=2q_0+q_1\)、\(y=2q_2+q_3\) とします。\(q_4\) は \(|0\rangle\) から始まる交換履歴の出力線、\(q_5=w\) は初期値を任意とする借用線です。整数レジスタは出力でも左の線の重みが2、右の線の重みが1です。

\[
|x\rangle|y\rangle|0\rangle|w\rangle
\longmapsto
|\min(x,y)\rangle|\max(x,y)\rangle|[x>y]\rangle|w\rangle .
\]

\([x>y]\) は \(x>y\) のとき1、それ以外で0です。借用線を元の値に返してください。定義域の全計算基底入力で出力 ket の係数を \(+1\) とし、重ね合わせにも線形に作用させます。全体位相も固定します。

使用できるゲートは X、CNOT、Toffoli です。回路を中立回路 JSON で提出してください。
