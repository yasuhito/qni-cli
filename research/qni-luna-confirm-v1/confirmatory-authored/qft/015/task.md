---
id: confirmatory-authored/qft/015
title: 二進桁と三進桁で六点フーリエ変換を行う
qubits: 4
available_gates:
  - H(target)
  - X(target)
  - CNOT(control, target)
  - CH(control, target)
  - CZ(control, target)
  - CRy(angle, control, target)
  - ControlledPhase(angle, control, target)
  - Toffoli(control1, control2, target)
allowed_commands:
  - qni add
grading_cases:
  - id: m0-a0-b0
    setup_commands:
      - "qni state set \"1|0000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000>"
              amplitude: {real: 0.4082482904638631, imaginary: 0}
            - basis: "|0001>"
              amplitude: {real: 0.4082482904638631, imaginary: 0}
            - basis: "|0010>"
              amplitude: {real: 0.4082482904638631, imaginary: 0}
            - basis: "|0100>"
              amplitude: {real: 0.4082482904638631, imaginary: 0}
            - basis: "|0101>"
              amplitude: {real: 0.4082482904638631, imaginary: 0}
            - basis: "|0110>"
              amplitude: {real: 0.4082482904638631, imaginary: 0}
  - id: m0-a0-b1
    setup_commands:
      - "qni state set \"1|0001>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000>"
              amplitude: {real: 0.4082482904638631, imaginary: 0}
            - basis: "|0001>"
              amplitude: {real: -0.20412414523193145, imaginary: 0.35355339059327384}
            - basis: "|0010>"
              amplitude: {real: -0.20412414523193173, imaginary: -0.3535533905932737}
            - basis: "|0100>"
              amplitude: {real: 0.2041241452319316, imaginary: 0.3535533905932738}
            - basis: "|0101>"
              amplitude: {real: -0.4082482904638631, imaginary: 0}
            - basis: "|0110>"
              amplitude: {real: 0.20412414523193126, imaginary: -0.35355339059327395}
  - id: m0-a0-b2
    setup_commands:
      - "qni state set \"1|0010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000>"
              amplitude: {real: 0.4082482904638631, imaginary: 0}
            - basis: "|0001>"
              amplitude: {real: -0.20412414523193173, imaginary: -0.3535533905932737}
            - basis: "|0010>"
              amplitude: {real: -0.20412414523193123, imaginary: 0.353553390593274}
            - basis: "|0100>"
              amplitude: {real: -0.20412414523193145, imaginary: 0.35355339059327384}
            - basis: "|0101>"
              amplitude: {real: 0.4082482904638631, imaginary: 0}
            - basis: "|0110>"
              amplitude: {real: -0.2041241452319321, imaginary: -0.35355339059327345}
  - id: m0-a1-b0
    setup_commands:
      - "qni state set \"1|0100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000>"
              amplitude: {real: 0.4082482904638631, imaginary: 0}
            - basis: "|0001>"
              amplitude: {real: 0.4082482904638631, imaginary: 0}
            - basis: "|0010>"
              amplitude: {real: 0.4082482904638631, imaginary: 0}
            - basis: "|0100>"
              amplitude: {real: -0.4082482904638631, imaginary: 0}
            - basis: "|0101>"
              amplitude: {real: -0.4082482904638631, imaginary: 0}
            - basis: "|0110>"
              amplitude: {real: -0.4082482904638631, imaginary: 0}
  - id: m0-a1-b1
    setup_commands:
      - "qni state set \"1|0101>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000>"
              amplitude: {real: 0.4082482904638631, imaginary: 0}
            - basis: "|0001>"
              amplitude: {real: -0.20412414523193123, imaginary: 0.353553390593274}
            - basis: "|0010>"
              amplitude: {real: -0.20412414523193217, imaginary: -0.35355339059327345}
            - basis: "|0100>"
              amplitude: {real: -0.20412414523193173, imaginary: -0.3535533905932737}
            - basis: "|0101>"
              amplitude: {real: 0.4082482904638631, imaginary: 0}
            - basis: "|0110>"
              amplitude: {real: -0.2041241452319304, imaginary: 0.35355339059327445}
  - id: m0-a1-b2
    setup_commands:
      - "qni state set \"1|0110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000>"
              amplitude: {real: 0.4082482904638631, imaginary: 0}
            - basis: "|0001>"
              amplitude: {real: -0.2041241452319321, imaginary: -0.35355339059327345}
            - basis: "|0010>"
              amplitude: {real: -0.2041241452319304, imaginary: 0.35355339059327445}
            - basis: "|0100>"
              amplitude: {real: 0.20412414523193126, imaginary: -0.35355339059327395}
            - basis: "|0101>"
              amplitude: {real: -0.4082482904638631, imaginary: 0}
            - basis: "|0110>"
              amplitude: {real: 0.2041241452319323, imaginary: 0.3535533905932734}
  - id: m1-a0-b0
    setup_commands:
      - "qni state set \"1|1000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1000>"
              amplitude: {real: 0.4082482904638631, imaginary: 0}
            - basis: "|1001>"
              amplitude: {real: 0.4082482904638631, imaginary: 0}
            - basis: "|1010>"
              amplitude: {real: 0.4082482904638631, imaginary: 0}
            - basis: "|1100>"
              amplitude: {real: 0.4082482904638631, imaginary: 0}
            - basis: "|1101>"
              amplitude: {real: 0.4082482904638631, imaginary: 0}
            - basis: "|1110>"
              amplitude: {real: 0.4082482904638631, imaginary: 0}
  - id: m1-a0-b1
    setup_commands:
      - "qni state set \"1|1001>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1000>"
              amplitude: {real: 0.4082482904638631, imaginary: 0}
            - basis: "|1001>"
              amplitude: {real: -0.20412414523193145, imaginary: -0.35355339059327384}
            - basis: "|1010>"
              amplitude: {real: -0.20412414523193173, imaginary: 0.3535533905932737}
            - basis: "|1100>"
              amplitude: {real: 0.2041241452319316, imaginary: -0.3535533905932738}
            - basis: "|1101>"
              amplitude: {real: -0.4082482904638631, imaginary: 0}
            - basis: "|1110>"
              amplitude: {real: 0.20412414523193126, imaginary: 0.35355339059327395}
  - id: m1-a0-b2
    setup_commands:
      - "qni state set \"1|1010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1000>"
              amplitude: {real: 0.4082482904638631, imaginary: 0}
            - basis: "|1001>"
              amplitude: {real: -0.20412414523193173, imaginary: 0.3535533905932737}
            - basis: "|1010>"
              amplitude: {real: -0.20412414523193123, imaginary: -0.353553390593274}
            - basis: "|1100>"
              amplitude: {real: -0.20412414523193145, imaginary: -0.35355339059327384}
            - basis: "|1101>"
              amplitude: {real: 0.4082482904638631, imaginary: 0}
            - basis: "|1110>"
              amplitude: {real: -0.2041241452319321, imaginary: 0.35355339059327345}
  - id: m1-a1-b0
    setup_commands:
      - "qni state set \"1|1100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1000>"
              amplitude: {real: 0.4082482904638631, imaginary: 0}
            - basis: "|1001>"
              amplitude: {real: 0.4082482904638631, imaginary: 0}
            - basis: "|1010>"
              amplitude: {real: 0.4082482904638631, imaginary: 0}
            - basis: "|1100>"
              amplitude: {real: -0.4082482904638631, imaginary: 0}
            - basis: "|1101>"
              amplitude: {real: -0.4082482904638631, imaginary: 0}
            - basis: "|1110>"
              amplitude: {real: -0.4082482904638631, imaginary: 0}
  - id: m1-a1-b1
    setup_commands:
      - "qni state set \"1|1101>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1000>"
              amplitude: {real: 0.4082482904638631, imaginary: 0}
            - basis: "|1001>"
              amplitude: {real: -0.20412414523193123, imaginary: -0.353553390593274}
            - basis: "|1010>"
              amplitude: {real: -0.20412414523193217, imaginary: 0.35355339059327345}
            - basis: "|1100>"
              amplitude: {real: -0.20412414523193173, imaginary: 0.3535533905932737}
            - basis: "|1101>"
              amplitude: {real: 0.4082482904638631, imaginary: 0}
            - basis: "|1110>"
              amplitude: {real: -0.2041241452319304, imaginary: -0.35355339059327445}
  - id: m1-a1-b2
    setup_commands:
      - "qni state set \"1|1110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1000>"
              amplitude: {real: 0.4082482904638631, imaginary: 0}
            - basis: "|1001>"
              amplitude: {real: -0.2041241452319321, imaginary: 0.35355339059327345}
            - basis: "|1010>"
              amplitude: {real: -0.2041241452319304, imaginary: -0.35355339059327445}
            - basis: "|1100>"
              amplitude: {real: 0.20412414523193126, imaginary: 0.35355339059327395}
            - basis: "|1101>"
              amplitude: {real: -0.4082482904638631, imaginary: 0}
            - basis: "|1110>"
              amplitude: {real: 0.2041241452319323, imaginary: -0.3535533905932734}
