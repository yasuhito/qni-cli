---
id: harder-pilot2/reversible/conditional-uncompute/08
title: 反復符号を訂正し訂正済みの値を読み出す
qubits: 7
available_gates:
  - X(target)
  - Z(target)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
allowed_commands:
  - qni add
grading_cases:
  - id: basis-0000000
    setup_commands:
      - "qni state set \"1|0000000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000000>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-0000001
    setup_commands:
      - "qni state set \"1|0000001>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000001>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-0000010
    setup_commands:
      - "qni state set \"1|0000010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000010>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-0000011
    setup_commands:
      - "qni state set \"1|0000011>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000011>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-0010000
    setup_commands:
      - "qni state set \"1|0010000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-0010001
    setup_commands:
      - "qni state set \"1|0010001>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000101>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-0010010
    setup_commands:
      - "qni state set \"1|0010010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000110>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-0010011
    setup_commands:
      - "qni state set \"1|0010011>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000111>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-0100000
    setup_commands:
      - "qni state set \"1|0100000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0001000>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-0100001
    setup_commands:
      - "qni state set \"1|0100001>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0001001>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-0100010
    setup_commands:
      - "qni state set \"1|0100010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0001010>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-0100011
    setup_commands:
      - "qni state set \"1|0100011>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0001011>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-0110000
    setup_commands:
      - "qni state set \"1|0110000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1111110>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-0110001
    setup_commands:
      - "qni state set \"1|0110001>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1111111>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-0110010
    setup_commands:
      - "qni state set \"1|0110010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1111100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-0110011
    setup_commands:
      - "qni state set \"1|0110011>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1111101>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-1000000
    setup_commands:
      - "qni state set \"1|1000000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0001100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-1000001
    setup_commands:
      - "qni state set \"1|1000001>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0001101>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-1000010
    setup_commands:
      - "qni state set \"1|1000010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0001110>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-1000011
    setup_commands:
      - "qni state set \"1|1000011>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0001111>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-1010000
    setup_commands:
      - "qni state set \"1|1010000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1111010>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-1010001
    setup_commands:
      - "qni state set \"1|1010001>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1111011>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-1010010
    setup_commands:
      - "qni state set \"1|1010010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1111000>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-1010011
    setup_commands:
      - "qni state set \"1|1010011>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1111001>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-1100000
    setup_commands:
      - "qni state set \"1|1100000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1110110>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-1100001
    setup_commands:
      - "qni state set \"1|1100001>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1110111>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-1100010
    setup_commands:
      - "qni state set \"1|1100010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1110100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-1100011
    setup_commands:
      - "qni state set \"1|1100011>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1110101>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-1110000
    setup_commands:
      - "qni state set \"1|1110000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1110000>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-1110001
    setup_commands:
      - "qni state set \"1|1110001>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1110001>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-1110010
    setup_commands:
      - "qni state set \"1|1110010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1110010>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-1110011
    setup_commands:
      - "qni state set \"1|1110011>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1110011>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: coherent-1
    setup_commands:
      - "qni state set \"0.5|0000000> + 0.5|0110001> + 0.5|1010010> + 0.5|1110011>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000000>"
              amplitude: {real: 0.5, imaginary: 0.0}
            - basis: "|1110011>"
              amplitude: {real: 0.5, imaginary: 0.0}
            - basis: "|1111000>"
              amplitude: {real: 0.5, imaginary: 0.0}
            - basis: "|1111111>"
              amplitude: {real: 0.5, imaginary: 0.0}
---

# 反復符号を訂正し訂正済みの値を読み出す

3ビットの反復符号を多数決で訂正し、訂正位置を特定できるシンドロームを残してください。さらに、訂正が起こったときだけ、訂正後の論理ビットを読み出し線へ排他的論理和で加えます。

7線を0から番号付けし、ket の左端を \(q_0\) とします。\(q_0,q_1,q_2\) のデータビットを左から \(a,b,c\) とし、多数決ではそれぞれ重み1とします。\(q_3,q_4\) はともに \(|0\rangle\) から始まるシンドロームの出力線です。\(q_5=p\) は任意の入力値を持つ読み出し線、\(q_6=w\) は初期値を任意とする借用線です。

\(\oplus\) は排他的論理和とし、
\[
m=[a+b+c\ge 2],\qquad s=a\oplus b,\qquad t=a\oplus c,\qquad
p'=p\oplus\bigl(m[s+t\ge 1]\bigr)
\]
とします。角括弧は条件が真なら1、偽なら0です。角括弧内の和は整数の和です。

\[
|abc00pw\rangle\longmapsto |mmmstp'w\rangle .
\]

出力の並びは左から \(q_0,\ldots,q_6\) です。借用線は元の値に返してください。定義域の各計算基底入力で出力 ket の係数は \(+1\) です。位相条件は全体位相を含めて固定し、重ね合わせには線形に作用させます。

使用できるゲートは X、Z、CNOT、Toffoli です。回路を中立回路 JSON で提出してください。
