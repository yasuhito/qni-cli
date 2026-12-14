---
id: harder-pilot2/reversible/conditional-uncompute/06
title: 二つの述語の交差で回転の交換子を作用させる
qubits: 7
available_gates:
  - X(target)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
  - Ry(angle, target)
  - Rz(angle, target)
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
  - id: basis-0100100
    setup_commands:
      - "qni state set \"1|0100100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0100100>"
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
            - basis: "|0101000>"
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
            - basis: "|0101100>"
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
            - basis: "|0110100>"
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
            - basis: "|0111000>"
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
            - basis: "|0111100>"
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
  - id: basis-1000100
    setup_commands:
      - "qni state set \"1|1000100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1000100>"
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
            - basis: "|1001000>"
              amplitude: {real: 0.75, imaginary: -0.43301270189221924}
            - basis: "|1001100>"
              amplitude: {real: -0.24999999999999997, imaginary: -0.43301270189221935}
  - id: basis-1001100
    setup_commands:
      - "qni state set \"1|1001100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1001000>"
              amplitude: {real: 0.24999999999999997, imaginary: -0.43301270189221935}
            - basis: "|1001100>"
              amplitude: {real: 0.75, imaginary: 0.43301270189221924}
  - id: basis-1010000
    setup_commands:
      - "qni state set \"1|1010000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1010000>"
              amplitude: {real: 0.75, imaginary: -0.43301270189221924}
            - basis: "|1010100>"
              amplitude: {real: -0.24999999999999997, imaginary: -0.43301270189221935}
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
              amplitude: {real: 0.24999999999999997, imaginary: -0.43301270189221935}
            - basis: "|1010100>"
              amplitude: {real: 0.75, imaginary: 0.43301270189221924}
  - id: basis-1011000
    setup_commands:
      - "qni state set \"1|1011000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1011000>"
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
            - basis: "|1011100>"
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
  - id: basis-1100100
    setup_commands:
      - "qni state set \"1|1100100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1100100>"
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
            - basis: "|1101000>"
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
            - basis: "|1101100>"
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
  - id: basis-1110100
    setup_commands:
      - "qni state set \"1|1110100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1110100>"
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
            - basis: "|1111100>"
              amplitude: {real: 1.0, imaginary: 0.0}
  - id: coherent-1
    setup_commands:
      - "qni state set \"0.70710678118654746|0000000> + 0.70710678118654746|1001000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000000>"
              amplitude: {real: 0.7071067811865475, imaginary: 0.0}
            - basis: "|1001000>"
              amplitude: {real: 0.5303300858899106, imaginary: -0.3061862178478972}
            - basis: "|1001100>"
              amplitude: {real: -0.17677669529663684, imaginary: -0.30618621784789724}
---

# 二つの述語の交差で回転の交換子を作用させる

4ビットの入力を保持しながら、二つの述語の成立状況に応じて1線に回転を作用させる回路を作ってください。7線の番号は0始まりで、ket の左端が \(q_0\) です。左の4線 \(q_0,\ldots,q_3\) を重み1のビット \(a,b,c,d\) とし、
\[
A=a(1-b),\qquad B=c\oplus d
\]
と定めます。\(\oplus\) は排他的論理和です。\(q_4\) は入力が任意の1量子ビット \(|\psi\rangle\)、\(q_5,q_6\) はいずれも \(|0\rangle\) から始まる作業線です。

\(R_y(\theta)=\exp(-i\theta Y/2)\)、\(R_z(\theta)=\exp(-i\theta Z/2)\) とし、\(Y,Z\) はパウリ行列とします。\(A=B=1\) の場合の \(q_4\) の作用を
\[
K=R_y(-\pi/2)R_z(-\pi/3)R_y(\pi/2)R_z(\pi/3)
\]
とします。行列積は右端から作用します。それ以外の場合の作用は恒等 \(I\) です。

入力 \(|abcd\rangle|\psi\rangle|00\rangle\) に対し、出力を \(|abcd\rangle K|\psi\rangle|00\rangle\) または \(|abcd\rangle|\psi\rangle|00\rangle\) とし、二つの作業線を \(|0\rangle\) に返してください。入力ラベルの重ね合わせにも線形に作用させます。各場合の位相は指定した \(K\) と \(I\) の位相そのもので、全体位相も固定します。

使用できるゲートは X、CNOT、Toffoli、Ry、Rz です。回路を中立回路 JSON で提出してください。