---

4線を左から `q0,q1,q2,q3` とし、`q0=m` を変換の方向とする。入力整数は `x=3a+b` と分ける。`a` は `q1` の1ビット、`b=0,1,2` は `q2q3` の二進表現 `00,01,10` とする。出力整数は `y=c+2d` と分け、同じ線に `c` と `d=0,1,2` を書き込む。

入力 `|m>|a>|b>` に対し、`|m>|c>|d>` の振幅を `exp((-1)^m 2πi(3a+b)(c+2d)/6)/√6` とする。許された入力の任意の重ね合わせへ線形に作用し、出力では `q2q3=11` の成分を0にする。`q2q3=11` の入力への作用は自由とする。補助ビットは使わず、それぞれの振幅は全体位相も含めて式に合わせる。

使用できるゲートは `H(target)`、`X(target)`、`CNOT(control, target)`、`CH(control, target)`、`CZ(control, target)`、`CRy(angle, control, target)`、`ControlledPhase(angle, control, target)`、`Toffoli(control1, control2, target)`。上限は256操作。提出はトップレベルに `operations` 配列だけを持つ JSON とし、各操作に `gate`、`targets`、必要に応じて `controls` と `angle` を指定する。角度は `pi/4` のようなラジアンの固定実数式を文字列で指定する。
