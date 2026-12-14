---
id: harder-pilot2/reversible/conditional-uncompute/04
title: 四元体で相互に積を加える
qubits: 7
available_gates:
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
  - id: basis-0000100
    setup_commands:
      - "qni state set \"1|0000100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-0000110
    setup_commands:
      - "qni state set \"1|0000110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000110>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-0001000
    setup_commands:
      - "qni state set \"1|0001000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0001000>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-0001010
    setup_commands:
      - "qni state set \"1|0001010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0001010>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-0001100
    setup_commands:
      - "qni state set \"1|0001100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0001100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-0001110
    setup_commands:
      - "qni state set \"1|0001110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0001110>"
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
            - basis: "|0010000>"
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
            - basis: "|0010010>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-0010100
    setup_commands:
      - "qni state set \"1|0010100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0010100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-0010110
    setup_commands:
      - "qni state set \"1|0010110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0010110>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-0011000
    setup_commands:
      - "qni state set \"1|0011000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0011000>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-0011010
    setup_commands:
      - "qni state set \"1|0011010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0011010>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-0011100
    setup_commands:
      - "qni state set \"1|0011100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0011100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-0011110
    setup_commands:
      - "qni state set \"1|0011110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0011110>"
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
            - basis: "|0100000>"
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
            - basis: "|0110010>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-0100100
    setup_commands:
      - "qni state set \"1|0100100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0111100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-0100110
    setup_commands:
      - "qni state set \"1|0100110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0101110>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-0101000
    setup_commands:
      - "qni state set \"1|0101000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0100110>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-0101010
    setup_commands:
      - "qni state set \"1|0101010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0110100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-0101100
    setup_commands:
      - "qni state set \"1|0101100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0111010>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-0101110
    setup_commands:
      - "qni state set \"1|0101110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0101000>"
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
            - basis: "|0100010>"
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
            - basis: "|0110000>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-0110100
    setup_commands:
      - "qni state set \"1|0110100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0111110>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-0110110
    setup_commands:
      - "qni state set \"1|0110110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0101100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-0111000
    setup_commands:
      - "qni state set \"1|0111000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0100100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-0111010
    setup_commands:
      - "qni state set \"1|0111010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0110110>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-0111100
    setup_commands:
      - "qni state set \"1|0111100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0111000>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-0111110
    setup_commands:
      - "qni state set \"1|0111110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0101010>"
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
            - basis: "|1000000>"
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
            - basis: "|1001010>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-1000100
    setup_commands:
      - "qni state set \"1|1000100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1010100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-1000110
    setup_commands:
      - "qni state set \"1|1000110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1011110>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-1001000
    setup_commands:
      - "qni state set \"1|1001000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1000010>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-1001010
    setup_commands:
      - "qni state set \"1|1001010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1001000>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-1001100
    setup_commands:
      - "qni state set \"1|1001100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1010110>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-1001110
    setup_commands:
      - "qni state set \"1|1001110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1011100>"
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
            - basis: "|1000100>"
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
            - basis: "|1001110>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-1010100
    setup_commands:
      - "qni state set \"1|1010100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1010000>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-1010110
    setup_commands:
      - "qni state set \"1|1010110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1011010>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-1011000
    setup_commands:
      - "qni state set \"1|1011000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1000110>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-1011010
    setup_commands:
      - "qni state set \"1|1011010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1001100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-1011100
    setup_commands:
      - "qni state set \"1|1011100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1010010>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-1011110
    setup_commands:
      - "qni state set \"1|1011110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1011000>"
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
            - basis: "|1100000>"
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
            - basis: "|1111010>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-1100100
    setup_commands:
      - "qni state set \"1|1100100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1101100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-1100110
    setup_commands:
      - "qni state set \"1|1100110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1110110>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-1101000
    setup_commands:
      - "qni state set \"1|1101000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1100100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-1101010
    setup_commands:
      - "qni state set \"1|1101010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1111110>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-1101100
    setup_commands:
      - "qni state set \"1|1101100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1101000>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-1101110
    setup_commands:
      - "qni state set \"1|1101110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1110010>"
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
            - basis: "|1100110>"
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
            - basis: "|1111100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-1110100
    setup_commands:
      - "qni state set \"1|1110100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1101010>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-1110110
    setup_commands:
      - "qni state set \"1|1110110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1110000>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-1111000
    setup_commands:
      - "qni state set \"1|1111000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1100010>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-1111010
    setup_commands:
      - "qni state set \"1|1111010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1111000>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-1111100
    setup_commands:
      - "qni state set \"1|1111100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1101110>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: basis-1111110
    setup_commands:
      - "qni state set \"1|1111110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1110100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: coherent-1
    setup_commands:
      - "qni state set \"0.70710678118654746|0000000> + 0.70710678118654746|0100100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000000>"
              amplitude: {real: 0.7071067811865475, imaginary: 0.0}
            - basis: "|0111100>"
              amplitude: {real: 0.7071067811865475, imaginary: 0.0}
---

# 四元体で相互に積を加える

四元体 \(F=\mathbb F_2[\alpha]/(\alpha^2+\alpha+1)\) 上で、一方に積を加え、その結果を使って他方にも積を加える回路を作ってください。加算は係数ごとの排他的論理和、乗算では \(\alpha^2=\alpha+1\) とします。

7線を0から番号付けし、ket の左端を \(q_0\) とします。各2線レジスタの左の線は係数1の項、右の線は係数 \(\alpha\) の項を表します。具体的には
\[
k=q_0+\alpha q_1,\qquad x=q_2+\alpha q_3,\qquad y=q_4+\alpha q_5
\]
です。\(k,x,y\) は任意の体の元です。\(q_6\) は \(|0\rangle\) から始まる作業線です。

出力は同じ符号化で \(|k\rangle|x'\rangle|y'\rangle|0\rangle\) とし、次の式を満たしてください。
\[
y'=y+kx,\qquad x'=x+k^2 y'.
\]

\(k\) を保持し、二つの更新後に \(q_6\) を \(|0\rangle\) に返してください。定義域の各計算基底入力で写像の係数は \(+1\) です。任意の重ね合わせにその線形拡張として作用し、全体位相も固定します。

使用できるゲートは CNOT と Toffoli です。回路を中立回路 JSON で提出してください。
