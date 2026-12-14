---
id: harder-pilot2/reversible/conditional-uncompute/01
title: 桁上がりを送り、和から作業線を戻す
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
  - id: basis-000010
    setup_commands:
      - "qni state set \"1|000010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|000010>"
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
  - id: basis-000110
    setup_commands:
      - "qni state set \"1|000110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|000110>"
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
  - id: basis-001010
    setup_commands:
      - "qni state set \"1|001010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|001010>"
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
  - id: basis-001110
    setup_commands:
      - "qni state set \"1|001110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|001110>"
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
            - basis: "|010100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-010010
    setup_commands:
      - "qni state set \"1|010010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|010110>"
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
            - basis: "|011000>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-010110
    setup_commands:
      - "qni state set \"1|010110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|011010>"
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
            - basis: "|011100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-011010
    setup_commands:
      - "qni state set \"1|011010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|011110>"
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
            - basis: "|010010>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-011110
    setup_commands:
      - "qni state set \"1|011110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|010000>"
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
            - basis: "|101000>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-100010
    setup_commands:
      - "qni state set \"1|100010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|101010>"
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
            - basis: "|101100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-100110
    setup_commands:
      - "qni state set \"1|100110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|101110>"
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
            - basis: "|100010>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-101010
    setup_commands:
      - "qni state set \"1|101010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|100000>"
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
            - basis: "|100110>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-101110
    setup_commands:
      - "qni state set \"1|101110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|100100>"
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
            - basis: "|111100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-110010
    setup_commands:
      - "qni state set \"1|110010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|111110>"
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
            - basis: "|110010>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-110110
    setup_commands:
      - "qni state set \"1|110110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|110000>"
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
            - basis: "|110110>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-111010
    setup_commands:
      - "qni state set \"1|111010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|110100>"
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
            - basis: "|111010>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-111110
    setup_commands:
      - "qni state set \"1|111110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|111000>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: coherent-1
    setup_commands:
      - "qni state set \"0.70710678118654746|000000> + 0.70710678118654746|011100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|000000>"
              amplitude: {real: 0.7071067811865475, imaginary: 0.0}
            - basis: "|010010>"
              amplitude: {real: 0.7071067811865475, imaginary: 0.0}
---

# 桁上がりを送り、和から作業線を戻す

二つの2ビット無符号整数 \(x,y\) の和を求め、下位2ビットで \(y\) を更新し、最上位の桁上がりを別の線に排他的論理和で書き込む回路を作ってください。

量子ビットは0始まりで、6線の ket は左から \(q_0,q_1,\ldots,q_5\) です。\(x=2q_0+q_1\)、\(y=2q_2+q_3\) と読みます。\(q_4=f\) は任意の1ビット入力、\(q_5\) は初期値 \(|0\rangle\) の作業線です。

入力の値から \(s=x+y\) と定めます。計算基底上で、レジスタを次のとおり写してください。出力でも各レジスタの重みと線順は同じです。

\[
|x\rangle|y\rangle|f\rangle|0\rangle
\longmapsto
|x\rangle|s\bmod 4\rangle
\left|f\oplus\left\lfloor s/4\right\rfloor\right\rangle|0\rangle .
\]

\(\oplus\) はビットの排他的論理和です。\(x\) を保持し、和と桁上がりを出力した状態で作業線を \(|0\rangle\) に返してください。すべての指定基底入力で出力 ket の係数を \(+1\) とし、その線形拡張を実現してください。全体位相も式のとおり固定します。

使用できるゲートは X、CNOT、Toffoli です。回路を中立回路 JSON で提出してください。
